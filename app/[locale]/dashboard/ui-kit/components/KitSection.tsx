import type { ReactNode } from "react";

export interface KitSectionProps {
  title: string;
  children: ReactNode;
}

/** A titled group of the UI kit. */
export function KitSection({ title, children }: KitSectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading font-medium">{title}</h2>
      {children}
    </section>
  );
}
