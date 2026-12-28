import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/app/components/shared/LanguageSwitcher";
import { Logo } from "@/app/components/shared/Logo";
import { KitSection } from "./KitSection";

export function BrandDemo() {
  const t = useTranslations("uiKit.brand");

  return (
    <KitSection title={t("title")}>
      <div className="flex flex-wrap items-center gap-6">
        <Logo />
        <LanguageSwitcher />
      </div>
    </KitSection>
  );
}
