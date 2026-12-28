import type { IconType } from "react-icons";
import { FiBookOpen, FiClipboard, FiLayers, FiUmbrella } from "react-icons/fi";

/** Every internal path. Components never write a path by hand. */
export const ROUTES = {
  dashboard: {
    root: "/dashboard",
    orders: "/dashboard/orders",
    menu: "/dashboard/menu",
    sections: "/dashboard/sections",
    umbrellas: "/dashboard/umbrellas",
    uiKit: "/dashboard/ui-kit",
  },
} as const;

export interface DashboardNavItem {
  href: string;
  /** Key in the `nav` messages. */
  labelKey: "orders" | "menu" | "sections" | "umbrellas";
  icon: IconType;
}

/** Sidebar and drawer links, in display order. */
export const DASHBOARD_NAV: readonly DashboardNavItem[] = [
  { href: ROUTES.dashboard.orders, labelKey: "orders", icon: FiClipboard },
  { href: ROUTES.dashboard.menu, labelKey: "menu", icon: FiBookOpen },
  { href: ROUTES.dashboard.sections, labelKey: "sections", icon: FiLayers },
  { href: ROUTES.dashboard.umbrellas, labelKey: "umbrellas", icon: FiUmbrella },
];
