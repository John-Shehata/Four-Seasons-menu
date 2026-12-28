import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** tailwind-merge taught our token names. Keep in sync with the `@theme` block in app/globals.css. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "title", "heading", "body", "small", "label"],
      font: ["sans", "heading", "brand"],
      leading: ["heading", "body"],
      tracking: ["label", "heading"],
      radius: ["control", "card"],
      shadow: ["overlay"],
      spacing: ["control", "control-sm", "icon", "sidebar", "topbar", "gutter"],
      container: ["shell", "form", "modal", "prose"],
      ease: ["brand"],
    },
    classGroups: { z: ["z-topbar", "z-sidebar", "z-overlay"] },
  },
});

/** Joins class names; when two conflict, the later one wins. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
