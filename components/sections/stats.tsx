"use client";

const stats = [
  { value: "+647%", label: "Organic Traffic Growth" },
  { value: "+180%", label: "Sales Recovery" },
  { value: "+35%", label: "Lower Lead Cost" },
  { value: "+290%", label: "Brand Trust Score" },
];

export function Stats() {
  return (
    <section className="relative px-4 pt-0 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard key={index} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div
      className="relative w-full"
      style={{
        height: "101px",
        borderRadius: "13.7px",
        padding: "1.96px",
        background: "linear-gradient(108.74deg, rgba(105, 120, 255, 0.0705) 0%, rgba(255, 255, 255, 0.135) 36.46%, rgba(255, 255, 255, 0.075) 73.96%, rgba(13, 220, 170, 0.0615) 100%)",
        boxShadow: "0px 3.91px 5.87px -3.91px #0000001A, 0px 9.78px 14.68px -2.94px #0000001A",
      }}
    >
      {/* Inner content */}
      <div
        className="relative w-full h-full overflow-hidden"
        style={{
          borderRadius: "12px",
          background: "linear-gradient(135deg, #0d0d0d 0%, #080808 100%)",
        }}
      >
        {/* Green/teal glow effect on right side */}
        <div
          className="absolute"
          style={{
            top: 0,
            right: 0,
            width: "40%",
            height: "100%",
            background: "radial-gradient(ellipse at 100% 50%, rgba(13, 180, 150, 0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div className="relative z-10 flex flex-col justify-center h-full px-4 sm:px-7">
          <span
            style={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(22px, 3vw, 28px)",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#FFFFFF",
            }}
          >
            {value}
          </span>
          <span
            style={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(12px, 1.5vw, 16px)",
              lineHeight: "100%",
              marginTop: "8px",
              color: "rgba(255, 255, 255, 0.45)",
            }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Stats;
