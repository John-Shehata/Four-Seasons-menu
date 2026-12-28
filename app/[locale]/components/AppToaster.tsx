"use client";

import type { ReactNode } from "react";
import { resolveValue, Toaster, type ToastType } from "react-hot-toast";
import { FiAlertCircle, FiCheckCircle, FiLoader } from "react-icons/fi";
import { cn } from "@/lib/utils";

const ICONS: Record<ToastType, ReactNode> = {
  success: <FiCheckCircle className="text-success" />,
  error: <FiAlertCircle className="text-danger" />,
  loading: <FiLoader className="animate-spin" />,
  blank: null,
  custom: null,
};

/** Where every `toast()` message shows, drawn with our tokens instead of the library's own look. */
export function AppToaster() {
  return (
    <Toaster position="top-center">
      {(toast) => (
        <div
          {...toast.ariaProps}
          className={cn(
            "flex max-w-modal items-center gap-3 rounded-card border border-edge-strong bg-surface px-4 py-3 text-small text-ink transition-opacity",
            !toast.visible && "opacity-0"
          )}
        >
          <span aria-hidden="true" className="shrink-0 [&>svg]:size-icon empty:hidden">
            {ICONS[toast.type]}
          </span>
          {resolveValue(toast.message, toast)}
        </div>
      )}
    </Toaster>
  );
}
