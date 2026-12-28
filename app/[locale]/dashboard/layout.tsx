import type { ReactNode } from "react";
import { resolveLocale, type LocaleParams } from "@/i18n/params";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";

interface DashboardLayoutProps {
  children: ReactNode;
  params: LocaleParams;
}

export default async function DashboardLayout({ children, params }: DashboardLayoutProps) {
  await resolveLocale(params);

  return (
    <div className="min-h-dvh lg:ps-sidebar">
      <Sidebar />
      <TopBar />
      <main className="mx-auto flex max-w-shell flex-col gap-8 p-gutter">{children}</main>
    </div>
  );
}
