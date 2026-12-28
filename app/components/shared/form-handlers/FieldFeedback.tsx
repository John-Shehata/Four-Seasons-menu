import { FiAlertCircle } from "react-icons/fi";

/** `aria-describedby` of a control whose messages are drawn by FieldFeedback. */
export const fieldDescribedBy = (fieldId: string, error?: string, hint?: string) =>
  error || hint ? `${fieldId}-feedback` : undefined;

export interface FieldFeedbackProps {
  /** id of the control. The line gets `${fieldId}-feedback`. */
  fieldId: string;
  /** Already translated. Replaces the hint. */
  error?: string;
  hint?: string;
}

/** The error, or the hint, under a control. */
export function FieldFeedback({ fieldId, error, hint }: FieldFeedbackProps) {
  if (error) {
    return (
      <p id={`${fieldId}-feedback`} role="alert" className="mt-2 flex items-center gap-2 text-small font-medium text-danger">
        <FiAlertCircle aria-hidden="true" className="size-icon shrink-0" />
        {error}
      </p>
    );
  }

  if (!hint) return null;

  return (
    <p id={`${fieldId}-feedback`} className="mt-2 text-small text-ink-muted">
      {hint}
    </p>
  );
}
