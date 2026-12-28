import type { ReactNode } from "react";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Buttons at the end side. One of them at most is `primary`. */
  actions?: ReactNode;
}

/** Top of every page, and the only place that renders an `h1`. */
export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b border-edge pb-6">
      <div className="min-w-0">
        <h1 className="text-title font-medium">{title}</h1>
        {subtitle && <p className="mt-1 max-w-prose text-ink-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </header>
  );
}
