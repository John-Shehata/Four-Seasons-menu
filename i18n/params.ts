import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { AppLocale } from "./locales";
import { routing } from "./routing";

/** Params of every route under app/[locale]. */
export type LocaleParams = Promise<{ locale: string }>;

/** The language in the URL, ready for next-intl. Every page and layout calls it first, so it can be prerendered. */
export async function resolveLocale(params: LocaleParams): Promise<AppLocale> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  return locale;
}
