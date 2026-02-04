/**
 * Site-wide configuration constants.
 * Centralized configuration for easy maintenance and consistency.
 */

export const siteConfig = {
  name: "Pella Force",
  description:
    "Pella Force measures, analyzes, and enhances the digital power field of brands.",
  tagline: "PREDICT. PROTECT. PERFORM.",
  url: "https://pellaforce.com",
  ogImage: "https://pellaforce.com/og.jpg",
  links: {
    twitter: "https://twitter.com/pellaforce",
    linkedin: "https://linkedin.com/company/pellaforce",
    instagram: "https://instagram.com/pellaforce",
  },
  contact: {
    email: "hello@pellaforce.com",
    phone: "+1 (555) 123-4567",
    address: {
      street: "123 Security Ave",
      city: "New York",
      state: "NY",
      zip: "10001",
    },
  },
  copyright: `© ${new Date().getFullYear()} Pella Force. All rights reserved.`,
} as const;

export type SiteConfig = typeof siteConfig;
