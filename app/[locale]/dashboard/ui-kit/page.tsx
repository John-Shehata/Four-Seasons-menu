import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { resolveLocale, type LocaleParams } from "@/i18n/params";
import { BrandDemo } from "./components/BrandDemo";
import { ButtonsDemo } from "./components/ButtonsDemo";
import { ContainersDemo } from "./components/ContainersDemo";
import { FieldsDemo } from "./components/FieldsDemo";
import { OverlaysDemo } from "./components/OverlaysDemo";
import { StatusDemo } from "./components/StatusDemo";

interface UiKitPageProps {
  params: LocaleParams;
}

export async function generateMetadata({ params }: UiKitPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "uiKit" });
  return { title: t("title") };
}

/** Every shared component in all its states. Development only, and not in the navigation. */
export default async function UiKitPage({ params }: UiKitPageProps) {
  if (process.env.NODE_ENV === "production") notFound();

  const t = await getTranslations({ locale: await resolveLocale(params), namespace: "uiKit" });

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <ButtonsDemo />
      <StatusDemo />
      <FieldsDemo />
      <OverlaysDemo />
      <ContainersDemo />
      <BrandDemo />
    </>
  );
}
