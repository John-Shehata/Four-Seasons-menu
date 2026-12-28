"use client";

import { useTranslations } from "next-intl";
import { Button } from "./Button";
import { Modal } from "./Modal";

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  /** What will happen, and whether it can be undone. */
  text: string;
  /** Names the action ("Delete drink"), never "OK". */
  confirmLabel: string;
  /** While true, the dialog can't be closed. */
  isLoading?: boolean;
}

/** Asks before an action that can't be undone, such as deleting. */
export function ConfirmDialog({ isOpen, onClose, onConfirm, title, text, confirmLabel, isLoading = false }: ConfirmDialogProps) {
  const t = useTranslations("common");
  const close = () => {
    if (!isLoading) onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={close}
      title={title}
      text={text}
      footer={
        <>
          <Button variant="outline" onClick={close} disabled={isLoading}>
            {t("cancel")}
          </Button>
          <Button variant="danger" onClick={onConfirm} isLoading={isLoading}>
            {confirmLabel}
          </Button>
        </>
      }
    />
  );
}
