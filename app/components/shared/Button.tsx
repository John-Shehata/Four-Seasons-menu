import type { ComponentPropsWithRef, ReactNode } from "react";
import { FiLoader } from "react-icons/fi";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "ghost" | "danger";
export type ButtonSize = "md" | "sm";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "border-primary bg-primary text-ink-inverse hover:border-primary-hover hover:bg-primary-hover",
  outline: "border-edge-strong bg-surface text-ink hover:bg-surface-sunken",
  ghost: "border-transparent bg-transparent text-ink hover:bg-surface-sunken",
  danger: "border-danger bg-danger text-ink-inverse hover:bg-surface hover:text-danger",
};

/** `sm` looks smaller, but its invisible ::after keeps the touch target as tall as `h-control`. */
const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "h-control px-6",
  sm: "relative h-control-sm px-4 after:absolute after:inset-x-0 after:-inset-y-1",
};

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/** The button look, for elements that can't be a `Button` (IconButton, Headless UI triggers). */
export function buttonClasses({ variant = "primary", size = "md", className }: ButtonStyleOptions = {}): string {
  return cn(
    "label-caps inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-control border transition-colors",
    "disabled:cursor-not-allowed disabled:border-edge disabled:bg-surface-sunken disabled:text-ink-subtle",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}

interface ButtonOwnProps extends ButtonStyleOptions {
  children: ReactNode;
  /** Decorative, before the label. */
  icon?: ReactNode;
}

type ButtonAsButtonProps = ButtonOwnProps &
  Omit<ComponentPropsWithRef<"button">, keyof ButtonOwnProps> & {
    href?: undefined;
    /** Swaps the icon for a spinner and disables the button. */
    isLoading?: boolean;
  };

type ButtonAsLinkProps = ButtonOwnProps &
  Omit<ComponentPropsWithRef<typeof Link>, keyof ButtonOwnProps | "href"> & {
    /** Renders a link. Use a path from `ROUTES`. */
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const isLinkProps = (props: ButtonProps): props is ButtonAsLinkProps => props.href !== undefined;

/**
 * @example
 * <Button icon={<FiPlus />} onClick={open}>{t("add")}</Button>
 * <Button variant="outline" href={ROUTES.dashboard.menu}>{t("openMenu")}</Button>
 */
export function Button(props: ButtonProps) {
  if (isLinkProps(props)) {
    const { variant, size, className, icon, children, ...linkProps } = props;
    return (
      <Link {...linkProps} className={buttonClasses({ variant, size, className })}>
        <ButtonIcon>{icon}</ButtonIcon>
        {children}
      </Link>
    );
  }

  const { variant, size, className, icon, children, isLoading = false, disabled, type = "button", ...buttonProps } = props;
  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={buttonClasses({ variant, size, className })}
    >
      <ButtonIcon>{isLoading ? <FiLoader className="animate-spin" /> : icon}</ButtonIcon>
      {children}
    </button>
  );
}

function ButtonIcon({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 [&>svg]:size-icon">
      {children}
    </span>
  );
}
