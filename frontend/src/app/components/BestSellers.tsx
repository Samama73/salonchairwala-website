"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import { sendGAEvent } from "@/lib/gtag";
import ShareButton from "@/app/components/ShareButton";

// 🎄 Christmas ON/OFF switch. Christmas ke baad bas false kar dena.
const CHRISTMAS = true;

const products = [
  {
    name: "Ultimate Maharaja",
    video: "/products/maharaja.mp4",
    description:
      "Experience unmatched luxury with a chair designed to make a statement. Featuring premium upholstery, superior comfort, and a regal design, the Ultimate Maharaja is perfect for high-end salons seeking elegance and prestige.",
  },
  {
    name: "Golden Nest",
    image: "/products/goldennest.webp",
    description:
      "A perfect blend of sophistication and durability. Golden Nest offers exceptional comfort, premium finishing, and a modern aesthetic that enhances the overall salon experience.",
  },
  {
    name: "Golden Mayur",
    image: "/products/goldenmayur.webp",
    description:
      "Inspired by timeless luxury, Golden Mayur combines elegant styling with ergonomic comfort. Designed to elevate both client satisfaction and salon interiors.",
  },
  {
    name: "Royal Diamond",
    image: "/products/royaldiamondchair.webp",
    description:
      "Crafted for modern salons, Royal Diamond delivers a sleek appearance, superior comfort, and reliable performance, making it an ideal choice for everyday professional use.",
  },
  {
    name: "M Slixa",
    image: "/products/slixanew.webp",
    description:
      "Built with precision and premium materials, M Slixa offers a refined look, exceptional durability, and a comfortable seating experience for clients and professionals alike.",
  },
  {
    name: "Golden D",
    image: "/products/goldend.webp",
    description:
      "Specially designed for bridal and beauty services, this chair combines luxurious comfort with an elegant presence, creating a truly premium experience for every client.",
  },
];

// Reusable Fluffy Snow Strip on top edge of a card
function CardSnowTop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 24"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -top-2 inset-x-1 z-20 h-5 w-[calc(100%-0.5rem)] drop-shadow-[0_2px_3px_rgba(130,24,26,0.12)]"
    >
      <path
        d="M0 16C10 6 24 18 38 9C52 1 68 17 84 8C100 0 116 16 132 7C148 0 164 16 180 8C196 1 212 16 226 9C233 5 237 10 240 14V20C220 22 195 19 170 21C140 23 110 19 80 21C50 23 22 19 0 20Z"
        fill="#FFFFFF"
        stroke="#e8decb"
        strokeWidth="1"
      />
    </svg>
  );
}

// Reusable Santa Hat perched on top-right corner of a card
function CardSantaHat({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims =
    size === "lg"
      ? "w-14 h-12 -top-5 -right-3"
      : size === "sm"
      ? "w-10 h-9 -top-4 -right-2"
      : "w-12 h-10 -top-4 -right-2.5";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 60"
      className={`pointer-events-none christmas-hat-sway absolute z-30 ${dims} drop-shadow-[0_4px_6px_rgba(0,0,0,0.22)]`}
    >
      {/* Hat cone */}
      <path
        d="M14 38C18 14 40 6 58 18C64 22 66 30 64 36C57 26 45 22 36 38H14Z"
        fill="#b91c1c"
      />
      {/* Subtle shading on hat */}
      <path
        d="M24 38C28 20 44 13 58 18C47 18 37 24 33 38H24Z"
        fill="#82181A"
        opacity="0.55"
      />
      {/* Pom-pom at tip */}
      <circle cx="63" cy="36" r="6.5" fill="#FFFFFF" stroke="#e5dccb" strokeWidth="1.2" />
      {/* Fluffy white fur trim */}
      <path
        d="M8 38C14 34 22 35 28 37C34 35 40 35 45 38C45 43 40 46 34 45C27 46 20 45 14 45C9 45 7 42 8 38Z"
        fill="#FFFFFF"
        stroke="#e5dccb"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function CardBadge() {
  return (
    <span className="pointer-events-none absolute left-3 top-4 z-30 rounded-full border border-[#D4AF37]/70 bg-gradient-to-r from-red-800 to-red-700 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-md">
      🎁 Festive Offer
    </span>
  );
}

export default function BestSellers() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  return (
    <section
      className={`relative overflow-hidden py-20 ${
        CHRISTMAS ? "bg-[#FDFAF6]" : "bg-amber-50/40"
      }`}
    >

      {CHRISTMAS && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(45% 35% at 10% 30%, rgba(155,28,28,0.07), transparent 70%)," +
              "radial-gradient(45% 35% at 90% 70%, rgba(20,83,45,0.08), transparent 70%)",
          }}
        />
      )}

      {CHRISTMAS && (
        <>
          {/* ❄ Upar wale banner se melt hone ke liye snow-drift edge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 28"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -top-[23px] z-10 block h-6 w-full md:-top-[31px] md:h-8"
          >
            <path
              d="M0 28V14C30 2 60 2 90 12S150 24 200 12 270 0 310 10 370 22 400 10V28Z"
              fill="#FDFAF6"
            />
          </svg>

          {/* 🎄 Latakte baubles (left) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 130"
            className="pointer-events-none absolute left-2 top-0 w-20 md:left-10 md:w-32"
          >
            <line x1="20" y1="0" x2="20" y2="48" stroke="#b8923f" strokeWidth="1" />
            <rect x="16" y="46" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="20" cy="62" r="12" fill="#b91c1c" />
            <circle cx="16" cy="57" r="3" fill="#fff" opacity="0.5" />
            <line x1="60" y1="0" x2="60" y2="76" stroke="#b8923f" strokeWidth="1" />
            <rect x="56" y="74" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="60" cy="94" r="14" fill="#166534" />
            <circle cx="55" cy="88" r="3.5" fill="#fff" opacity="0.45" />
            <line x1="100" y1="0" x2="100" y2="30" stroke="#b8923f" strokeWidth="1" />
            <rect x="96" y="28" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="100" cy="42" r="10" fill="#d4a65a" />
            <circle cx="96" cy="38" r="2.5" fill="#fff" opacity="0.55" />
          </svg>

          {/* 🎄 Latakte baubles (right, mirror) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 130"
            className="pointer-events-none absolute right-2 top-0 w-20 -scale-x-100 md:right-10 md:w-32"
          >
            <line x1="20" y1="0" x2="20" y2="30" stroke="#b8923f" strokeWidth="1" />
            <rect x="16" y="28" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="20" cy="42" r="10" fill="#166534" />
            <circle cx="16" cy="38" r="2.5" fill="#fff" opacity="0.5" />
            <line x1="60" y1="0" x2="60" y2="76" stroke="#b8923f" strokeWidth="1" />
            <rect x="56" y="74" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="60" cy="94" r="14" fill="#b91c1c" />
            <circle cx="55" cy="88" r="3.5" fill="#fff" opacity="0.45" />
            <line x1="100" y1="0" x2="100" y2="48" stroke="#b8923f" strokeWidth="1" />
            <rect x="96" y="46" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="100" cy="62" r="12" fill="#d4a65a" />
            <circle cx="96" cy="57" r="3" fill="#fff" opacity="0.55" />
          </svg>
        </>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className={`text-center mb-10 lg:mb-12 ${CHRISTMAS ? "pt-4" : ""}`}>
          <h2 className="text-3xl lg:text-4xl font-bold uppercase tracking-wide text-[#82181A] font-elegant">
            Our Best Sellers
          </h2>
          {CHRISTMAS && (
            <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#d4a65a] md:w-44" />
              <svg viewBox="0 0 40 24" className="h-6 w-10 md:h-7 md:w-12" aria-hidden="true">
                <path d="M20 12C14 2 4 4 3 10c3 4 11 4 17 2z" fill="#166534" />
                <path d="M20 12C26 2 36 4 37 10c-3 4-11 4-17 2z" fill="#15803d" />
                <circle cx="16" cy="13" r="3.2" fill="#b91c1c" />
                <circle cx="24" cy="13" r="3.2" fill="#b91c1c" />
                <circle cx="20" cy="17" r="3.2" fill="#dc2626" />
              </svg>
              <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#d4a65a] md:w-44" />
            </div>
          )}
        </div>

        {/* Mobile Layout */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:hidden">
          {products.map((product, index) => (
            <div
              key={product.name}
              onClick={() => {
                sendGAEvent("select_item", {
                  item_list_name: "Best Sellers",
                  items: [{ item_name: product.name }],
                });
                setSelectedProduct(product);
              }}
              className={`relative bg-white rounded-2xl shadow-sm hover:shadow-md transition duration-300 p-3 sm:p-4 cursor-pointer flex flex-col ${
                CHRISTMAS ? "border border-[#d4a65a]/45 hover:ring-2 hover:ring-[#D4AF37]/50" : ""
              } ${index === 0 || index === 5 ? "col-span-2" : "col-span-1"}`}
            >
              {CHRISTMAS && (
                <>
                  <CardSnowTop />
                  {index === 0 && <CardBadge />}
                  {index % 2 === 0 && <CardSantaHat size="sm" />}
                </>
              )}

              <div
                className={`${
                  index === 0 || index === 5 ? "h-64 sm:h-72" : "h-40 sm:h-48"
                } w-full rounded-xl overflow-hidden flex items-center justify-center bg-gray-50/50`}
              >
                {product.video ? (
                  <video
                    src={product.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain hover:scale-105 transition duration-500"
                  />
                )}
              </div>

              <h3
                className={`mt-3 text-center font-semibold ${
                  index === 0 || index === 5
                    ? "text-lg"
                    : "text-sm sm:text-base leading-tight"
                }`}
              >
                {product.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Desktop Luxury Layout */}
        <div className="hidden lg:grid lg:grid-cols-5 gap-6">
          {/* Left Featured Product (Ultimate Maharaja) */}
          <div className="lg:col-span-2">
            <div
              onClick={() => {
                sendGAEvent("select_item", {
                  item_list_name: "Best Sellers",
                  items: [{ item_name: products[0].name }],
                });
                setSelectedProduct(products[0]);
              }}
              className={`relative bg-white rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 h-full p-6 cursor-pointer flex flex-col ${
                CHRISTMAS ? "border border-[#d4a65a]/50 hover:ring-2 hover:ring-[#D4AF37]/50" : ""
              }`}
            >
              {CHRISTMAS && (
                <>
                  <CardSnowTop />
                  <CardBadge />
                  <CardSantaHat size="lg" />
                </>
              )}

              <div className="flex-1 min-h-[400px] w-full rounded-2xl overflow-hidden flex items-center justify-center bg-gray-50/50">
                {products[0].video ? (
                  <video
                    src={products[0].video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={products[0].image}
                    alt={products[0].name}
                    loading="lazy"
                    className="h-full w-full object-contain hover:scale-105 transition duration-500"
                  />
                )}
              </div>

              <h3 className="mt-3 text-center text-2xl font-bold pb-2">
                {products[0].name}
              </h3>
            </div>
          </div>

          {/* Right Side Products */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-6">
            {/* Products 2 to 5 */}
            {products.slice(1, 5).map((product, idx) => (
              <div
                key={product.name}
                onClick={() => {
                  sendGAEvent("select_item", {
                    item_list_name: "Best Sellers",
                    items: [{ item_name: product.name }],
                  });
                  setSelectedProduct(product);
                }}
                className={`relative bg-white rounded-3xl shadow-md hover:shadow-lg hover:-translate-y-2 transition duration-300 p-4 cursor-pointer flex flex-col ${
                  CHRISTMAS ? "border border-[#d4a65a]/45 hover:ring-2 hover:ring-[#D4AF37]/50" : ""
                }`}
              >
                {CHRISTMAS && (
                  <>
                    <CardSnowTop />
                    {idx === 1 && <CardSantaHat size="md" />}
                  </>
                )}

                <div className="aspect-square w-full rounded-xl overflow-hidden flex items-center justify-center bg-gray-50/50">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain hover:scale-105 transition duration-500"
                  />
                </div>

                <h3 className="mt-3 text-center font-semibold">
                  {product.name}
                </h3>
              </div>
            ))}

            {/* Product 6 */}
            <div
              onClick={() => {
                sendGAEvent("select_item", {
                  item_list_name: "Best Sellers",
                  items: [{ item_name: products[5].name }],
                });
                setSelectedProduct(products[5]);
              }}
              className={`relative col-span-2 bg-white rounded-3xl shadow-md hover:shadow-lg hover:-translate-y-2 transition duration-300 p-5 cursor-pointer flex flex-col ${
                CHRISTMAS ? "border border-[#d4a65a]/45 hover:ring-2 hover:ring-[#D4AF37]/50" : ""
              }`}
            >
              {CHRISTMAS && (
                <>
                  <CardSnowTop />
                  <CardSantaHat size="md" />
                </>
              )}

              <div className="h-72 w-full rounded-2xl overflow-hidden flex items-center justify-center bg-gray-50/50">
                {products[5].video ? (
                  <video
                    src={products[5].video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={products[5].image}
                    alt={products[5].name}
                    loading="lazy"
                    className="h-full w-full object-contain hover:scale-105 transition duration-500"
                  />
                )}
              </div>

              <h3 className="mt-3 text-center text-lg font-semibold">
                {products[5].name}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className={`bg-white rounded-3xl max-w-md w-full p-6 relative animate-modal ${CHRISTMAS ? "border border-[#D4AF37]/60" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            {CHRISTMAS && (
              <>
                <CardSnowTop />
                <CardSantaHat size="md" />
              </>
            )}

            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-3xl leading-none text-gray-400 hover:text-black transition-colors"
            >
              &times;
            </button>

            <div className="flex justify-center mb-6 w-full rounded-2xl overflow-hidden bg-gray-50">
              {selectedProduct.video ? (
                <video
                  src={selectedProduct.video}
                  controls
                  autoPlay
                  className="w-full max-h-[350px] object-cover"
                />
              ) : (
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full max-h-[350px] object-contain"
                />
              )}
            </div>

            <h3 className={`text-2xl font-bold text-center mb-3 ${CHRISTMAS ? "text-[#14532D]" : ""}`}>
              {selectedProduct.name}
            </h3>

            <p className="text-gray-600 text-center leading-relaxed text-sm">
              {selectedProduct.description}
            </p>

            {/* ShareButton added inside the modal */}
            <div className="mt-5 flex justify-center">
              <ShareButton
                title={selectedProduct.name}
                text={`Check out ${selectedProduct.name} at Salon Chair Wala`}
              />
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes modalPop {
          0% {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-modal {
          animation: modalPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes christmasHatSway {
          0%,
          100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(5deg);
          }
        }
        .christmas-hat-sway {
          transform-origin: 20% 80%;
          animation: christmasHatSway 3.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .christmas-hat-sway { animation: none; }
        }  
      `}</style>
    </section>
  );
}