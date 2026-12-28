import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return { title: t("title") };
}

export default function NotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <main>
      <h1>{t("title")}</h1>
      <p>{t("text")}</p>
    </main>
  );
}
