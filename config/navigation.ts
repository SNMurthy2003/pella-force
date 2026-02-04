/**
 * Navigation configuration for the site.
 * Defines all navigation items, their routes, and metadata.
 */

export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
  description?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const mainNavItems: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Packages",
    href: "#packages",
  },
  {
    title: "About us",
    href: "#about",
  },
  {
    title: "Blog",
    href: "#blog",
  },
  {
    title: "Contact",
    href: "#contact",
  },
] as const;

export const footerNavSections: NavSection[] = [
  {
    title: "Quick Links",
    items: [
      { title: "Home", href: "/" },
      { title: "Packages", href: "#packages" },
      { title: "About us", href: "#about" },
      { title: "Blog", href: "#blog" },
      { title: "Contact", href: "#contact" },
    ],
  },
] as const;

export const legalNavItems: NavItem[] = [
  {
    title: "Privacy Policy",
    href: "/privacy",
  },
  {
    title: "Terms of Service",
    href: "/terms",
  },
] as const;
