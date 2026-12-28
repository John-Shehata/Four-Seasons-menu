import { LanguageSwitcher } from "@/app/components/shared/LanguageSwitcher";
import { Logo } from "@/app/components/shared/Logo";
import { NavDrawer } from "./NavDrawer";

/** Stays at the top of every dashboard page. Below `lg` it also has the drawer button and the logo. */
export function TopBar() {
  return (
    <header className="sticky top-0 z-topbar flex h-topbar items-center gap-2 border-b border-edge bg-surface px-gutter">
      <div className="-ms-3 flex items-center gap-1 lg:hidden">
        <NavDrawer />
        <Logo />
      </div>
      <div className="-me-3 ms-auto">
        <LanguageSwitcher />
      </div>
    </header>
  );
}
