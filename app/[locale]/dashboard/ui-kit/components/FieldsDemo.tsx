"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { SelectField } from "@/app/components/shared/form-handlers/SelectField";
import { SubmitButton } from "@/app/components/shared/form-handlers/SubmitButton";
import { SwitchField } from "@/app/components/shared/form-handlers/SwitchField";
import { KitSection } from "./KitSection";

const OPTIONS = ["optionOne", "optionTwo", "optionThree"] as const;

export function FieldsDemo() {
  const t = useTranslations("uiKit.fields");
  const tValidation = useTranslations("validation");
  const [option, setOption] = useState("");
  const [isOn, setIsOn] = useState(true);
  const options = OPTIONS.map((value) => ({ value, label: t(value) }));

  return (
    <KitSection title={t("title")}>
      <div className="grid max-w-shell items-start gap-6 md:grid-cols-2">
        <InputField label={t("name")} placeholder={t("namePlaceholder")} hint={t("nameHint")} />
        <InputField label={t("nameError")} error={tValidation("required")} />
        <InputField label={t("price")} type="number" min={0} defaultValue={120} />
        <InputField label={t("disabled")} defaultValue={t("optionOne")} disabled />
        <SelectField
          label={t("section")}
          placeholder={t("sectionPlaceholder")}
          options={options}
          value={option}
          onChange={setOption}
        />
        <SelectField
          label={t("sectionError")}
          placeholder={t("sectionPlaceholder")}
          options={options}
          value={option}
          onChange={setOption}
          error={tValidation("required")}
        />
        <InputField as="textarea" label={t("notes")} />
        <SelectField label={t("disabledSelect")} options={options} value="optionOne" onChange={setOption} disabled />
        <SwitchField label={t("visible")} hint={t("visibleHint")} checked={isOn} onChange={setIsOn} />
        <SwitchField label={t("disabledSwitch")} checked onChange={setIsOn} disabled />
      </div>
      <div className="flex flex-wrap gap-3">
        <SubmitButton isLoading={false} loadingLabel={t("saving")}>
          {t("save")}
        </SubmitButton>
        <SubmitButton isLoading loadingLabel={t("saving")}>
          {t("save")}
        </SubmitButton>
      </div>
    </KitSection>
  );
}
