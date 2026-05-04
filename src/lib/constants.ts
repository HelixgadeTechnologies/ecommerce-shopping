// Shared constants and configuration for the Honeypot E-Commerce app

export const SITE_CONFIG = {
  name: "Honeypot",
  tagline: "Premium E-Commerce",
  description:
    "Discover curated products with a seamless shopping experience.",
  currency: "USD",
  locale: "en-US",
} as const;

export const NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Cart", href: "/cart" },
] as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;
