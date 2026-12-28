import { defineRouting } from "next-intl/routing";
import { DEFAULT_LOCALE, LOCALE_CODES } from "./locales";

export const LOCALE_COOKIE = "NEXT_LOCALE";

export const routing = defineRouting({
  locales: LOCALE_CODES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "always",
  /** The browser's language never overrides the default. Only the saved choice does (proxy.ts). */
  localeDetection: false,
  /** Written by LanguageSwitcher only, so there is one owner. */
  localeCookie: false,
});
