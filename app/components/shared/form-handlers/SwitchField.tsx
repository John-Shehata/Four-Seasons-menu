"use client";

import { Description, Field, Label, Switch } from "@headlessui/react";
import { cn } from "@/lib/utils";

export interface SwitchFieldProps {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/** An on or off setting, such as showing or hiding a drink. The invisible ::after makes the switch easy to touch. */
export function SwitchField({ label, hint, checked, onChange, disabled, className }: SwitchFieldProps) {
  return (
    <Field disabled={disabled} className={cn("flex min-h-control items-center justify-between gap-4", className)}>
      <div className="min-w-0">
        <Label className="block cursor-pointer text-small font-medium text-ink data-disabled:cursor-not-allowed data-disabled:text-ink-subtle">
          {label}
        </Label>
        {hint && <Description className="text-small text-ink-muted">{hint}</Description>}
      </div>

      <Switch
        checked={checked}
        onChange={onChange}
        className={cn(
          "group relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-control bg-edge-control p-1 transition-colors",
          "after:absolute after:inset-x-0 after:-inset-y-2.5",
          "data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-40"
        )}
      >
        <span
          aria-hidden="true"
          className="size-4 rounded-control bg-surface transition-transform group-data-checked:translate-x-5 rtl:group-data-checked:-translate-x-5"
        />
      </Switch>
    </Field>
  );
}
