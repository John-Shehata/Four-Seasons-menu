import { cn } from "@/lib/utils";

/** Every dropdown panel (selects, language menu). Focus moves into it, so its active row is tinted instead of outlined. */
export const MENU_PANEL_CLASSES = cn(
  "z-overlay max-h-80 overflow-y-auto rounded-card border border-edge-strong bg-surface py-1 shadow-overlay outline-none",
  "transition data-closed:-translate-y-1 data-closed:opacity-0"
);

/** A row of a dropdown panel. */
export const MENU_ITEM_CLASSES = cn(
  "group flex min-h-control w-full cursor-pointer select-none items-center justify-between gap-6 px-4 text-start text-ink",
  "data-focus:bg-surface-sunken data-selected:font-medium"
);
