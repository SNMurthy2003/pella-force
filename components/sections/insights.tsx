"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/* ============================================================================
   Types
   ============================================================================ */

interface CardData {
  title: string;
  description: string;
  chart: "line" | "radar" | "tags";
}

/* ============================================================================
   Constants
   ============================================================================ */

const CARDS_DATA: CardData[] = [
  {
    title: "Data Collection",
    description:
      "Pella Force collects accurate data from all relevant digital channels. This ensures a complete and reliable foundation for analysis.",
    chart: "line",
  },
  {
    title: "Insight Generation",
    description:
      "The collected data is analyzed to identify actionable opportunities. Our insights assist you make informed, strategic decisions.",
    chart: "radar",
  },
  {
    title: "Report Delivery",
    description:
      "Clear, structured reports are prepared and delivered for easy use. Each report provides the key metrics and recommendations needed to act.",
    chart: "tags",
  },
];

const TAGS = ["SEO", "Branding", "Strategy", "Branding", "Strategy", "SEO", "Branding", "Strategy"];

/* ============================================================================
   Chart Components
   ============================================================================ */

function LineChart() {
  return (
    <div className="relative h-40 w-full rounded-lg bg-white/5 border border-white/10 p-4 overflow-hidden">
      {/* Horizontal grid lines */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute left-0 w-full border-t border-white/10"
          style={{ top: `${20 + i * 20}%` }}
        />
      ))}

      {/* Line chart SVG */}
      <svg viewBox="0 0 300 120" className="w-full h-full">
        <path
          d="M10 90 C40 40, 80 70, 120 50 S180 30, 220 45 S260 20, 290 10"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
        {/* Highlight dot with glow */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx="220" cy="45" r="5" fill="#FFD600" filter="url(#glow)" />
      </svg>
    </div>
  );
}

function RadarChart() {
  return (
    <div className="relative h-40 w-full rounded-lg bg-white/5 border border-white/10 overflow-hidden">
      {/* Semi-circle arcs at the top opening downward */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2">
        {[1, 2, 3, 4, 5].map((r) => (
          <div
            key={r}
            className="absolute left-1/2 -translate-x-1/2 top-0 rounded-b-full border border-white/10 border-t-0"
            style={{
              width: `${r * 60}px`,
              height: `${r * 30}px`,
            }}
          />
        ))}
      </div>

      {/* Data points on arcs 2, 3, 4 - positioned on the circle borders with glow */}
      <span className="absolute w-3 h-3 bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#FFD600,0_0_20px_#FFD600]" style={{ top: "32%", left: "62%" }} />
      <span className="absolute w-3 h-3 bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#FFD600,0_0_20px_#FFD600]" style={{ top: "52%", left: "38%" }} />
      <span className="absolute w-3 h-3 bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#FFD600,0_0_20px_#FFD600]" style={{ top: "72%", left: "58%" }} />
    </div>
  );
}

function TagsPanel() {
  return (
    <div className="h-40 w-full rounded-lg bg-white/5 border border-white/10 p-4 grid grid-cols-3 gap-3 overflow-hidden">
      {TAGS.map((tag, i) => (
        <div
          key={i}
          className="bg-white/5 border border-white/10 rounded-md text-xs text-gray-300 flex items-center justify-center py-2"
        >
          {tag}
        </div>
      ))}
    </div>
  );
}

/* ============================================================================
   Sub-Components
   ============================================================================ */

function GlassCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 pb-10",
        "shadow-2xl hover:bg-white/10 transition-colors duration-300",
        "min-h-[320px] flex flex-col",
        className
      )}
    >
      {children}
    </div>
  );
}

function ChartRenderer({ type }: { type: "line" | "radar" | "tags" }) {
  switch (type) {
    case "line":
      return <LineChart />;
    case "radar":
      return <RadarChart />;
    case "tags":
      return <TagsPanel />;
    default:
      return null;
  }
}

function InsightCard({ data }: { data: CardData }) {
  return (
    <GlassCard>
      <ChartRenderer type={data.chart} />
      <h3 className="mt-6 text-lg font-medium text-white">{data.title}</h3>
      <p className="mt-2 text-sm text-gray-400 leading-relaxed">{data.description}</p>
    </GlassCard>
  );
}

/* ============================================================================
   Main Component
   ============================================================================ */

export function Insights() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#050b12] via-[#050f18] to-black text-white px-6 pt-16 pb-0 overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_45%)]" />

      {/* Map and Language Badge */}
      <div className="relative flex flex-col items-center mb-8">
        {/* Map Image */}
        <div className="relative w-full max-w-6xl">
          <Image
            src="/mapbase.png"
            alt="World Map"
            width={900}
            height={400}
            className="w-full h-auto object-contain brightness-[3]"
          />
        </div>

        {/* Language Badge - Glassmorphism Pill */}
        <div
          className="relative flex items-center justify-center mt-8 sm:mt-16"
          style={{
            width: "min(317px, 90vw)",
            height: "54px",
            borderRadius: "39.02px",
            background: "linear-gradient(108.74deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 100%)",
            backdropFilter: "blur(78px)",
            boxShadow: "0px 0px 39.02px -19.51px #00000080",
            border: "0.78px solid transparent",
            borderImage: "linear-gradient(108.74deg, rgba(105, 120, 255, 0.094) 0%, rgba(255, 255, 255, 0.18) 36.46%, rgba(255, 255, 255, 0.1) 73.96%, rgba(13, 220, 170, 0.082) 100%) 1",
          }}
        >
          {/* Inner border overlay for gradient effect */}
          <div
            className="absolute inset-0 rounded-[39.02px] pointer-events-none"
            style={{
              background: "linear-gradient(108.74deg, rgba(105, 120, 255, 0.094) 0%, rgba(255, 255, 255, 0.18) 36.46%, rgba(255, 255, 255, 0.1) 73.96%, rgba(13, 220, 170, 0.082) 100%)",
              padding: "0.78px",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
          <div className="flex items-center gap-2 text-[17.95px] font-normal leading-none text-[#878787]">
            <span>Reports in</span>
            <Image
              src="/reports.png"
              alt="Reports"
              width={24}
              height={24}
              className="h-6 w-auto object-contain"
            />
            <span>Your Language</span>
          </div>
        </div>
      </div>

      {/* Header text */}
      <div className="relative text-center mx-auto mb-12 sm:mb-20 px-4">
        <p className="text-base sm:text-[23px] font-light leading-relaxed sm:leading-none tracking-normal text-[#878787]">
          Access our insights and analytics in multiple languages
          <br className="hidden sm:block" />
          {" "}for global decision-making.
        </p>
      </div>

      {/* Cards grid */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 gap-6 px-4 sm:grid-cols-2 md:grid-cols-3 sm:gap-8">
        {CARDS_DATA.map((card, index) => (
          <InsightCard key={index} data={card} />
        ))}
      </div>
    </section>
  );
}

export default Insights;
