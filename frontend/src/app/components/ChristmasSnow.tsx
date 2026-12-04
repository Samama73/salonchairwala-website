"use client";

const CHRISTMAS = true;

export default function ChristmasSnow() {
  if (!CHRISTMAS) return null;
  return (
    <>
      <style>{`
        @keyframes sc-gfall {
          0%   { transform: translate3d(0,-8vh,0) rotate(0deg); }
          50%  { transform: translate3d(18px,55vh,0) rotate(140deg); }
          100% { transform: translate3d(-8px,112vh,0) rotate(280deg); }
        }
        .sc-gflake { animation: sc-gfall linear infinite; }
        @media (prefers-reduced-motion: reduce) { .sc-gflake { animation: none; } }
      `}</style>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className={`sc-gflake absolute top-0 ${i % 2 ? "hidden sm:block" : ""}`}
            style={{
              left: `${(i * 37 + 9) % 100}%`,
              fontSize: `${9 + (i % 4) * 3}px`,
              color:  "#bcd8f0",
              opacity: 0.6 + (i % 3) * 0.12,
              textShadow: "0 0 2px rgba(40,90,150,0.55)",
              animationDuration: `${12 + ((i * 7) % 8)}s`,
              animationDelay: `-${(i * 11) % 16}s`,
            }}
          >
            ❄
          </span>
        ))}
      </div>
    </>
  );
}