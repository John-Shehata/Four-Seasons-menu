"use client";

import { Description, Field, Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { useId, type Ref } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { MENU_ITEM_CLASSES, MENU_PANEL_CLASSES } from "../menuStyles";
import { FieldFeedback } from "./FieldFeedback";
import { FIELD_HEIGHT, FIELD_LABEL_CLASSES, fieldBoxClasses } from "./fieldStyles";

export interface SelectOption {
  value: string;
  /** Already translated. */
  label: string;
}

export interface SelectFieldProps {
  label: string;
  options: readonly SelectOption[];
  /** Selected value. "" shows the placeholder. */
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  name?: string;
  placeholder?: string;
  /** Already translated. */
  error?: string;
  hint?: string;
  disabled?: boolean;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Dropdown. Controlled, so react-hook-form needs a Controller.
 *
 * @example
 * <Controller name="section" control={control} render={({ field }) => <SelectField label={t("section")} options={options} {...field} />} />
 */
export function SelectField({
  label,
  options,
  value,
  onChange,
  onBlur,
  name,
  placeholder,
  error,
  hint,
  disabled,
  className,
  ref,
}: SelectFieldProps) {
  const id = useId();
  const selected = options.find((option) => option.value === value);

  return (
    <Field disabled={disabled} className={cn("w-full", className)}>
      <Label className={FIELD_LABEL_CLASSES}>{label}</Label>

      <Listbox value={value} onChange={onChange} name={name}>
        <ListboxButton
          ref={ref}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          className={cn(
            fieldBoxClasses(Boolean(error)),
            FIELD_HEIGHT,
            "group flex cursor-pointer items-center justify-between gap-3 text-start data-open:border-edge-strong"
          )}
        >
          <span className={cn("truncate", !selected && "text-ink-subtle")}>{selected?.label ?? placeholder}</span>
          <FiChevronDown aria-hidden="true" className="size-icon shrink-0 transition-transform group-data-open:rotate-180" />
        </ListboxButton>

        <ListboxOptions
          transition
          anchor={{ to: "bottom", gap: 4, padding: 8 }}
          className={cn(MENU_PANEL_CLASSES, "w-(--button-width)")}
        >
          {options.map((option) => (
            <ListboxOption key={option.value} value={option.value} className={MENU_ITEM_CLASSES}>
              {option.label}
              <FiCheck aria-hidden="true" className="invisible size-icon shrink-0 group-data-selected:visible" />
            </ListboxOption>
          ))}
        </ListboxOptions>
      </Listbox>

      {/* Headless UI points the button's aria-describedby here. */}
      <Description as="div">
        <FieldFeedback fieldId={id} error={error} hint={hint} />
      </Description>
    </Field>
  );
}
