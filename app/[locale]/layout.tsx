import "../globals.css";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { LOCALE_CODES, LOCALES } from "@/i18n/locales";
import { resolveLocale, type LocaleParams } from "@/i18n/params";
import { BRAND } from "@/lib/brand";

interface LocaleLayoutProps {
  children: ReactNode;
  params: LocaleParams;
}

export const metadata: Metadata = {
  title: { default: BRAND.name, template: `%s | ${BRAND.name}` },
  robots: { index: false },
};

export const generateStaticParams = () => LOCALE_CODES.map((locale) => ({ locale }));

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const locale = await resolveLocale(params);

  return (
    <html lang={locale} dir={LOCALES[locale].dir}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
