import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FiBookOpen } from "react-icons/fi";
import { EmptyState } from "@/app/components/shared/EmptyState";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { resolveLocale, type LocaleParams } from "@/i18n/params";

interface MenuPageProps {
  params: LocaleParams;
}

export async function generateMetadata({ params }: MenuPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "menu" });
  return { title: t("title") };
}

export default async function MenuPage({ params }: MenuPageProps) {
  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "menu" });

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <EmptyState icon={<FiBookOpen />} title={t("emptyTitle")} text={t("emptyText")} />
    </>
  );
}
