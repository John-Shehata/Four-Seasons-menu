"use client";

import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { setCookie } from "cookies-next/client";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { FiCheck, FiGlobe } from "react-icons/fi";
import { LOCALE_CODES, LOCALES, type AppLocale } from "@/i18n/locales";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOCALE_COOKIE } from "@/i18n/routing";
import { PREFERENCE_COOKIE_MAX_AGE } from "@/lib/constants";
import { buttonClasses } from "./Button";
import { MENU_ITEM_CLASSES, MENU_PANEL_CLASSES } from "./menuStyles";

/** Opens the same page in another language and remembers the choice (read by proxy.ts). */
export function LanguageSwitcher() {
  const t = useTranslations("common");
  const current = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const changeLanguage = (locale: AppLocale) => {
    setCookie(LOCALE_COOKIE, locale, { maxAge: PREFERENCE_COOKIE_MAX_AGE, path: "/", sameSite: "lax" });
    startTransition(() => router.replace(`${pathname}${window.location.search}`, { locale }));
  };

  return (
    <Menu>
      <MenuButton
        disabled={isPending}
        className={buttonClasses({ variant: "ghost", className: "px-3 font-sans text-small font-medium normal-case tracking-normal" })}
      >
        <FiGlobe aria-hidden="true" className="size-icon" />
        <span className="sr-only">{t("changeLanguage")}</span>
        {LOCALES[current].label}
      </MenuButton>

      <MenuItems transition anchor={{ to: "bottom end", gap: 4, padding: 8 }} className={MENU_PANEL_CLASSES}>
        {LOCALE_CODES.map((locale) => (
          <MenuItem key={locale}>
            <button
              type="button"
              lang={locale}
              aria-current={locale === current || undefined}
              onClick={() => changeLanguage(locale)}
              className={MENU_ITEM_CLASSES}
            >
              {LOCALES[locale].label}
              {locale === current && <FiCheck aria-hidden="true" className="size-icon" />}
            </button>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
