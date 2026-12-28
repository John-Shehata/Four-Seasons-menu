import type { ReactNode } from "react";
import { Button } from "../Button";

export interface SubmitButtonProps {
  children: ReactNode;
  /** True while the form is sending. */
  isLoading: boolean;
  /** Label while sending ("Saving…"). */
  loadingLabel: string;
  disabled?: boolean;
  className?: string;
}

/** The submit button of every form. */
export function SubmitButton({ children, isLoading, loadingLabel, ...buttonProps }: SubmitButtonProps) {
  return (
    <Button type="submit" isLoading={isLoading} {...buttonProps}>
      {isLoading ? loadingLabel : children}
    </Button>
  );
}
