import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FiClipboard } from "react-icons/fi";
import { EmptyState } from "@/app/components/shared/EmptyState";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { resolveLocale, type LocaleParams } from "@/i18n/params";

interface OrdersPageProps {
  params: LocaleParams;
}

export async function generateMetadata({ params }: OrdersPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "orders" });
  return { title: t("title") };
}

export default async function OrdersPage({ params }: OrdersPageProps) {
  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "orders" });

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <EmptyState icon={<FiClipboard />} title={t("emptyTitle")} text={t("emptyText")} />
    </>
  );
}
