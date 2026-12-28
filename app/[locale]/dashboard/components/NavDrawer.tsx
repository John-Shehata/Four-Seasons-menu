"use client";

import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { IconButton } from "@/app/components/shared/IconButton";
import { Logo } from "@/app/components/shared/Logo";
import { DashboardNav } from "./DashboardNav";

/** The navigation below `lg`: a button and the drawer it opens, which enters from the start side. */
export function NavDrawer() {
  const t = useTranslations("nav");
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <IconButton label={t("open")} icon={<FiMenu />} onClick={() => setIsOpen(true)} />

      <Dialog open={isOpen} onClose={close} aria-label={t("label")} className="relative z-overlay">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-surface-inverse/50 transition-opacity data-closed:opacity-0"
        />
        <DialogPanel
          transition
          className="fixed inset-y-0 start-0 flex w-sidebar flex-col bg-surface shadow-overlay transition-transform data-closed:-translate-x-full rtl:data-closed:translate-x-full"
        >
          <div className="flex h-topbar shrink-0 items-center justify-between border-b border-edge ps-6 pe-2">
            <Logo />
            <IconButton label={t("close")} icon={<FiX />} onClick={close} />
          </div>
          <DashboardNav onNavigate={close} />
        </DialogPanel>
      </Dialog>
    </>
  );
}
