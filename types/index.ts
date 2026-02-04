import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Feature card data structure.
 */
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  iconVariant?: "default" | "filled" | "duo";
}

/**
 * Pricing plan data structure.
 */
export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

/**
 * Billing period options.
 */
export type BillingPeriod = "monthly" | "yearly";

/**
 * Social media link structure.
 */
export interface SocialLink {
  name: string;
  href: string;
  icon: ReactNode;
  ariaLabel: string;
}

/**
 * Contact information structure.
 */
export interface ContactInfo {
  type: "email" | "phone" | "address";
  icon: LucideIcon;
  value: string;
  href?: string;
}

/**
 * Animation variants for Framer Motion (if used later).
 */
export interface AnimationVariants {
  hidden: Record<string, unknown>;
  visible: Record<string, unknown>;
}

/**
 * Component size variants.
 */
export type Size = "sm" | "md" | "lg" | "xl";

/**
 * Component color variants.
 */
export type ColorVariant = "default" | "primary" | "secondary" | "gold" | "destructive";
