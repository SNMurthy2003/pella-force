"use client";

import * as React from "react";
import { useState } from "react";

/* ============================================================================
   Types
   ============================================================================ */

interface Feature {
  text: string;
  included: boolean;
}

interface PricingCardData {
  title: string;
  subtitle: string;
  price: number;
  features: Feature[];
  isPopular?: boolean;
  isSoldOut?: boolean;
  accentColor?: "green" | "yellow";
}

/* ============================================================================
   Constants
   ============================================================================ */

const PRICING_DATA: PricingCardData[] = [
  {
    title: "STRATEGY & BUSINESS PLAN DEVELOPMENT",
    subtitle: "Your 12-Month Growth Roadmap",
    price: 25000,
    accentColor: "green",
    features: [
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply", included: false },
      { text: "Lorem Ipsum is simply", included: false },
    ],
    isPopular: false,
    isSoldOut: false,
  },
  {
    title: "BRAND PERCEPTION & PR STRATEGY",
    subtitle: "Shape How the World Sees You",
    price: 35000,
    accentColor: "green",
    features: [
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply", included: false },
    ],
    isPopular: false,
    isSoldOut: true,
  },
  {
    title: "DIGITAL FORCE INTEGRATION",
    subtitle: "Unify Your Digital Ecosystem",
    price: 55000,
    accentColor: "green",
    features: [
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply", included: false },
      { text: "Lorem Ipsum is simply", included: false },
    ],
    isPopular: true,
    isSoldOut: false,
  },
  {
    title: "REPUTATION & AUTHORITY BUILDING",
    subtitle: "Turn Trust into Influence",
    price: 80000,
    accentColor: "green",
    features: [
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply", included: false },
      { text: "Lorem Ipsum is simply", included: false },
    ],
    isPopular: false,
    isSoldOut: false,
  },
  {
    title: "EXECUTIVE PRESENTATION & DELIVERY",
    subtitle: "From Data to Direction",
    price: 80000,
    accentColor: "green",
    features: [
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply dummy text of the printing", included: true },
      { text: "Lorem Ipsum is simply", included: false },
    ],
    isPopular: false,
    isSoldOut: false,
  },
];

/* ============================================================================
   Icons
   ============================================================================ */

function CheckIcon({ color = "#22c55e" }: { color?: string }) {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function InfoCircleIcon({ color }: { color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  );
}

function CreditCardIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  );
}

function ApplePayLogo() {
  return (
    <svg height="16" viewBox="0 0 50 21" fill="currentColor">
      <path d="M9.438 6.675c-.601.71-1.553 1.26-2.505 1.18-.12-.951.347-1.963.892-2.583.6-.71 1.652-1.23 2.504-1.27.1.99-.28 1.963-.89 2.673zm.88 1.351c-1.381-.08-2.562.79-3.223.79-.66 0-1.67-.75-2.763-.73-1.422.02-2.742.83-3.472 2.11-1.492 2.582-.39 6.405 1.062 8.505.71 1.03 1.552 2.182 2.663 2.142 1.062-.04 1.472-.69 2.762-.69 1.282 0 1.652.69 2.773.67 1.151-.02 1.872-1.05 2.582-2.08.8-1.18 1.132-2.322 1.152-2.382-.02-.02-2.212-.86-2.232-3.39-.02-2.112 1.72-3.122 1.8-3.182-1-1.47-2.532-1.63-3.073-1.67h-.03zM21.438 4.355c2.893 0 4.91 2.003 4.91 4.91 0 2.921-2.058 4.937-4.993 4.937h-3.2v5.113h-2.31V4.355h5.593zm-3.283 7.878h2.657c2.016 0 3.159-1.09 3.159-2.981 0-1.893-1.143-2.968-3.145-2.968h-2.67v5.949zm8.233 2.453c0-1.905 1.462-3.076 4.053-3.213l2.98-.177v-.846c0-1.212-.803-1.933-2.153-1.933-1.28 0-2.085.61-2.277 1.55h-2.1c.109-1.92 1.808-3.337 4.446-3.337 2.61 0 4.322 1.39 4.322 3.528v7.38h-2.14v-1.76h-.054c-.625 1.197-1.987 1.934-3.41 1.934-2.114 0-3.667-1.308-3.667-3.126zm7.033-.927v-.872l-2.684.163c-1.336.096-2.086.693-2.086 1.607 0 .927.79 1.54 1.987 1.54 1.557 0 2.783-1.076 2.783-2.438zm4.65 7.987v-1.81c.164.04.54.04.718.04.997 0 1.54-.423 1.865-1.513l.19-.625-3.924-10.903h2.414l2.737 8.86h.04l2.737-8.86h2.345l-4.078 11.391c-.927 2.629-1.987 3.474-4.214 3.474-.177 0-.663-.027-.83-.054z" />
    </svg>
  );
}

/* ============================================================================
   Sub-Components
   ============================================================================ */

function TabSwitcher({
  activeTab,
  onTabChange,
}: {
  activeTab: "seo" | "force";
  onTabChange: (tab: "seo" | "force") => void;
}) {
  return (
    <div className="flex justify-center gap-3 sm:gap-4 mb-14">
      <button
        onClick={() => onTabChange("seo")}
        className="px-8 py-3 rounded-full text-sm font-medium transition-all duration-300"
        style={{
          background: activeTab === "seo"
            ? "linear-gradient(108.74deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.04) 100%)"
            : "transparent",
          border: activeTab === "seo"
            ? "1px solid rgba(255, 255, 255, 0.2)"
            : "1px solid rgba(255, 255, 255, 0.1)",
          color: activeTab === "seo" ? "#ffffff" : "#6b7280",
          backdropFilter: "blur(20px)",
        }}
      >
        SEO Reports
      </button>
      <button
        onClick={() => onTabChange("force")}
        className="px-8 py-3 rounded-full text-sm font-medium transition-all duration-300"
        style={{
          background: activeTab === "force"
            ? "linear-gradient(108.74deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.04) 100%)"
            : "transparent",
          border: activeTab === "force"
            ? "1px solid rgba(255, 255, 255, 0.2)"
            : "1px solid rgba(255, 255, 255, 0.1)",
          color: activeTab === "force" ? "#ffffff" : "#6b7280",
          backdropFilter: "blur(20px)",
        }}
      >
        Force Reports
      </button>
    </div>
  );
}

function PricingCard({ data }: { data: PricingCardData }) {
  const { title, subtitle, price, features, isPopular, isSoldOut, accentColor = "green" } = data;

  const checkColor = accentColor === "yellow" ? "#eab308" : "#22c55e";
  const checkBgColor = accentColor === "yellow" ? "rgba(113, 63, 18, 0.6)" : "rgba(22, 101, 52, 0.6)";
  const detailsColor = isPopular ? "#22c55e" : accentColor === "yellow" ? "#eab308" : "#ef4444";

  return (
    <div className="relative flex flex-col">
      {/* Most Popular Badge */}
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <span
            className="text-[10px] font-semibold px-4 py-1.5 rounded-full uppercase tracking-wide whitespace-nowrap"
            style={{ backgroundColor: "#d4a853", color: "#000000" }}
          >
            Most Popular
          </span>
        </div>
      )}

      {/* Card Container */}
      <div
        className="relative flex flex-col h-full rounded-xl overflow-hidden"
        style={{
          minHeight: "680px",
          background: isPopular
            ? "linear-gradient(180deg, rgba(13, 31, 26, 0.95) 0%, rgba(10, 15, 13, 0.98) 100%)"
            : "linear-gradient(180deg, rgba(20, 20, 20, 0.95) 0%, rgba(10, 10, 10, 0.98) 100%)",
          border: isPopular ? "1px solid #eab308" : isSoldOut ? "1px solid rgba(239, 68, 68, 0.7)" : "1px solid rgba(255, 255, 255, 0.5)",
          boxShadow: isPopular
            ? "0 0 60px rgba(34, 197, 94, 0.12), inset 0 1px 0 rgba(34, 197, 94, 0.1)"
            : "none",
        }}
      >
        {/* Green glow at bottom for popular card */}
        {isPopular && (
          <div
            className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
            style={{
              background: "linear-gradient(180deg, transparent 0%, rgba(34, 197, 94, 0.08) 100%)",
            }}
          />
        )}

        {/* Sold Out Banner - light red with border */}
        {isSoldOut && (
          <div
            className="absolute left-4 right-4 z-30 flex items-center justify-center"
            style={{ bottom: "130px" }}
          >
            <div
              className="w-full font-bold text-[14px] py-3 uppercase tracking-[0.2em] text-center rounded-lg"
              style={{
                backgroundColor: "rgba(220, 38, 38, 0.15)",
                color: "#ef4444",
                border: "1px solid rgba(239, 68, 68, 0.4)",
              }}
            >
              SOLD OUT
            </div>
          </div>
        )}

        {/* Card Content */}
        <div className="flex flex-col h-full p-5">
          {/* Header */}
          <div className="text-center mb-4 pt-2">
            <h3
              className="font-bold text-[11px] uppercase leading-tight mb-2"
              style={{ color: "#ffffff", letterSpacing: "0.02em" }}
            >
              {title}
            </h3>
            <p className="text-[10px] leading-relaxed italic" style={{ color: "#6b7280" }}>
              {subtitle}
            </p>
          </div>

          {/* Price */}
          <div className="text-center mb-4">
            <div className="text-[32px] font-bold mb-1" style={{ color: "#ffffff" }}>
              ${price.toLocaleString()}
            </div>
            <p className="text-[10px]" style={{ color: "#6b7280" }}>
              one-time payment
            </p>
          </div>

          {/* Divider */}
          <div style={{ borderTop: "1px solid rgba(60, 60, 60, 0.5)", marginBottom: "16px" }} />

          {/* Features */}
          <div className="flex-1 space-y-3 mb-5">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                {feature.included ? (
                  <div
                    className="flex-shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center"
                    style={{ backgroundColor: checkBgColor }}
                  >
                    <CheckIcon color={checkColor} />
                  </div>
                ) : (
                  <div className="flex-shrink-0 w-[18px] h-[18px] flex items-center justify-center">
                    <XIcon />
                  </div>
                )}
                <span
                  className="text-[11px] leading-relaxed"
                  style={{ color: feature.included ? "#b0b0b0" : "#6b7280" }}
                >
                  {feature.text}
                </span>
              </div>
            ))}
          </div>

          {/* More Details - hide for sold out cards */}
          {!isSoldOut && (
            <div className="mb-6">
              <button
                className="w-full py-3 px-4 rounded-lg text-[11px] font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  color: "#ffffff",
                }}
              >
                <InfoCircleIcon color="#eab308" />
                <span>More Details</span>
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              className="w-full py-3 px-4 rounded-lg text-[11px] font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90"
              style={{
                backgroundColor: "transparent",
                border: isPopular ? "1px solid rgba(34, 197, 94, 0.5)" : "1px solid rgba(80, 80, 80, 0.6)",
                color: isPopular ? "#22c55e" : "#a0a0a0",
              }}
            >
              <CreditCardIcon />
              <span>Join with Card</span>
            </button>

            <button
              className="w-full py-3 px-4 rounded-lg text-[11px] font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90"
              style={{
                backgroundColor: isPopular ? "#22c55e" : "#ffffff",
                color: "#000000",
              }}
            >
              <span>Join with</span>
              <ApplePayLogo />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialProof() {
  return (
    <div className="flex flex-col items-center justify-center mt-14">
      <div className="flex items-center gap-3 mb-1.5">
        <div className="flex -space-x-2">
          <div
            className="w-7 h-7 rounded-full"
            style={{
              background: "linear-gradient(135deg, #fbbf24 0%, #f97316 100%)",
              border: "2px solid #050505",
            }}
          />
          <div
            className="w-7 h-7 rounded-full"
            style={{
              background: "linear-gradient(135deg, #60a5fa 0%, #a855f7 100%)",
              border: "2px solid #050505",
            }}
          />
          <div
            className="w-7 h-7 rounded-full"
            style={{
              background: "linear-gradient(135deg, #4ade80 0%, #14b8a6 100%)",
              border: "2px solid #050505",
            }}
          />
        </div>
        <span className="font-semibold text-sm" style={{ color: "#22c55e" }}>
          Join 197,000+ members
        </span>
      </div>
      <p className="text-sm" style={{ color: "#6b7280" }}>
        already transforming their companies
      </p>
    </div>
  );
}

/* ============================================================================
   Main Component
   ============================================================================ */

export function Pricing() {
  const [activeTab, setActiveTab] = useState<"seo" | "force">("force");

  return (
    <section className="relative w-full py-16 px-6 overflow-hidden" style={{ backgroundColor: "#050505" }}>
      {/* Subtle gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(34, 197, 94, 0.04) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-[1250px] mx-auto">
        {/* Tab Switcher */}
        <TabSwitcher activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-4">
          {PRICING_DATA.map((card, index) => (
            <PricingCard key={index} data={card} />
          ))}
        </div>

        {/* Social Proof */}
        <SocialProof />
      </div>
    </section>
  );
}

export default Pricing;
