import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FiLayers } from "react-icons/fi";
import { EmptyState } from "@/app/components/shared/EmptyState";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { resolveLocale, type LocaleParams } from "@/i18n/params";

interface SectionsPageProps {
  params: LocaleParams;
}

export async function generateMetadata({ params }: SectionsPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "sections" });
  return { title: t("title") };
}

export default async function SectionsPage({ params }: SectionsPageProps) {
  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "sections" });

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <EmptyState icon={<FiLayers />} title={t("emptyTitle")} text={t("emptyText")} />
    </>
  );
}
