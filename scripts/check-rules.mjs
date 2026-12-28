#!/usr/bin/env node
/**
 * Checks the rules of PROJECT-RULES.md that TypeScript and ESLint can't.
 * Run: npm run check:rules   (exit code 1 when a rule is broken)
 *
 * 1. Messages: every language has the same keys and the same {arguments}.
 * 2. No raw color outside app/globals.css.
 * 3. No arbitrary Tailwind value with a color or a size.
 * 4. No Tailwind class that our @theme switched off.
 * 5. No left / right classes.
 * 6. No internal path written by hand in an href.
 * 7. No import from another page's components/.
 * 8. Every non-color token in @theme is also in lib/utils.ts.
 */
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, sep } from "node:path";
import ts from "typescript";

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const read = (file) => readFileSync(join(ROOT, file), "utf8");
const problems = [];
const report = (rule, file, line, detail) => problems.push({ rule, file, line, detail });

/* ── Files ──────────────────────────────────────────────────────────── */

const TOKENS_FILE = "app/globals.css";
const files = ["app", "i18n", "lib"]
  .flatMap((dir) => readdirSync(join(ROOT, dir), { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile())
  .map((entry) => relative(ROOT, join(entry.parentPath, entry.name)).split(sep).join("/"))
  .concat("proxy.ts");

const stripCssComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "));
const lineOf = (text, index) => text.slice(0, index).split("\n").length;

/** Parsed code. Rules read strings from the syntax tree, so comments and prose are never checked. */
const sources = files
  .filter((path) => /\.tsx?$/.test(path))
  .map((path) => {
    const text = read(path);
    return { path, text, tree: ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true) };
  });

function visit(node, callback) {
  callback(node);
  ts.forEachChild(node, (child) => visit(child, callback));
}

const isText = (node) =>
  ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node);

const strings = sources.flatMap(({ path, tree }) => {
  const found = [];
  visit(tree, (node) => {
    if (!isText(node)) return;
    const start = node.getStart(tree);
    // A string can span lines, so each word keeps its own line.
    for (const word of node.getText(tree).matchAll(/[^\s"'`]+/g)) {
      found.push({ path, line: tree.getLineAndCharacterOfPosition(start + word.index).line + 1, word: word[0] });
    }
  });
  return found;
});

/* ── 1. Messages ────────────────────────────────────────────────────── */

/** LOCALES from i18n/locales.ts, compiled on the fly so the list has one source. */
const localesModule = ts.transpileModule(read("i18n/locales.ts"), { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { LOCALE_CODES, DEFAULT_LOCALE } = await import(`data:text/javascript,${encodeURIComponent(localesModule.outputText)}`);

// Installed with next-intl, which parses messages with it: what passes here also works in the app.
const { parse } = await import("@formatjs/icu-messageformat-parser");

const ICU_TAG = 8;
/** Argument names of a parsed message, nested branches included. Rich text tags may differ between languages. */
function argumentsOf(elements, names = new Set()) {
  for (const element of elements) {
    if (element.type >= 1 && element.type <= 6) names.add(element.value);
    if (element.type === ICU_TAG) argumentsOf(element.children, names);
    for (const option of Object.values(element.options ?? {})) argumentsOf(option.value, names);
  }
  return names;
}

const flatten = (messages, prefix = "") =>
  Object.entries(messages).flatMap(([key, value]) =>
    typeof value === "object" ? flatten(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]]
  );

function readMessages(locale) {
  const file = `messages/${locale}.json`;
  try {
    return new Map(
      flatten(JSON.parse(read(file))).map(([key, value]) => {
        try {
          return [key, [...argumentsOf(parse(value))].sort().join(", ")];
        } catch (error) {
          report("messages/syntax", file, 0, `"${key}": ${error.message}`);
          return [key, null];
        }
      })
    );
  } catch (error) {
    report("messages/file", file, 0, error.message);
    return new Map();
  }
}

const messages = Object.fromEntries(LOCALE_CODES.map((locale) => [locale, readMessages(locale)]));
const reference = messages[DEFAULT_LOCALE];

for (const locale of LOCALE_CODES.filter((code) => code !== DEFAULT_LOCALE)) {
  const file = `messages/${locale}.json`;
  for (const [key, names] of reference) {
    const own = messages[locale].get(key);
    if (own === undefined) report("messages/keys", file, 0, `missing "${key}"`);
    else if (own !== null && names !== null && own !== names) {
      report("messages/arguments", file, 0, `"${key}" uses {${own}}, but ${DEFAULT_LOCALE}.json uses {${names}}`);
    }
  }
  for (const key of messages[locale].keys()) {
    if (!reference.has(key)) report("messages/keys", `messages/${DEFAULT_LOCALE}.json`, 0, `missing "${key}" (it is in ${locale}.json)`);
  }
}

/* ── 2 to 5. Classes and colors ─────────────────────────────────────── */

const RAW_COLOR = /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])|\b(?:rgb|hsl)a?\(|\boklch\(/i;
const RAW_SIZE = /(?:^|[^\w#-])-?(?:\d+\.?\d*|\.\d+)(?:px|r?em|%|ch|ex|lh|pt|cm|mm|in|[sld]?v(?:w|h|min|max|i|b)|cq(?:w|h|i|b|min|max))(?![\w-])/i;

/** Token names per namespace: `--radius-card: 0` → radius: card. A bare `--radius` is "". */
function tokensOf(css) {
  const tokens = new Set([...css.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map(([, name]) => name));
  const initial = [...css.matchAll(/^\s*--([\w-]+)-\*:\s*initial/gm)].map(([, namespace]) => namespace);
  return { tokens, initial };
}

const themeBlock = stripCssComments(read(TOKENS_FILE)).match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1];
if (!themeBlock) throw new Error(`No @theme block in ${TOKENS_FILE}`);
const ours = tokensOf(themeBlock);
const defaults = tokensOf(stripCssComments(readFileSync(require.resolve("tailwindcss/theme.css"), "utf8")));

/** Which utilities read each namespace. Token names are never listed here: they come from the two themes. */
const SIDE = "(?:-(?:[trblsexy]|ss|se|ee|es|tl|tr|bl|br))?";
const UTILITIES = {
  color: `(?:bg|text|border${SIDE}|divide|outline|ring|ring-offset|inset-ring|shadow|inset-shadow|drop-shadow|text-shadow|fill|stroke|accent|caret|decoration|placeholder|from|via|to)`,
  text: "text",
  font: "font",
  leading: "leading",
  tracking: "tracking",
  radius: `rounded${SIDE}`,
  shadow: "shadow",
  container: "(?:w|min-w|max-w|inline|min-inline|max-inline|basis|columns|size)",
  ease: "ease",
};

/** Tailwind's own names that our `initial` lines removed and @theme did not define again. */
const switchedOff = ours.initial
  .filter((namespace) => UTILITIES[namespace])
  .map((namespace) => {
    const names = [...defaults.tokens]
      .filter((token) => token === `--${namespace}` || token.startsWith(`--${namespace}-`))
      .filter((token) => !token.slice(2).includes("--") && !ours.tokens.has(token))
      .filter((token) => namespace !== "font" || !token.startsWith("--font-weight-"))
      .filter((token) => namespace !== "text" || !token.startsWith("--text-shadow-"))
      .map((token) => token.slice(`--${namespace}`.length));
    return { namespace, pattern: new RegExp(`^${UTILITIES[namespace]}(?:${names.join("|")})$`) };
  });

/** The NEVER list of PROJECT-RULES.md, section 4, and the opposites of border-s and border-e. */
const PHYSICAL = /^(?:(?:ml|mr|pl|pr|left|right)-.+|text-left|text-right|border-[lr](?:-.+)?)$/;

/** "rtl:hover:-ml-2!" → "ml-2", "bg-red-500/50" → "bg-red-500". Colons inside [] and () are kept. */
const utilityOf = (word) =>
  word
    .replace(/^(?:(?:[\w@*-]|\[[^\]]*\]|\([^)]*\)|\/)+:)+/, "")
    .replace(/^[!-]+|!$/g, "")
    .replace(/\/(?:[\w.%-]+|\[[^\]]*\]|\([^)]*\))$/, "");

for (const { path, line, word } of strings) {
  const arbitrary = word.match(/\[[^\]]*\]/g)?.find((value) => RAW_COLOR.test(value) || RAW_SIZE.test(value));
  if (arbitrary && /[-:[]/.test(word)) report("classes/arbitrary", path, line, `"${word}": add a token to ${TOKENS_FILE}`);
  else if (RAW_COLOR.test(word)) report("colors/raw", path, line, `"${word}": use a semantic color from ${TOKENS_FILE}`);

  const utility = utilityOf(word);
  if (PHYSICAL.test(utility)) report("classes/left-right", path, line, `"${word}": use ms me ps pe start end text-start text-end border-s border-e`);

  const off = switchedOff.find(({ pattern }) => pattern.test(utility));
  if (off) report("classes/switched-off", path, line, `"${word}" does nothing: use a --${off.namespace}-* token from ${TOKENS_FILE}`);
}

for (const path of files.filter((file) => file.endsWith(".css") && file !== TOKENS_FILE)) {
  const css = stripCssComments(read(path));
  for (const match of css.matchAll(new RegExp(RAW_COLOR, "gi"))) {
    report("colors/raw", path, lineOf(css, match.index), `"${match[0]}": colors live in ${TOKENS_FILE}`);
  }
}

/* ── 6. Paths ───────────────────────────────────────────────────────── */

for (const { path, tree } of sources.filter((source) => source.path !== "lib/routes.ts")) {
  visit(tree, (node) => {
    const isHref = (ts.isJsxAttribute(node) || ts.isPropertyAssignment(node)) && node.name.getText(tree) === "href";
    if (!isHref || !node.initializer) return;
    visit(node.initializer, (value) => {
      if (!(ts.isStringLiteralLike(value) || ts.isTemplateHead(value)) || !value.text.startsWith("/")) return;
      const { line } = tree.getLineAndCharacterOfPosition(value.getStart(tree));
      report("routes/hand-written", path, line + 1, `"${value.text}": use ROUTES from lib/routes.ts`);
    });
  });
}

/* ── 7. Imports between pages ───────────────────────────────────────── */

/** Folders that belong to a route instead of being one. */
const ROUTE_PARTS = /\/(?:components|data|hooks|utils|providers)(?:\/.*)?$/;
const routeOf = (path) => dirname(path).replace(ROUTE_PARTS, "");

for (const { path, text } of sources) {
  for (const { fileName, pos } of ts.preProcessFile(text).importedFiles) {
    const target = fileName.startsWith("@/")
      ? fileName.slice(2)
      : fileName.startsWith(".")
        ? join(dirname(path), fileName).split(sep).join("/")
        : null;
    const owner = target?.match(/^(app\/\[locale\](?:\/.+?)?)\/components\//)?.[1];
    if (owner && owner !== routeOf(path)) {
      report("imports/other-page", path, lineOf(text, pos), `"${fileName}" belongs to ${owner}: move it to app/components/shared`);
    }
  }
}

/* ── 8. Tokens known to tailwind-merge ──────────────────────────────── */

const MERGED_NAMESPACES = ["text", "font", "leading", "tracking", "radius", "shadow", "spacing", "container", "ease"];
const utils = sources.find((source) => source.path === "lib/utils.ts");
const merged = {};
visit(utils.tree, (node) => {
  if (!ts.isPropertyAssignment(node) || node.name.getText(utils.tree) !== "theme") return;
  for (const property of node.initializer.properties) {
    merged[property.name.getText(utils.tree)] = property.initializer.elements.map((element) => element.text);
  }
});

for (const namespace of MERGED_NAMESPACES) {
  for (const token of ours.tokens) {
    const name = token.startsWith(`--${namespace}-`) ? token.slice(namespace.length + 3) : "";
    if (name && !name.includes("--") && !merged[namespace]?.includes(name)) {
      report("tokens/not-merged", "lib/utils.ts", 0, `add "${name}" to theme.${namespace} (${token} in ${TOKENS_FILE})`);
    }
  }
}

/* ── Report ─────────────────────────────────────────────────────────── */

if (problems.length === 0) {
  console.log(`✓ check-rules: ${sources.length} files and ${reference.size} messages in ${LOCALE_CODES.length} languages follow the rules`);
  process.exit(0);
}

for (const [rule, items] of Map.groupBy(problems, (problem) => problem.rule)) {
  console.log(`\n✗ ${rule} (${items.length})`);
  for (const { file, line, detail } of items) console.log(`  ${file}${line ? `:${line}` : ""}  ${detail}`);
}
console.log(`\n${problems.length} problem(s). Rules: PROJECT-RULES.md`);
process.exit(1);
