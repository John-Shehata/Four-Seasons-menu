import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Button } from "@/app/components/shared/Button";
import { Logo } from "@/app/components/shared/Logo";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { ROUTES } from "@/lib/routes";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return { title: t("title") };
}

/** The 404 page of each language. Unknown paths reach it through [...rest]. */
export default function NotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <main className="mx-auto flex min-h-dvh max-w-form flex-col items-start justify-center gap-8 p-gutter">
      <Logo />
      <PageHeader title={t("title")} subtitle={t("text")} />
      <Button href={ROUTES.dashboard.orders}>{t("action")}</Button>
    </main>
  );
}
