"use client";

import * as React from "react";
import Image from "next/image";

/* ============================================================================
   Constants
   ============================================================================ */

interface PackageCard {
  title: string;
  description: string;
  isFeatured?: boolean;
}

const PACKAGE_CARDS: PackageCard[] = [
  {
    title: "Package Name",
    description: "A full intelligence audit uniting Pella Force, Global & Dynamics.",
  },
  {
    title: "Package Name",
    description: "A full intelligence audit uniting Pella Force, Global & Dynamics.",
  },
  {
    title: "Digital Force Integration",
    description: "A full intelligence audit uniting Pella Force, Global & Dynamics.",
    isFeatured: true,
  },
  {
    title: "Package Name",
    description: "A full intelligence audit uniting Pella Force, Global & Dynamics.",
  },
  {
    title: "Package Name",
    description: "A full intelligence audit uniting Pella Force, Global & Dynamics.",
  },
];

/* ============================================================================
   Sub-Components
   ============================================================================ */

function ActionableBadge() {
  return (
    <div
      className="inline-flex items-center gap-3"
      style={{
        padding: "10px 20px",
        borderRadius: "50px",
        background: "linear-gradient(108.74deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        backdropFilter: "blur(20px)",
      }}
    >
      <span
        style={{
          fontSize: "13px",
          fontWeight: 400,
          color: "#808080",
          letterSpacing: "0.02em",
        }}
      >
        Actionable Insights
      </span>
      <Image
        src="/react.png"
        alt="React"
        width={18}
        height={18}
        className="object-contain"
      />
      <span
        style={{
          fontSize: "13px",
          fontWeight: 400,
          color: "#e0e0e0",
          letterSpacing: "0.02em",
        }}
      >
        at a Glance
      </span>
    </div>
  );
}

function FeaturedCardBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Dark base */}
      <div className="absolute inset-0 bg-[#0a0e18]" />

      {/* Outer blue ambient glow */}
      <div
        className="absolute"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "400px",
          height: "400px",
          background: "radial-gradient(ellipse at center, rgba(30, 64, 120, 0.3) 0%, rgba(15, 30, 60, 0.2) 40%, transparent 70%)",
        }}
      />

      {/* Light rays - multiple layers for depth */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: "50%",
            left: "50%",
            width: "2px",
            height: "180px",
            background: `linear-gradient(180deg, rgba(100, 180, 255, ${0.4 - i * 0.02}) 0%, rgba(60, 130, 220, ${0.2 - i * 0.01}) 40%, transparent 100%)`,
            transform: `translate(-50%, -100%) rotate(${i * 30}deg)`,
            transformOrigin: "bottom center",
          }}
        />
      ))}

      {/* Inner bright core */}
      <div
        className="absolute"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "80px",
          height: "80px",
          background: "radial-gradient(ellipse at center, rgba(140, 200, 255, 0.6) 0%, rgba(80, 150, 230, 0.3) 30%, transparent 70%)",
        }}
      />

      {/* Bright center point */}
      <div
        className="absolute"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: "#a0d0ff",
          boxShadow: "0 0 15px 6px rgba(160, 208, 255, 0.7), 0 0 30px 12px rgba(100, 160, 230, 0.4), 0 0 60px 24px rgba(60, 120, 200, 0.2)",
        }}
      />

      {/* Particle dots */}
      {[...Array(20)].map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const distance = 40 + Math.random() * 80;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        return (
          <div
            key={`particle-${i}`}
            className="absolute"
            style={{
              top: `calc(50% + ${y}px)`,
              left: `calc(50% + ${x}px)`,
              width: "2px",
              height: "2px",
              borderRadius: "50%",
              background: `rgba(120, 180, 255, ${0.3 + Math.random() * 0.4})`,
              boxShadow: `0 0 4px 1px rgba(100, 160, 240, ${0.2 + Math.random() * 0.3})`,
            }}
          />
        );
      })}
    </div>
  );
}

function PackageCardComponent({ card }: { card: PackageCard }) {
  const isFeatured = card.isFeatured;

  return (
    <div
      className="relative flex flex-col shrink-0"
      style={{
        width: isFeatured ? "300px" : "220px",
        height: isFeatured ? "370px" : "310px",
        borderRadius: "12px",
        background: isFeatured
          ? "transparent"
          : "linear-gradient(180deg, rgba(30, 30, 35, 0.6) 0%, rgba(20, 20, 25, 0.8) 100%)",
        border: isFeatured
          ? "1px solid rgba(59, 130, 246, 0.3)"
          : "1px solid rgba(255, 255, 255, 0.06)",
        overflow: "hidden",
        boxShadow: isFeatured
          ? "0 0 30px rgba(59, 130, 246, 0.15)"
          : "none",
      }}
    >
      {/* Featured card background effect */}
      {isFeatured && <FeaturedCardBackground />}

      {/* Vertical title on left side */}
      <div
        className="absolute left-4 top-6 h-auto"
        style={{
          writingMode: "vertical-rl",
          textOrientation: "mixed",
          transform: "rotate(180deg)",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            fontWeight: 500,
            letterSpacing: "0.08em",
            color: isFeatured ? "#60a5fa" : "#707080",
            textTransform: "capitalize",
          }}
        >
          {card.title}
        </span>
      </div>

      {/* Bottom description */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        <p
          style={{
            fontSize: "11px",
            fontWeight: 400,
            lineHeight: "150%",
            color: "#707080",
          }}
        >
          {card.description}
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   Main Component
   ============================================================================ */

export function Reports() {
  return (
    <section className="relative w-full min-h-screen py-16 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#080a0e]" />

      <div className="relative z-10 max-w-[1600px] mx-auto">
        {/* Top Badge */}
        <div className="mb-10 px-4 sm:pl-16 lg:pl-32">
          <ActionableBadge />
        </div>

        {/* Heading */}
        <div className="mb-16 px-4 sm:pl-16 lg:pl-32">
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontWeight: 200,
              lineHeight: 1.15,
              letterSpacing: "0.06em",
            }}
          >
            <span
              className="block"
              style={{
                fontSize: "clamp(24px, 4.5vw, 48px)",
                color: "#5a5a65",
              }}
            >
              COMPREHENSIVE REPORTS
            </span>
            <span
              className="block"
              style={{
                fontSize: "clamp(24px, 4.5vw, 48px)",
                color: "#5a5a65",
              }}
            >
              TO UNDERSTAND AND OPTIMIZE
            </span>
            <span
              className="block"
              style={{
                fontSize: "clamp(24px, 4.5vw, 48px)",
                color: "#d0d0d5",
              }}
            >
              YOUR DIGITAL PRESENCE
            </span>
          </h2>
        </div>

        {/* Package Cards */}
        <div className="flex flex-wrap items-center justify-center gap-5 mb-16 px-4">
          {PACKAGE_CARDS.map((card, index) => (
            <PackageCardComponent key={index} card={card} />
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center">
          <p
            style={{
              fontSize: "18px",
              fontWeight: 400,
              color: "#5a5a65",
              letterSpacing: "0.02em",
            }}
          >
            Track key metrics and discover actionable opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Reports;
