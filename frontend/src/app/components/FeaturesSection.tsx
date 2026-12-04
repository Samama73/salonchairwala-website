"use client";

import { Leaf, Brush, RefreshCw, Lightbulb } from "lucide-react";

const CHRISTMAS = true;

function HeadHat() {
  return (
    <svg aria-hidden="true" viewBox="0 0 72 60" className="pointer-events-none absolute -left-3 -top-5 h-9 w-11 -rotate-12 drop-shadow md:-left-3 md:-top-8 md:h-16 md:w-20">
      <path d="M14 38C18 14 40 6 58 18C64 22 66 30 64 36C57 26 45 22 36 38H14Z" fill="#b91c1c" />
      <path d="M24 38C28 20 44 13 58 18C47 18 37 24 33 38H24Z" fill="#82181A" opacity="0.55" />
      <circle cx="63" cy="36" r="6.5" fill="#fff" stroke="#e5dccb" strokeWidth="1.2" />
      <path d="M8 38C14 34 22 35 28 37C34 35 40 35 45 38C45 43 40 46 34 45C27 46 20 45 14 45C9 45 7 42 8 38Z" fill="#fff" stroke="#e5dccb" strokeWidth="1.2" />
    </svg>
  );
}

function Bow({ className = "", green = false }: { className?: string; green?: boolean }) {
  const [a, b, c] = green ? ["#166534", "#14532D", "#0f3d22"] : ["#b91c1c", "#9B1C1C", "#7f1d1d"];
  return (
    <svg aria-hidden="true" viewBox="0 0 64 40" className={className}>
      <path d="M32 22C20 4 4 4 4 14s16 12 28 8z" fill={a} />
      <path d="M32 22C44 4 60 4 60 14S44 26 32 22z" fill={b} />
      <path d="M32 22L22 38l6-1 4-8zM32 22l10 16-6-1-4-8z" fill={c} />
      <circle cx="32" cy="21" r="5" fill="#D4AF37" stroke={c} strokeWidth="1" />
    </svg>
  );
}

function SnowCap() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 48"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -left-1.5 -top-3 z-10 h-8 w-[calc(100%+0.75rem)] drop-shadow-[0_2px_3px_rgba(130,24,26,0.15)] md:-top-4 md:h-11"
    >
      <path
        d="M0 44C0 22 18 10 48 14C68 2 100 6 120 14C140 4 170 4 190 14C210 6 240 2 258 14C284 10 300 24 300 44C293 38 289 47 282 40C276 48 268 38 260 44C246 30 228 42 210 32C190 44 170 32 150 42C130 32 110 44 90 32C70 42 50 30 38 44C31 37 24 47 17 40C11 46 5 38 0 44Z"
        fill="#FFFFFF"
        stroke="#efe6dc"
        strokeWidth="1"
      />
    </svg>
  );
}

function CardTrees() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-10 overflow-hidden rounded-b-2xl md:h-14 md:rounded-b-3xl">
      <svg viewBox="0 0 200 40" preserveAspectRatio="xMidYMax meet" className="h-full w-full">
        <g fill="#14532D" opacity="0.1">
          {[[20, 22], [50, 30], [85, 20], [120, 28], [150, 22], [180, 30]].map(([x, h], i) => (
            <path key={i} d={`M${x} ${40 - h * 1.2}L${x + 10} 40H${x - 10}Z`} />
          ))}
        </g>
      </svg>
    </div>
  );
}

export default function FeaturesSection() {
  // Text aur content 100% original rakha gaya hai
  const features = [
    {
      icon: <Leaf size={28} />,
      title: "Crafted for Comfort and Style",
      desc: "Every piece is thoughtfully designed to deliver exceptional comfort, premium aesthetics, and long-lasting durability for modern salon environments.",
    },
    {
      icon: <Brush size={28} />,
      title: "Luxury Designs for Modern Salons",
      desc: "Our furniture combines elegant styling with practical functionality, helping salons create a premium experience for every client.",
    },
    {
      icon: <RefreshCw size={28} />,
      title: "Trusted by Salon Professionals",
      desc: "Built on quality craftsmanship and customer satisfaction, our products are trusted by beauty professionals seeking reliability and performance.",
    },
    {
      icon: <Lightbulb size={28} />,
      title: "Solutions Tailored for Your Business",
      desc: "From salon chairs to complete salon setups, we provide solutions designed to enhance efficiency, comfort, and visual appeal.",
    },
  ];

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-b ${
        CHRISTMAS
          ? "pt-20 pb-36 md:pt-28 md:pb-64 from-[#FDFAF6] via-[#FFF6E5] to-[#FDFAF6]"
          : "py-16 md:py-24 from-white to-amber-50/40"
      }`}
    >

      {CHRISTMAS && (
        <>
        {/* ❄ Section divider (top) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[4]">
          {/* Hanging snow edge */}
          <div
            className="h-5 drop-shadow-[0_2px_3px_rgba(150,170,190,0.3)]"
            style={{
              background:
                "linear-gradient(#FFFFFF,#FFFFFF) 0 0 / 100% 2px no-repeat," +
                "radial-gradient(circle at 50% 0, #FFFFFF 0 10px, transparent 11px) 0 0 / 20px 100% repeat-x",
            }}
          />
          {/* Medallion */}
          <div className="absolute left-1/2 top-3 flex -translate-x-1/2 items-center gap-3 md:top-4">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37] md:w-40" />
            <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-white shadow-md md:h-12 md:w-12">
              <svg viewBox="0 0 24 24" className="h-5 w-5 md:h-7 md:w-7" fill="none" stroke="#9B1C1C" strokeWidth="1.6" strokeLinecap="round">
                <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
                <path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2" />
              </svg>
            </span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37] md:w-40" />
          </div>
        </div>


        {/* 🖼 Full Christmas background (neeche se anchored, upar ke garlands cut) */}
         <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden md:inset-x-0 md:bottom-0 md:top-auto md:aspect-[1960/642] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_14%)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%)]"
        >
          <img
            src="/christmas/features/features-bg.png"
            alt=""
            loading="lazy"
            className="absolute bottom-0 left-0 h-full w-full select-none object-cover object-bottom md:h-auto md:max-w-none"
          />
        </div>


          {/* Snow bokeh + soft glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 12% 18%, rgba(255,255,255,0.95) 0 3px, transparent 4px)," +
                "radial-gradient(circle at 30% 8%, rgba(255,255,255,0.85) 0 2px, transparent 3px)," +
                "radial-gradient(circle at 70% 14%, rgba(255,255,255,0.95) 0 3px, transparent 4px)," +
                "radial-gradient(circle at 90% 28%, rgba(255,255,255,0.85) 0 2px, transparent 3px)," +
                "radial-gradient(circle at 22% 52%, rgba(255,255,255,0.8) 0 2px, transparent 3px)," +
                "radial-gradient(circle at 80% 60%, rgba(255,255,255,0.9) 0 3px, transparent 4px)," +
                "radial-gradient(45% 30% at 10% 25%, rgba(155,28,28,0.06), transparent 70%)," +
                "radial-gradient(45% 30% at 90% 70%, rgba(20,83,45,0.06), transparent 70%)",
            }}
          />

        </>
      )}

      <div className={`relative z-10 max-w-7xl mx-auto px-4 md:px-6 ${CHRISTMAS ? "xl:px-24" : ""}`}>

        {/* Heading */}
        <div className="relative text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-red-900 font-elegant">
            <span className="relative inline-block">
              {CHRISTMAS && <HeadHat />}
              Why Choose Us?
            </span>
          </h2>
          {CHRISTMAS && (
            <>
              <div aria-hidden="true" className="mx-auto mt-2 flex items-center justify-center gap-2">
                <span className="h-px w-24 bg-gradient-to-r from-transparent to-[#D4AF37] md:w-48" />
                <Bow className="h-4 w-6 md:h-5 md:w-8" />
                <span className="h-px w-24 bg-gradient-to-l from-transparent to-[#D4AF37] md:w-48" />
              </div>
              <img src="/christmas/features/sleigh.png" alt="" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 ml-[450px] hidden w-36 select-none lg:block xl:w-52" />
            </>
          )}

          <p className="mt-3 md:mt-4 max-w-2xl mx-auto text-sm md:text-lg">
            <span className={`font-medium ${CHRISTMAS ? "text-[#14532D]" : "text-[#82181A]"}`}>Premium salon furniture crafted to elevate comfort, style and client experience.
            </span>
          </p>
        </div>

        {/* Features Grid - Grid cols 2 for mobile, 4 for laptop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-2xl md:rounded-3xl p-4 md:p-8 text-center shadow-sm hover:shadow-2xl hover:-translate-y-1 md:hover:-translate-y-3 transition-all duration-500 animate-fade-up float-${index + 1} ${
                CHRISTMAS
                  ? `${index % 2 === 0 ? "border-b-[#9B1C1C]" : "border-b-[#14532D]"} border-b-[3px] bg-gradient-to-b from-white to-[#FFF6E5] pt-8 pb-12 md:pt-12 md:pb-16`
                  : "border-t-4 border-t-[#82181A]"
              }`}
              style={{
                animationDelay: `${index * 150}ms`,
                animationFillMode: "both",
              }}
            >

              {CHRISTMAS && (
                <>
                  <SnowCap />
                  <Bow green={index % 2 === 1} className="pointer-events-none absolute left-1/2 -top-5 z-20 h-8 w-12 -translate-x-1/2 drop-shadow md:-top-7 md:h-11 md:w-16" />
                  <CardTrees />
                </>
              )}
              
              {/* Icon Container */}
              <div className={`w-12 h-12 md:w-16 md:h-16 mx-auto flex items-center justify-center rounded-full mb-3 md:mb-6 pulse-icon group-hover:scale-110 transition-all duration-500 shadow-md ${
                CHRISTMAS
                  ? `${index % 2 === 0 ? "from-[#9B1C1C] to-[#7f1d1d]" : "from-[#14532D] to-[#0f3d22]"} bg-gradient-to-br text-[#F5D98A] ring-2 ring-[#D4AF37]/80 ring-offset-2 ring-offset-[#FDFAF6]`
                  : "text-white bg-[#82181A]"
              }`}>
                {/* Original icon rendering */}
                <div className="scale-75 md:scale-100 flex items-center justify-center">
                   {item.icon}
                </div>
              </div>

              {/* Title - Mobile me chhota, Laptop me original (text-xl) */}
              <h3 className="text-[13px] md:text-xl font-semibold text-gray-900 mb-2 md:mb-4 leading-snug md:leading-normal">
                {item.title}
              </h3>

              {CHRISTMAS && <div aria-hidden="true" className="mx-auto mb-2 h-0.5 w-8 rounded-full bg-[#D4AF37] md:mb-4 md:w-12" />}

              {/* Description - Mobile me chhota, Laptop me original */}
              <p className="text-[11px] md:text-base text-gray-600 leading-relaxed line-clamp-4 md:line-clamp-none">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

        {/* Bottom Section */}
        <div className="text-center mt-12 md:mt-20">
          <p className={`text-lg md:text-2xl font-semibold ${CHRISTMAS ? "text-[#14532D]" : "text-gray-900"}`}>
            Your Success, Our Priority.
          </p>

          <p className="text-xs md:text-base text-gray-600 mt-2 md:mt-3">
            Delivering quality, comfort and trust to salons across India — from Mumbai and Pune to Bangalore and Hyderabad.
          </p>
        </div>

      </div>

      {/* Styles remains 100% untouched */}
      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        @keyframes pulseIcon {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
          100% {
            transform: scale(1);
          }
        }

        .animate-fade-up {
          animation: fadeUp 0.8s ease-out;
        }

        .float-1 {
          animation: float 4s ease-in-out infinite;
        }

        .float-2 {
          animation: float 5s ease-in-out infinite;
        }

        .float-3 {
          animation: float 4.5s ease-in-out infinite;
        }

        .float-4 {
          animation: float 5.5s ease-in-out infinite;
        }

        .pulse-icon {
          animation: pulseIcon 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}