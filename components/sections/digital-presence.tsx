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

/* Offsets for staggered diagonal effect - starts top right, moves left */
const CARD_OFFSETS = ["ml-auto mr-[-120px]", "ml-auto mr-[80px]", "ml-auto mr-[680px]"] as const;

/* ============================================================================
   Sub-Components
   ============================================================================ */

function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "w-[340px] rounded-2xl border border-white/10 bg-[#12121a]/90",
        "px-8 py-7",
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
  const offset = CARD_OFFSETS[index] ?? "ml-auto mr-0";

  return (
    <div className={cn("flex items-center gap-8", offset)}>
      <div className="text-right text-base leading-relaxed text-gray-500">
        <p className="whitespace-nowrap">{data.line1}</p>
        <p className="pl-24 whitespace-nowrap">{data.line2}</p>
      </div>
      <GlassCard>
        <Image
          src={data.logo}
          alt={data.alt}
          width={400}
          height={80}
          className={cn("h-10 w-96 object-contain", data.brightness || "brightness-150")}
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
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16">
      {/* Radial glow effect */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.05), transparent 40%)",
        }}
      />

      <div className="relative z-10 flex w-full flex-col gap-20">
        {/* Top Content - Headlines */}
        <div
          className="w-full max-w-[1284px]"
          style={{
            marginLeft: "80px",
            height: "276px",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontWeight: 200,
              lineHeight: 1.15,
              letterSpacing: "0.06em",
            }}
          >
            <span className="mb-2 block text-[28px] text-gray-500 sm:text-[36px] md:mb-3 md:text-[48px] lg:mb-4 lg:text-[56px] xl:text-[64px]">
              THREE
              <span className="mx-6 inline-block lg:mx-12 xl:mx-16">SPECIALIZED</span>
              UNITS,
              <span className="ml-6 lg:ml-12 xl:ml-16">ONE</span>
            </span>
            <span className="mb-2 block whitespace-nowrap text-[28px] sm:text-[36px] md:mb-3 md:text-[48px] lg:mb-4 lg:text-[56px] xl:text-[64px]">
              <span className="text-gray-500">SEAMLESS APPROACH </span>
              <span className="text-white">TO ELEVATE YOUR</span>
            </span>
            <span className="block text-[28px] font-normal text-white sm:text-[36px] md:text-[48px] lg:text-[56px] xl:text-[64px]">
              DIGITAL PRESENCE
            </span>
          </h2>
        </div>

        {/* Bottom Content - Brand Cards (centered, staggered right to left) */}
        <div className="relative mx-auto w-full max-w-[900px] px-4">
          <div className="flex flex-col gap-16">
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
