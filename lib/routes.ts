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
