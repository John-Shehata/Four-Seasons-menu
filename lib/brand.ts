interface Brand {
  name: string;
  /** Path in public/, e.g. "/images/logo.svg". While null, the Logo component shows the name. */
  logoSrc: string | null;
}

/** The only place that knows the brand. */
export const BRAND: Brand = {
  name: "Beach Menu",
  logoSrc: null,
};
