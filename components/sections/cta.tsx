"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function CTA() {
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null);

  return (
    <section className="relative w-full flex items-center justify-center py-16 px-4 sm:py-24 sm:px-6 overflow-hidden min-h-[60vh] sm:min-h-[80vh]">
      {/* Ambient glow effects */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "400px",
          background:
            "radial-gradient(ellipse at center, rgba(40, 40, 70, 0.3) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Main Heading */}
        <h2
          style={{
            fontFamily: "'Satoshi', sans-serif",
            fontWeight: 600,
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
          }}
        >
          <span
            className="block"
            style={{
              fontSize: "clamp(36px, 8vw, 72px)",
              color: "#F1F1EF",
            }}
          >
            Activate the Power
          </span>
          <span
            className="block"
            style={{
              fontSize: "clamp(36px, 8vw, 72px)",
              background: "linear-gradient(180deg, #C0C0C0 0%, #1a1a1a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Behind Your Brand
          </span>
        </h2>

        {/* Subtext */}
        <p
          className="mx-auto px-4"
          style={{
            fontFamily: "'Satoshi', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(16px, 2.5vw, 20px)",
            lineHeight: "160%",
            color: "#6b6b7b",
            maxWidth: "500px",
            marginTop: "24px",
            marginBottom: "40px",
          }}
        >
          Your data tells a story. Let&apos;s decode it, optimize it, and turn it
          into measurable growth.
        </p>

        {/* Button Group - Pill container */}
        <div
          className="inline-flex flex-col items-stretch sm:flex-row sm:items-center"
          style={{
            borderRadius: "50px",
            border: "1px solid #252530",
            background: "rgba(16, 16, 24, 0.9)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            boxShadow: "0px 4px 24px rgba(0, 0, 0, 0.4)",
          }}
        >
          {/* Get Your Force Report Button */}
          <button
            onMouseEnter={() => setHoveredBtn("force")}
            onMouseLeave={() => setHoveredBtn(null)}
            className="flex items-center justify-center gap-3 transition-all duration-200"
            style={{
              borderRadius: "50px",
              padding: "14px 20px",
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 500,
              fontSize: "clamp(13px, 1.5vw, 16px)",
              color: hoveredBtn === "force" ? "#FFFFFF" : "#e0e0e5",
              background: hoveredBtn === "force" ? "#1a1a28" : "transparent",
            }}
          >
            <Check
              className="text-gold shrink-0"
              style={{ width: "20px", height: "20px" }}
              strokeWidth={2.5}
            />
            <span
              className="whitespace-nowrap"
              style={{
                background: "linear-gradient(90deg, #C0C0C0 0%, #808080 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Get Your Force Report
            </span>
          </button>

          {/* Divider */}
          <div
            className="hidden sm:block"
            style={{
              width: "1px",
              height: "28px",
              background: "#2a2a38",
            }}
          />
          <div
            className="block sm:hidden mx-6"
            style={{
              height: "1px",
              background: "#2a2a38",
            }}
          />

          {/* Contact us now Button */}
          <button
            onMouseEnter={() => setHoveredBtn("contact")}
            onMouseLeave={() => setHoveredBtn(null)}
            className="flex items-center justify-center gap-3 transition-all duration-200"
            style={{
              borderRadius: "50px",
              padding: "14px 20px",
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 500,
              fontSize: "clamp(13px, 1.5vw, 16px)",
              color: hoveredBtn === "contact" ? "#FFFFFF" : "#e0e0e5",
              background: hoveredBtn === "contact" ? "#1a1a28" : "transparent",
            }}
          >
            <PhoneMailIcon />
            <span
              className="whitespace-nowrap"
              style={{
                background: "linear-gradient(90deg, #C0C0C0 0%, #808080 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Contact us now
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

function PhoneMailIcon() {
  return (
    <svg
      className="text-gold shrink-0"
      style={{ width: "22px", height: "22px" }}
      viewBox="0 0 24 24"
      fill="none"
    >
      {/* Phone receiver - bottom left */}
      <path
        d="M5.5 10.5c1.2 2.4 3.1 4.3 5.5 5.5l1.5-1.5c.2-.2.5-.3.8-.2.9.3 1.9.5 2.9.5.4 0 .8.4.8.8v2.9c0 .4-.4.8-.8.8C9.3 19.3 4.7 14.7 4.7 8c0-.4.4-.8.8-.8h2.9c.4 0 .8.4.8.8 0 1 .2 2 .5 2.9.1.3 0 .6-.2.8l-1.5 1.5z"
        fill="currentColor"
      />
      {/* Mail envelope - top right */}
      <rect x="11" y="2" width="11" height="8" rx="1.5" fill="currentColor" />
      <path
        d="M11.8 3l4.7 3.2L21.2 3"
        stroke="#1a1a28"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default CTA;
