"use client";

import { Shield, FileText, Zap, Check } from "lucide-react";

const features = [
  {
    icon: (
      <div className="relative" style={{ width: "41.57px", height: "49.13px" }}>
        <Shield className="text-gold" style={{ width: "41.57px", height: "49.13px" }} strokeWidth={1.5} />
        <div
          className="absolute flex items-center justify-center rounded-full bg-gold"
          style={{
            width: "14.77px",
            height: "14.77px",
            bottom: "-2px",
            right: "-2px",
          }}
        >
          <Check className="text-black" style={{ width: "9px", height: "9px" }} strokeWidth={3} />
        </div>
      </div>
    ),
    text: "Real-time supervision across all digital platforms",
  },
  {
    icon: (
      <div style={{ width: "41.57px", height: "49.13px" }}>
        <FileText className="text-gold" style={{ width: "41.57px", height: "49.13px" }} strokeWidth={1.5} />
      </div>
    ),
    text: "Executive-level summary with insights & recommendations",
  },
  {
    icon: (
      <div style={{ width: "41.57px", height: "49.13px" }}>
        <Zap className="text-gold" style={{ width: "41.57px", height: "49.13px" }} strokeWidth={1.5} fill="rgba(212, 175, 55, 0.3)" />
      </div>
    ),
    text: "Get notified before risks turn into problems",
  },
];

export function Features() {
  return (
    <section className="relative px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-8 lg:gap-16">
        {features.map((feature, index) => (
          <div
            key={index}
            className="relative w-[206px] h-[168px] shrink-0"
            style={{
              borderRadius: "49.15px",
              background: "linear-gradient(108.74deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.07) 100%)",
              backdropFilter: "blur(98.31px)",
              WebkitBackdropFilter: "blur(98.31px)",
              boxShadow: "0px 0px 49.15px -24.58px #00000080",
            }}
          >
            {/* Gradient border overlay */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                borderRadius: "49.15px",
                padding: "0.98px",
                background: "linear-gradient(108.74deg, rgba(105, 120, 255, 0.329) 0%, rgba(255, 255, 255, 0.63) 36.46%, rgba(255, 255, 255, 0.35) 73.96%, rgba(13, 220, 170, 0.287) 100%)",
                WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />

            {/* Icon - centered horizontally */}
            <div
              className="absolute flex items-center justify-center"
              style={{
                top: "22.68px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "41.57px",
                height: "49.13px",
              }}
            >
              {feature.icon}
            </div>

            {/* Text - centered horizontally with better line spacing */}
            <p
              className="absolute text-center"
              style={{
                width: "160px",
                top: "85px",
                left: "50%",
                transform: "translateX(-50%)",
                fontFamily: "'Satoshi', sans-serif",
                fontWeight: 300,
                fontSize: "14px",
                lineHeight: "140%",
                letterSpacing: "0%",
                color: "rgba(255, 255, 255, 0.5)",
              }}
            >
              {feature.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
