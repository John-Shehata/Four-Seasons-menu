import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CardProps {
  children: ReactNode;
  className?: string;
}

/** White surface with a thin border. */
export function Card({ children, className }: CardProps) {
  return <div className={cn("rounded-card border border-edge bg-surface p-6", className)}>{children}</div>;
}
