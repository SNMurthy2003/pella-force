"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/* ============================================================================
   Types
   ============================================================================ */

interface BrandCardData {
  logo: string;
  alt: string;
  line1: string;
  line2: string;
  brightness?: string;
}

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

/* ============================================================================
   Constants
   ============================================================================ */

const BRAND_CARDS: BrandCardData[] = [
  {
    logo: "/logos/Layer_1.png",
    alt: "Pella Force",
    line1: "Turn raw data into actionable insights",
    line2: "for smarter decisions.",
  },
  {
    logo: "/logos/Layer_2.png",
    alt: "Pella Global",
    line1: "Amplify your brand with strategic",
    line2: "campaigns and global reach.",
    brightness: "brightness-[3]",
  },
  {
    logo: "/logos/Layer_3.png",
    alt: "Pelladynamics",
    line1: "Strengthen reputation and influence",
    line2: "with precision PR strategies.",
  },
];

/* ============================================================================
   Sub-Components
   ============================================================================ */

function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "w-full max-w-[340px] rounded-2xl border border-white/10 bg-[#12121a]/90",
        "px-6 py-5 sm:px-8 sm:py-7",
        "flex items-center justify-center",
        "transition-all duration-300 hover:bg-white/5",
        className
      )}
    >
      {children}
    </div>
  );
}

function BrandCard({ data, index }: { data: BrandCardData; index: number }) {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
      <div className="text-center text-sm leading-relaxed text-gray-500 sm:text-right sm:text-base">
        <p>{data.line1}</p>
        <p>{data.line2}</p>
      </div>
      <GlassCard>
        <Image
          src={data.logo}
          alt={data.alt}
          width={400}
          height={80}
          className={cn("h-8 w-full max-w-[300px] object-contain sm:h-10 sm:max-w-[384px]", data.brightness || "brightness-150")}
          priority={index === 0}
        />
      </GlassCard>
    </div>
  );
}

/* ============================================================================
   Main Component
   ============================================================================ */

export function DigitalPresence() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
      {/* Radial glow effect */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.05), transparent 40%)",
        }}
      />

      <div className="relative z-10 flex w-full flex-col gap-12 sm:gap-20">
        {/* Top Content - Headlines */}
        <div className="w-full max-w-[1284px] px-4 sm:pl-10 lg:pl-20">
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontWeight: 200,
              lineHeight: 1.15,
              letterSpacing: "0.06em",
            }}
          >
            <span className="mb-2 block text-[22px] text-gray-500 sm:text-[32px] md:mb-3 md:text-[40px] lg:mb-4 lg:text-[52px] xl:text-[64px]">
              THREE
              <span className="mx-3 inline-block sm:mx-6 lg:mx-12 xl:mx-16">SPECIALIZED</span>
              UNITS,
              <span className="ml-3 sm:ml-6 lg:ml-12 xl:ml-16">ONE</span>
            </span>
            <span className="mb-2 block text-[22px] sm:text-[32px] md:mb-3 md:text-[40px] lg:mb-4 lg:text-[52px] xl:text-[64px]">
              <span className="text-gray-500">SEAMLESS APPROACH </span>
              <span className="text-white">TO ELEVATE YOUR</span>
            </span>
            <span className="block text-[22px] font-normal text-white sm:text-[32px] md:text-[40px] lg:text-[52px] xl:text-[64px]">
              DIGITAL PRESENCE
            </span>
          </h2>
        </div>

        {/* Bottom Content - Brand Cards */}
        <div className="relative mx-auto w-full max-w-[900px] px-4">
          <div className="flex flex-col gap-10 sm:gap-16">
            {BRAND_CARDS.map((card, index) => (
              <BrandCard key={card.alt} data={card} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DigitalPresence;
