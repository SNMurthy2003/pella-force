"use client";

import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen px-4 pb-8 pt-12 sm:px-6 lg:px-8">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-green-900/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-green-900/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Headline - PREDICT. PROTECT. PERFORM. */}
        <h1
          className="mx-auto text-center text-white"
          style={{
            width: "661px",
            height: "62px",
            fontFamily: "'Satoshi', sans-serif",
            fontWeight: 500,
            fontSize: "45.68px",
            lineHeight: "100%",
            letterSpacing: "0%",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          PREDICT. PROTECT. PERFORM.
        </h1>

        {/* Subtext */}
        <p
          className="mx-auto mt-1 text-center text-white"
          style={{
            width: "818px",
            height: "31px",
            fontFamily: "'Satoshi', sans-serif",
            fontWeight: 500,
            fontSize: "23px",
            lineHeight: "100%",
            letterSpacing: "0%",
          }}
        >
          Pella Force measures, analyzes, and enhances the digital power field of brands.
        </p>

        {/* Dashboard Preview Grid with Badge */}
        <div
          className="relative mx-auto mt-8"
          style={{
            width: "913px",
            height: "513.5625px",
          }}
        >
          {/* Gray Grid Area */}
          <div
            className="w-full h-full rounded-xl overflow-hidden"
            style={{
              background: "#D9D9D9",
              borderRadius: "20px",
            }}
          />

          {/* Hero Image - Right Edge */}
          <div
            className="absolute"
            style={{
              top: "-55px",
              right: "-80px",
              width: "180px",
              height: "180px",
              transform: "rotate(-15deg)",
              zIndex: 20,
            }}
          >
            <Image
              src="/hero.png"
              alt="Badge"
              width={360}
              height={360}
              quality={100}
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
