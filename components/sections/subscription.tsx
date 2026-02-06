"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

export function Subscription() {
  const [isYearly, setIsYearly] = useState(true);

  const price = isYearly ? "786" : "79";
  const period = isYearly ? "yearly" : "monthly";

  return (
    <section className="relative px-4 py-16 sm:px-6 lg:px-8 overflow-hidden">
      {/* Yellow glow effect behind text */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "900px",
          height: "250px",
          top: "75%",
          left: "25%",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(ellipse at center, rgba(212, 175, 55, 0.25) 0%, rgba(212, 175, 55, 0.15) 30%, rgba(212, 175, 55, 0.05) 60%, transparent 80%)",
          filter: "blur(80px)",
          zIndex: 0,
        }}
      />

      {/* Background text "CHOOSE YOUR PLAN" - behind price and buttons */}
      <div
        className="absolute pointer-events-none select-none text-center hidden md:block"
        style={{
          width: "100%",
          top: "80%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "'Satoshi', sans-serif",
          fontWeight: 300,
          fontSize: "clamp(60px, 10vw, 130px)",
          lineHeight: "100%",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          background: "linear-gradient(90deg, rgba(212, 175, 55, 0.04) 0%, rgba(212, 175, 55, 0.025) 40%, rgba(255, 255, 255, 0.015) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          whiteSpace: "nowrap",
          zIndex: 1,
        }}
      >
        CHOOSE YOUR PLAN
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Title - DIGIGUARD SUBSCRIPTION */}
        <h2
          className="mx-auto text-center"
          style={{
            fontFamily: "'Satoshi', sans-serif",
            fontWeight: 500,
            fontSize: "clamp(22px, 4vw, 30px)",
            lineHeight: "100%",
            letterSpacing: "0%",
            textTransform: "uppercase",
            color: "#D7A712",
          }}
        >
          DIGIGUARD SUBSCRIPTION
        </h2>

        {/* Description */}
        <div
          className="mx-auto text-center px-4"
          style={{
            maxWidth: "700px",
            marginTop: "16px",
            fontFamily: "'Satoshi', sans-serif",
            fontWeight: 300,
            fontSize: "clamp(14px, 2vw, 18px)",
            lineHeight: "150%",
            letterSpacing: "0%",
            color: "#878787",
          }}
        >
          <p>Stay connected to every move in your brand&apos;s digital field.</p>
          <p>Monitor, measure, and maintain your online presence all in one secure system.</p>
        </div>

        {/* Monthly/Yearly Toggle */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span
            className={cn(
              "transition-colors",
              !isYearly ? "text-white" : "text-white/40"
            )}
            style={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 400,
              fontSize: "16px",
            }}
          >
            Monthly
          </span>

          {/* Toggle Switch */}
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="relative"
            style={{
              width: "65px",
              height: "32px",
              borderRadius: "22.75px",
              padding: "2.28px 4.55px",
              background: isYearly
                ? "linear-gradient(90deg, #F0BA12 0%, #8A6B0A 100%)"
                : "rgba(255, 255, 255, 0.1)",
              boxShadow: "-1.82px 1.82px 3.64px 0px #00000040 inset",
            }}
          >
            <div
              className="absolute rounded-full bg-white transition-all duration-300"
              style={{
                width: "24px",
                height: "24px",
                top: "4px",
                left: isYearly ? "calc(100% - 28px)" : "4px",
              }}
            />
          </button>

          <span
            className={cn(
              "transition-colors",
              isYearly ? "text-white" : "text-white/40"
            )}
            style={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 400,
              fontSize: "16px",
            }}
          >
            Yearly
          </span>
        </div>

        {/* Price */}
        <div className="mt-16 sm:mt-24 flex items-baseline justify-center">
          <span
            style={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 500,
              fontSize: "24px",
              lineHeight: "100%",
              color: "#FFFFFF",
            }}
          >
            ${price}
            <span
              style={{
                fontWeight: 300,
                color: "rgba(255, 255, 255, 0.4)",
              }}
            >
              /{period}
            </span>
          </span>
        </div>

        {/* Buttons */}
        <div className="mt-3 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            className="flex w-full max-w-[160px] items-center justify-center gap-2 border border-white/20 transition-all duration-300 hover:bg-white/5"
            style={{
              height: "36px",
              borderRadius: "6px",
              background: "rgba(0, 0, 0, 0.4)",
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 500,
              fontSize: "13px",
              color: "#FFFFFF",
            }}
          >
            <CreditCard className="h-3.5 w-3.5" />
            Join with Card
          </button>

          <button
            className="flex w-full max-w-[160px] items-center justify-center gap-2 transition-all duration-300 hover:opacity-90"
            style={{
              height: "36px",
              borderRadius: "6px",
              background: "linear-gradient(90deg, #F0BA12 0%, #D4AF37 100%)",
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 600,
              fontSize: "13px",
              color: "#000000",
            }}
          >
            <AppleIcon />
            Join with  Pay
          </button>
        </div>
      </div>
    </section>
  );
}

function AppleIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

export default Subscription;
