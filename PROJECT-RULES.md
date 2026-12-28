# Project rules

Read by Claude Code in every session (imported by `CLAUDE.md`). MUST and NEVER are hard rules. If a request conflicts with a rule, say so and ask before writing code.

## 1. Where things go

| You are adding | Put it in |
| --- | --- |
| A page | `app/[locale]/<route>/page.tsx`, and its path in `lib/routes.ts` |
| A component used by one page | `app/[locale]/<route>/components/` |
| A component used by 2 or more pages | `app/components/shared/` |
| Page data, hooks, helpers | `data/`, `hooks/`, `utils/` beside that page |
| Any text the user sees | `messages/<locale>.json`, in every language |
| A color, font, size, radius, shadow or layer | `app/globals.css` |
| A path or navigation item | `lib/routes.ts` |
| Brand name, logo path | `lib/brand.ts` |
| A constant such as time zone or cookie name | `lib/constants.ts` |
| Number, money or date formatting | `lib/format.ts` |
| A motion preset | `lib/animations.ts` |
| An endpoint path | `app/services/endpoints.ts` |
| A backend route | `app/api/<resource>/route.ts` |

- MUST search `app/components/shared/` before creating a component. Extend what exists instead of making a second version.
- MUST move a component to `shared/` as soon as a second page needs it. NEVER import from another page's `components/`.
- One component per file, named like the component. Route folders are kebab-case. Hooks are `useSomething.ts`.
- Keep a component under about 100 lines. Split it by visual part.

## 2. Colors and sizes

- `app/globals.css` is the only file with raw colors or sizes. NEVER write hex, `rgb()`, or arbitrary values such as `p-[13px]` or `text-[15px]` anywhere else.
- Components use semantic classes: `bg-surface`, `text-ink-muted`, `border-edge`, `h-control`, `rounded-card`. NEVER use `--palette-*` in a component.
- Tailwind's default palette, type scale, radii, shadows and max widths are switched off. `bg-red-500`, `text-lg`, `rounded-xl` and `max-w-md` do nothing.
- Spacing classes (`p-4`, `gap-6`) are allowed. They all come from `--spacing`.
- A new non-color token MUST also be added to `lib/utils.ts`, or `cn()` will merge it wrongly.
- Ask before adding or changing a color.

## 3. Look

- Black on white with warm neutrals, square corners, thin borders. No accent color, gradients or shadows, except `shadow-overlay` on menus and dialogs.
- Success, warning, danger and info colors are for status and feedback only, never decoration. Status always has a text label, not color alone.
- One primary button per view. Other actions are `outline` or `ghost`.
- `font-heading` is for headings only. Numbers staff act on (umbrella, order, quantity, price) MUST be `font-sans tabular-nums`.
- `label-caps` is for table headers and button text only.
- NEVER add the Four Seasons name, logo, photos or fonts unless I give you the files and say the hotel approved them.

## 4. Languages

- `en` is the default. The list of languages lives only in `i18n/locales.ts`. NEVER check `locale === "ar"` in a component; read `dir` from `LOCALES`.
- NEVER hardcode text, including toasts, validation messages, placeholders and `aria-label`.
- Every key exists in every language with the same `{arguments}`. Use ICU `plural` for counts.
- MUST use logical classes: `ms me ps pe start end text-start text-end border-s border-e`. NEVER `ml mr pl pr left right text-left text-right`.
- Arrows and chevrons flip with `rtl:-scale-x-100`.
- Phone numbers, codes, emails and links inside Arabic text get `dir="ltr"`.
- `Link`, `useRouter`, `usePathname` and `redirect` come from `@/i18n/navigation`.
- Dates and numbers go through `lib/format.ts`, with Latin digits and the `Africa/Cairo` time zone in every language.

## 5. Code

- Server Components by default. Add `"use client"` only for state, effects or browser APIs, as low in the tree as possible.
- Explicit `interface` for props. No `any`, no `@ts-ignore`, no unused props, no dead code.
- Variants are typed maps (`Record<Variant, string>`) joined with `cn()`. NEVER build class names by joining strings.
- Icons come from `react-icons/fi` only.
- No `console`. Use `app/services/logger.ts`.
- Build only what the current step needs.
- Ask before adding a package or changing a major version.

## 6. Data and backend

- The browser calls our own `/api` routes through `app/services/ApiService.ts`. NEVER call `fetch`, axios or Supabase directly from a component.
- Only the server writes to the database. Prices and totals are always calculated on the server from database values.
- Every route handler validates its input with zod and checks who is calling before it reads or writes.
- Replies use real HTTP status codes and the `ApiReply` shape in `lib/types.ts`.
- Secret keys never get the `NEXT_PUBLIC_` prefix, and files that use them import `server-only`.
- NEVER fake a success. If a request fails, say what failed and what to do next.

## 7. Forms

- React Hook Form with a zod schema in `<thing>Schema.ts`. Zod messages are keys in the `validation` namespace, not sentences.
- Use the fields in `app/components/shared/form-handlers/`. NEVER style an input inside a page.
- Every field has a visible label, an error state and a disabled state while sending.

## 8. Accessibility and motion

- One `h1` per page, through `PageHeader`. Icon-only buttons have an `aria-label`.
- Menus, dialogs, switches and selects use Headless UI. Keyboard focus is always visible.
- Touch targets are at least `h-control` tall, because staff will use tablets.
- Motion is short and rare: `transform` and `opacity` only, from `lib/animations.ts`. It respects reduced motion.

## 9. Before saying "done"

1. `npm run check` and `npm run build` pass with no errors.
2. The page was opened in every language, at 375, 820 and 1280 px, with no sideways scroll.
3. Report the files changed, any assumption made, and anything not verified.
