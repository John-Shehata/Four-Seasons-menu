import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FiUmbrella } from "react-icons/fi";
import { EmptyState } from "@/app/components/shared/EmptyState";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { resolveLocale, type LocaleParams } from "@/i18n/params";

interface UmbrellasPageProps {
  params: LocaleParams;
}

export async function generateMetadata({ params }: UmbrellasPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "umbrellas" });
  return { title: t("title") };
}

export default async function UmbrellasPage({ params }: UmbrellasPageProps) {
  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "umbrellas" });

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <EmptyState icon={<FiUmbrella />} title={t("emptyTitle")} text={t("emptyText")} />
    </>
  );
}
