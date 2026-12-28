import { cn } from "@/lib/utils";

export type StatusTone = "neutral" | "info" | "success" | "warning" | "danger";

const TONE_CLASSES: Record<StatusTone, string> = {
  neutral: "bg-surface-sunken text-ink-muted",
  info: "bg-info-soft text-info",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
};

export interface StatusBadgeProps {
  tone: StatusTone;
  /** Already translated. Required, so a status is never shown by color alone. */
  label: string;
  className?: string;
}

export function StatusBadge({ tone, label, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap px-2.5 py-1 text-label font-semibold",
        TONE_CLASSES[tone],
        className
      )}
    >
      <span aria-hidden="true" className="size-1.5 bg-current" />
      {label}
    </span>
  );
}
