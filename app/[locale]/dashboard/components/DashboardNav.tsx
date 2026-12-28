"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { DASHBOARD_NAV } from "@/lib/routes";
import { cn } from "@/lib/utils";

export interface DashboardNavProps {
  /** Called when a link is clicked, so the drawer can close. */
  onNavigate?: () => void;
}

/** The dashboard links. A page under a link keeps that link active. */
export function DashboardNav({ onNavigate }: DashboardNavProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className="flex-1 overflow-y-auto p-3">
      <ul className="flex flex-col gap-1">
        {DASHBOARD_NAV.map(({ href, labelKey, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex h-control items-center gap-3 rounded-control px-3 font-medium transition-colors",
                  isActive ? "bg-primary text-ink-inverse" : "text-ink-muted hover:bg-surface-sunken hover:text-ink"
                )}
              >
                <Icon aria-hidden="true" className="size-icon shrink-0" />
                {t(labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
