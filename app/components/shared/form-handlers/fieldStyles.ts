import { cn } from "@/lib/utils";

/** Shared look of every form control, so a field is never styled inside a page. */

export const FIELD_LABEL_CLASSES = "mb-2 block text-small font-medium text-ink";

/** Height of single-line controls. */
export const FIELD_HEIGHT = "h-control";

/** Box of a control with its error and disabled states. Focus uses the global outline from globals.css. */
export function fieldBoxClasses(hasError: boolean): string {
  return cn(
    "w-full rounded-control border bg-surface px-3 text-body text-ink transition-colors placeholder:text-ink-subtle",
    "disabled:cursor-not-allowed disabled:border-edge disabled:bg-surface-sunken disabled:text-ink-subtle",
    hasError ? "border-danger" : "border-edge-control hover:border-edge-strong"
  );
}
