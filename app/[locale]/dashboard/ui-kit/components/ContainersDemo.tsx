import { useTranslations } from "next-intl";
import { FiInbox, FiPlus } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { Card } from "@/app/components/shared/Card";
import { EmptyState } from "@/app/components/shared/EmptyState";
import { KitSection } from "./KitSection";

export function ContainersDemo() {
  const t = useTranslations("uiKit.containers");

  return (
    <KitSection title={t("title")}>
      <Card>{t("cardText")}</Card>
      <EmptyState
        icon={<FiInbox />}
        title={t("emptyTitle")}
        text={t("emptyText")}
        action={
          <Button variant="outline" icon={<FiPlus />}>
            {t("emptyAction")}
          </Button>
        }
      />
    </KitSection>
  );
}
