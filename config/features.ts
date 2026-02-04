import { ShieldCheck, FileSearch, Zap } from "lucide-react";
import type { Feature } from "@/types";

/**
 * Features configuration for the landing page.
 * Each feature represents a key capability of the product.
 */

export const features: Feature[] = [
  {
    id: "real-time-supervision",
    title: "Real-time Supervision",
    description: "Real-time supervision across all digital platforms",
    icon: ShieldCheck,
    iconVariant: "default",
  },
  {
    id: "executive-insights",
    title: "Executive Insights",
    description: "Executive-level summary with insights & recommendations",
    icon: FileSearch,
    iconVariant: "default",
  },
  {
    id: "early-warning",
    title: "Early Warning System",
    description: "Get notified before risks turn into problems",
    icon: Zap,
    iconVariant: "filled",
  },
] as const;
