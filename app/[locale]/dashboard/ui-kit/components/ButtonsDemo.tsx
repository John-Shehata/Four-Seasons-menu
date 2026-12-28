import { useTranslations } from "next-intl";
import { FiEdit2, FiPlus } from "react-icons/fi";
import { Button, type ButtonVariant } from "@/app/components/shared/Button";
import { IconButton } from "@/app/components/shared/IconButton";
import { ROUTES } from "@/lib/routes";
import { KitSection } from "./KitSection";

const VARIANTS: readonly ButtonVariant[] = ["primary", "outline", "ghost", "danger"];

export function ButtonsDemo() {
  const t = useTranslations("uiKit.buttons");

  return (
    <KitSection title={t("title")}>
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-3">
          <Button variant={variant}>{t(variant)}</Button>
          <Button variant={variant} icon={<FiPlus />}>
            {t("withIcon")}
          </Button>
          <Button variant={variant} size="sm">
            {t("small")}
          </Button>
          <Button variant={variant} href={ROUTES.dashboard.uiKit}>
            {t("link")}
          </Button>
          <Button variant={variant} isLoading>
            {t("loading")}
          </Button>
          <Button variant={variant} disabled>
            {t("disabled")}
          </Button>
          <IconButton variant={variant} label={t("edit")} icon={<FiEdit2 />} />
          <IconButton variant={variant} label={t("edit")} icon={<FiEdit2 />} disabled />
        </div>
      ))}
    </KitSection>
  );
}
