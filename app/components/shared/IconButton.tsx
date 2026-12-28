import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { buttonClasses, type ButtonVariant } from "./Button";

export interface IconButtonProps extends Omit<ComponentPropsWithRef<"button">, "children" | "aria-label"> {
  /** Already-translated name, read by screen readers and shown on hover. */
  label: string;
  icon: ReactNode;
  variant?: ButtonVariant;
}

/** A square button with an icon only. */
export function IconButton({ label, icon, variant = "ghost", className, type = "button", ...buttonProps }: IconButtonProps) {
  return (
    <button
      {...buttonProps}
      type={type}
      aria-label={label}
      title={label}
      className={buttonClasses({ variant, className: cn("w-control px-0 [&>svg]:size-icon", className) })}
    >
      {icon}
    </button>
  );
}
