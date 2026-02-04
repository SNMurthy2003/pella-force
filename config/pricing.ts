import type { PricingPlan } from "@/types";

/**
 * Pricing configuration for subscription plans.
 */

export const YEARLY_DISCOUNT_PERCENTAGE = 17;

export const pricingPlans: PricingPlan[] = [
  {
    id: "digiguard",
    name: "DIGIGUARD SUBSCRIPTION",
    description:
      "Stay connected to every move in your brand's digital field. Monitor, measure, and maintain your online presence all in one secure system.",
    monthlyPrice: 79,
    yearlyPrice: 786,
    features: [
      "24/7 Real-time monitoring",
      "Executive dashboards",
      "Instant threat alerts",
      "Priority support",
    ],
    highlighted: true,
  },
] as const;

export const paymentMethods = [
  {
    id: "card",
    name: "Join with Card",
    type: "card" as const,
  },
  {
    id: "apple-pay",
    name: "Join with Apple Pay",
    type: "apple" as const,
  },
] as const;

export type PaymentMethod = (typeof paymentMethods)[number];
