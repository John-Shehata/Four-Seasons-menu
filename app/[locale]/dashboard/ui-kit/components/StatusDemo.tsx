import { useTranslations } from "next-intl";
import { StatusBadge, type StatusTone } from "@/app/components/shared/StatusBadge";
import { KitSection } from "./KitSection";

const TONES: readonly StatusTone[] = ["neutral", "info", "success", "warning", "danger"];

export function StatusDemo() {
  const t = useTranslations("uiKit.status");

  return (
    <KitSection title={t("title")}>
      <div className="flex flex-wrap gap-3">
        {TONES.map((tone) => (
          <StatusBadge key={tone} tone={tone} label={t(tone)} />
        ))}
      </div>
    </KitSection>
  );
}
