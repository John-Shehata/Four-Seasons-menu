import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**/*.{ts,tsx}"],
    rules: {
      "no-console": "error",
      "react/jsx-no-literals": ["error", { noStrings: true, ignoreProps: true, allowedStrings: ["·", "/", "×"] }],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            { name: "next/link", message: "Use Link from @/i18n/navigation." },
            { name: "next/navigation", importNames: ["useRouter", "usePathname", "redirect"], message: "Use @/i18n/navigation." },
            { name: "axios", message: "Use app/services/ApiService." },
          ],
        },
      ],
    },
  },
  { files: ["app/services/**/*.ts"], rules: { "no-restricted-imports": "off" } },
  { files: ["app/services/logger.ts"], rules: { "no-console": "off" } },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
