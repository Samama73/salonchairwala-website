"use client";

import Link from "next/link";
import { categoryList, slugifyCategory } from "@/lib/productData";

// 🎄 Christmas ON/OFF switch. Christmas ke baad bas false kar dena.
const CHRISTMAS = true;

// Purana (normal) design ke liye
const categories = [
  "Professional Salon Chairs",
  "Luxury Shampoo Chairs",
  "Manicure & Pedicure Essentials",
  "Facial Beds & Spa Beds",
  "Professional Body Therapy Systems",
  "Salon Furnishings & Essentials",
];

// 🎄 Category ke naam se icon chunta hai (public/christmas/categories/icon-*.png)
function iconFor(name: string) {
  const n = name.toLowerCase();
  if (n.includes("shampoo")) return "shampoo";
  if (n.includes("makeup") || n.includes("styling") || n.includes("manicure") || n.includes("pedicure")) return "makeup";
  if (n.includes("facial") || n.includes("spa") || n.includes("bed") || n.includes("therapy") || n.includes("body")) return "facial";
  if (n.includes("trolley") || n.includes("storage")) return "trolley";
  if (n.includes("mirror")) return "mirror";
  if (n.includes("hair care") || n.includes("haircare")) return "haircare";
  if (n.includes("furnish")) return "furnishings";
  return "chair";
}

const IMG = "/christmas/categories";

export default function Categories() {
  // ================= NORMAL (purana) DESIGN =================
  if (!CHRISTMAS) {
    const looped = [...categories, ...categories]; // seamless loop
    return (
      <section className="py-16 bg-[#FEFCF7] overflow-hidden">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-red-900 mt-2 font-elegant">
            Explore Our Collections
          </h2>
        </div>

        {/* Slider */}
        <div className="relative w-full overflow-hidden">
          <div className="flex gap-4 w-max animate-scroll">
            {looped.map((category, index) => (
              <div
                key={index}
                className="whitespace-nowrap px-5 py-3 bg-gray-100 rounded-full text-sm md:text-base font-medium shadow-sm hover:bg-[#82181A] hover:text-white transition"
              >
                {category}
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0%);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .animate-scroll {
            animation: scroll 16s linear infinite;
          }
        `}</style>
      </section>
    );
  }

  // ================= 🎄 CHRISTMAS DESIGN =================
  const list: readonly string[] = categoryList;
  // 4 copies => 2 copies ek half mein, wide screen pe bhi gap nahi aayega
  const looped = [...list, ...list, ...list, ...list];

  return (
    <section className="relative z-10 overflow-hidden pb-16 pt-20 md:-mt-8 md:pb-20 md:pt-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#FDFAF6] md:[-webkit-mask-image:linear-gradient(to_bottom,transparent,black_140px)] md:[mask-image:linear-gradient(to_bottom,transparent,black_140px)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 40% at 15% 40%, rgba(155,28,28,0.07), transparent 70%)," +
            "radial-gradient(50% 40% at 85% 40%, rgba(20,83,45,0.08), transparent 70%)",
        }}
      />

      <div className="relative z-10">
        {/* Heading */}
        <div className="mb-10 px-6 text-center">
          <h2 className="font-elegant text-3xl font-bold text-[#14532D] md:text-5xl">
            Explore Our{" "}
            <span className="relative inline-block text-red-800">
              Collections
              {/* 🎅 Santa hat */}
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="pointer-events-none absolute -right-3 -top-5 h-8 w-8 rotate-[12deg] drop-shadow md:-right-5 md:-top-8 md:h-14 md:w-14"
              >
                <path d="M4 24C6 10 16 2 27 6c-4 2-5 8-3 16z" fill="#dc2626" />
                <rect x="2" y="21" width="24" height="7" rx="3.5" fill="#ffffff" stroke="#e5e0d8" strokeWidth="0.5" />
                <circle cx="27" cy="6" r="3.5" fill="#ffffff" stroke="#e5e0d8" strokeWidth="0.5" />
              </svg>
            </span>
          </h2>

          {/* Bow divider */}
          <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#d4a65a] md:w-44" />
            <img src={`${IMG}/bow.png`} alt="" className="h-8 w-auto md:h-10" />
            <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#d4a65a] md:w-44" />
          </div>
        </div>

        {/* Slider */}
        <div className="relative w-full overflow-hidden py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#FDFAF6] to-transparent md:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FDFAF6] to-transparent md:w-28" />

          <div className="flex gap-4 w-max animate-scroll">
            {looped.map((category, index) => (
              <Link
                key={index}
                href={`/categories/${slugifyCategory(category)}`}
                className="flex items-center gap-3 whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-semibold text-gray-800 shadow-[0_8px_24px_rgba(120,40,40,0.10)] ring-1 ring-[#D4AF37]/50 transition-all duration-300 hover:-translate-y-1 hover:ring-[#D4AF37] hover:shadow-[0_14px_30px_rgba(139,18,24,0.22)] md:px-6 md:py-3.5 md:text-[15px]"
              >
                <img
                  src={`${IMG}/icon-${iconFor(category)}.png`}
                  alt=""
                  className="h-7 w-7 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"; // file na mile to broken box na dikhe
                  }}
                />
                {category}
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#8b1218]" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes snow {
          0% {
            transform: translate3d(0, -20px, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(14px, 320px, 0) rotate(140deg);
          }
          100% {
            transform: translate3d(-6px, 680px, 0) rotate(280deg);
          }
        }

        .animate-scroll {
          animation: scroll 40s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }

        .sc-flake {
          animation: snow linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-scroll,
          .sc-flake {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}