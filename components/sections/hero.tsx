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
          className="mx-auto max-w-[661px] text-center text-white px-4"
          style={{
            fontFamily: "'Satoshi', sans-serif",
            fontWeight: 500,
            fontSize: "clamp(24px, 5vw, 45.68px)",
            lineHeight: "110%",
            letterSpacing: "0%",
            textTransform: "uppercase",
          }}
        >
          PREDICT. PROTECT. PERFORM.
        </h1>

        {/* Subtext */}
        <p
          className="mx-auto mt-2 max-w-[818px] text-center text-white px-4 sm:mt-1"
          style={{
            fontFamily: "'Satoshi', sans-serif",
            fontWeight: 500,
            fontSize: "clamp(14px, 2.5vw, 23px)",
            lineHeight: "140%",
            letterSpacing: "0%",
          }}
        >
          Pella Force measures, analyzes, and enhances the digital power field of brands.
        </p>

        {/* Dashboard Preview Grid with Badge */}
        <div
          className="relative mx-auto mt-8 w-full max-w-[913px]"
          style={{ aspectRatio: "913 / 513.5625" }}
        >
          {/* Gray Grid Area */}
          <div
            className="w-full h-full overflow-hidden"
            style={{
              background: "#D9D9D9",
              borderRadius: "clamp(10px, 2vw, 20px)",
            }}
          />

          {/* Hero Image - Right Edge */}
          <div
            className="absolute hidden sm:block"
            style={{
              top: "-30px",
              right: "-20px",
              width: "clamp(100px, 18vw, 180px)",
              height: "clamp(100px, 18vw, 180px)",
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
