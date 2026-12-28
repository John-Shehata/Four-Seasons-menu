import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";
import { FieldFeedback, fieldDescribedBy } from "./FieldFeedback";
import { FIELD_HEIGHT, FIELD_LABEL_CLASSES, fieldBoxClasses } from "./fieldStyles";

interface BaseInputFieldProps {
  label: string;
  /** Already translated. */
  error?: string;
  hint?: string;
  /** Class of the wrapper, for layout only. */
  className?: string;
}

type InputProps = { as?: "input" } & Omit<ComponentPropsWithRef<"input">, keyof BaseInputFieldProps>;
type TextareaProps = { as: "textarea" } & Omit<ComponentPropsWithRef<"textarea">, keyof BaseInputFieldProps>;

export type InputFieldProps = BaseInputFieldProps & (InputProps | TextareaProps);

/**
 * Text, number or multi-line field.
 *
 * @example
 * <InputField label={t("name")} error={errorText(errors.name?.message)} {...register("name")} />
 * <InputField as="textarea" rows={3} label={t("notes")} {...register("notes")} />
 */
export function InputField({ label, error, hint, className, as = "input", ...controlProps }: InputFieldProps) {
  const generatedId = useId();
  const id = controlProps.id ?? generatedId;
  const boxClasses = fieldBoxClasses(Boolean(error));
  const state = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": fieldDescribedBy(id, error, hint),
  };

  return (
    <div className={cn("w-full", className)}>
      <label htmlFor={id} className={FIELD_LABEL_CLASSES}>
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          rows={4}
          {...(controlProps as ComponentPropsWithRef<"textarea">)}
          {...state}
          className={cn(boxClasses, "block resize-y py-2.5")}
        />
      ) : (
        <input
          type="text"
          {...(controlProps as ComponentPropsWithRef<"input">)}
          {...state}
          className={cn(boxClasses, FIELD_HEIGHT, "tabular-nums")}
        />
      )}
      <FieldFeedback fieldId={id} error={error} hint={hint} />
    </div>
  );
}
