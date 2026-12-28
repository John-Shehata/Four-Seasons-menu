import type { ReactNode } from "react";
import { Card } from "./Card";

export interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  /** What will appear here, or what to do next. */
  text: string;
  action?: ReactNode;
}

/** Shown in place of a list that has nothing in it. */
export function EmptyState({ icon, title, text, action }: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center px-6 py-16 text-center">
      <span aria-hidden="true" className="text-ink-subtle [&>svg]:size-8">
        {icon}
      </span>
      <h2 className="mt-5 text-heading font-medium">{title}</h2>
      <p className="mt-2 max-w-form text-balance text-ink-muted">{text}</p>
      {action && <div className="mt-6">{action}</div>}
    </Card>
  );
}
