import "../globals.css";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { Cormorant_Garamond, IBM_Plex_Sans_Arabic, Inter, Noto_Naskh_Arabic } from "next/font/google";
import type { ReactNode } from "react";
import { LOCALE_CODES, LOCALES } from "@/i18n/locales";
import { resolveLocale, type LocaleParams } from "@/i18n/params";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { AppToaster } from "./components/AppToaster";
import Providers from "./providers/providers";

const latinSans = Inter({ subsets: ["latin"], variable: "--font-latin-sans", adjustFontFallback: false });
const latinSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-latin-serif",
  adjustFontFallback: false,
});
const arabicSans = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-arabic-sans",
  adjustFontFallback: false,
});
const arabicSerif = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-arabic-serif", adjustFontFallback: false });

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
    <html
      lang={locale}
      dir={LOCALES[locale].dir}
      className={cn(latinSans.variable, latinSerif.variable, arabicSans.variable, arabicSerif.variable)}
    >
      <body>
        <NextIntlClientProvider>
          <Providers>
            {children}
            <AppToaster />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
