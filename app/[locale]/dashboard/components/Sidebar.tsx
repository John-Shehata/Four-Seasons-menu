import { Logo } from "@/app/components/shared/Logo";
import { DashboardNav } from "./DashboardNav";

/** Fixed navigation from `lg` up. Smaller screens use NavDrawer. */
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 start-0 z-sidebar hidden w-sidebar flex-col border-e border-edge bg-surface lg:flex">
      <div className="flex h-topbar shrink-0 items-center border-b border-edge px-6">
        <Logo />
      </div>
      <DashboardNav />
    </aside>
  );
}
