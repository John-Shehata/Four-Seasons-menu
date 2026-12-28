"use client";

import { Description, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { FiX } from "react-icons/fi";
import { IconButton } from "./IconButton";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  /** One line under the title. */
  text?: string;
  children?: ReactNode;
  /** Buttons at the end side of the last row. */
  footer?: ReactNode;
}

/** Dialog window. Escape, the backdrop and the close button all call `onClose`. */
export function Modal({ isOpen, onClose, title, text, children, footer }: ModalProps) {
  const t = useTranslations("common");

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-overlay">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-surface-inverse/50 transition-opacity data-closed:opacity-0"
      />

      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className="w-full max-w-modal rounded-card bg-surface p-6 shadow-overlay transition data-closed:translate-y-4 data-closed:opacity-0"
          >
            <div className="flex items-start justify-between gap-4">
              <DialogTitle className="pt-2 text-heading font-medium">{title}</DialogTitle>
              <IconButton label={t("close")} icon={<FiX />} onClick={onClose} className="-me-3" />
            </div>
            {text && <Description className="mt-2 text-ink-muted">{text}</Description>}
            {children && <div className="mt-6">{children}</div>}
            {footer && <div className="mt-8 flex flex-wrap justify-end gap-3">{footer}</div>}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
