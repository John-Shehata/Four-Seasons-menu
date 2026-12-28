/** Every language of the app. To add one: a line here, a `messages/<code>.json` file, and a font if its script needs one. */
export const LOCALES = {
  en: { label: "English", dir: "ltr" },
  ar: { label: "العربية", dir: "rtl" },
} as const satisfies Record<string, { label: string; dir: "ltr" | "rtl" }>;

export type AppLocale = keyof typeof LOCALES;

export const LOCALE_CODES = Object.keys(LOCALES) as AppLocale[];
export const DEFAULT_LOCALE: AppLocale = "en";
