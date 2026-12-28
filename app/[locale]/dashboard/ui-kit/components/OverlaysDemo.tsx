"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/app/components/shared/Button";
import { ConfirmDialog } from "@/app/components/shared/ConfirmDialog";
import { Modal } from "@/app/components/shared/Modal";
import { KitSection } from "./KitSection";

type OpenDialog = "modal" | "confirm" | null;

export function OverlaysDemo() {
  const t = useTranslations("uiKit.overlays");
  const [openDialog, setOpenDialog] = useState<OpenDialog>(null);
  const close = () => setOpenDialog(null);

  return (
    <KitSection title={t("title")}>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => setOpenDialog("modal")}>
          {t("openModal")}
        </Button>
        <Button variant="outline" onClick={() => setOpenDialog("confirm")}>
          {t("openConfirm")}
        </Button>
        <Button variant="outline" onClick={() => toast.success(t("success"))}>
          {t("showSuccess")}
        </Button>
        <Button variant="outline" onClick={() => toast.error(t("error"))}>
          {t("showError")}
        </Button>
      </div>

      <Modal isOpen={openDialog === "modal"} onClose={close} title={t("modalTitle")} text={t("modalText")} />
      <ConfirmDialog
        isOpen={openDialog === "confirm"}
        onClose={close}
        onConfirm={close}
        title={t("confirmTitle")}
        text={t("confirmText")}
        confirmLabel={t("confirmLabel")}
      />
    </KitSection>
  );
}
