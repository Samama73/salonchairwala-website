"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { sendGAEvent } from "@/lib/gtag";   // 👈 NEW
import { allProducts } from "@/lib/productData";
import ShareButton from "@/app/components/ShareButton";

// 👉 Home page pe sirf itne products dikhenge, baaki /categories page pe milenge
const CHRISTMAS = true;
const HOMEPAGE_PRODUCT_LIMIT = 8;

// 👇 BOSS APPROVED: Fixed Accessories List (Direct Image Path Control)
// Yahan aap apna image path directly edit kar sakte ho
const ACCESSORIES = [
  {
    name: "Trolley - Black",
    price: 2499,
    image: "/products/kostech.webp", // 👈 apna path yahan daalo
  },
  {
    name: "Trolley - White",
    price: 2499,
    image: "/products/white.webp", // 👈 apna path yahan daalo
  },
  {
    name: "Hair Steamer",
    price: 5999,
    image: "/products/steamr.webp", // 👈 apna path yahan daalo
  },
  {
    name: "Facial Steamer",
    price: 4999,
    image: "/products/hstreamer.webp", // 👈 apna path yahan daalo
  },
];

function CardSnowCap() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 24"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-4 w-full"
    >
      <path
        d="M0 0H240V12C226 20 212 8 196 14C180 21 164 8 148 14C132 21 116 8 100 14C84 21 68 8 52 14C36 21 20 8 0 14Z"
        fill="#FFFFFF"
        stroke="#e8decb"
        strokeWidth="1"
      />
    </svg>
  );
}

function CardHat() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 60"
      className="pointer-events-none absolute left-1 top-1 z-10 h-9 w-10 -rotate-12 drop-shadow sm:h-11 sm:w-12"
    >
      <path d="M14 38C18 14 40 6 58 18C64 22 66 30 64 36C57 26 45 22 36 38H14Z" fill="#b91c1c" />
      <path d="M24 38C28 20 44 13 58 18C47 18 37 24 33 38H24Z" fill="#82181A" opacity="0.55" />
      <circle cx="63" cy="36" r="6.5" fill="#FFFFFF" stroke="#e5dccb" strokeWidth="1.2" />
      <path
        d="M8 38C14 34 22 35 28 37C34 35 40 35 45 38C45 43 40 46 34 45C27 46 20 45 14 45C9 45 7 42 8 38Z"
        fill="#FFFFFF"
        stroke="#e5dccb"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function Holly() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 28" className="h-5 w-9 sm:h-6 sm:w-11">
      <path d="M24 14C18 4 6 4 2 12c6 6 16 5 22 2z" fill="#166534" />
      <path d="M24 14C30 4 42 4 46 12c-6 6-16 5-22 2z" fill="#15803d" />
      <circle cx="21" cy="17" r="3.2" fill="#b91c1c" />
      <circle cx="27" cy="17" r="3.2" fill="#b91c1c" />
      <circle cx="24" cy="21" r="3.2" fill="#dc2626" />
    </svg>
  );
}

function CandyCane({ flip = false }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 52" className={`h-10 w-5 ${flip ? "-scale-x-100" : ""}`}>
      <path d="M7 50V16a8 8 0 0 1 16 0" fill="none" stroke="#e5dccb" strokeWidth="8" strokeLinecap="round" />
      <path d="M7 50V16a8 8 0 0 1 16 0" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <path d="M7 50V16a8 8 0 0 1 16 0" fill="none" stroke="#b91c1c" strokeWidth="6" strokeDasharray="5 5" />
    </svg>
  );
}

function Gift({ color = "#9B1C1C" }: { color?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="h-9 w-9 drop-shadow">
      <rect x="4" y="16" width="32" height="20" rx="2" fill={color} />
      <rect x="2" y="11" width="36" height="8" rx="2" fill={color} />
      <rect x="18" y="11" width="4" height="25" fill="#D4AF37" />
      <path d="M20 11C14 2 6 5 9 10c2 3 8 2 11 1zM20 11c6-9 14-6 11-1-2 3-8 2-11 1z" fill="#D4AF37" />
    </svg>
  );
}

export default function FeaturedProducts() {
  const { cart, addToCart, removeFromCart } = useCart();

  // Drawer aur Recommendation ke liye states
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [recentlyAddedItem, setRecentlyAddedItem] = useState<any>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null); // product detail modal

  // BOSS LOGIC: Fixed accessories jo already cart mein NAHI hain
  const getAccessoriesRecommendations = () => {
    return ACCESSORIES.filter((p) => {
      const isAlreadyInCart = cart.some((c: any) => c.name === p.name);
      return !isAlreadyInCart;
    });
  };

  // Custom function jo product add karega aur drawer kholega
  const handleFeaturedAddToCart = (product: any) => {
    addToCart({ name: product.name, price: product.price });
    setRecentlyAddedItem(product);
    setIsDrawerOpen(true);
  };

  // Live render mein recommendations calculate honge
  const activeRecommendations = getAccessoriesRecommendations();

  // 👉 Home page pe overload na ho isliye limited products, poori list /categories pe
  const homepageProducts = allProducts.slice(0, HOMEPAGE_PRODUCT_LIMIT);

  return (
    <section
      id="products"
      className={`pt-28 pb-12 overflow-hidden relative ${CHRISTMAS ? "bg-[#FDFAF6]" : "bg-[#FEFCF7]"}`}
    >

      {CHRISTMAS && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(45% 30% at 8% 20%, rgba(155,28,28,0.07), transparent 70%)," +
                "radial-gradient(45% 30% at 92% 60%, rgba(20,83,45,0.08), transparent 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-2.5 border-y border-[#D4AF37]/50"
            style={{
              background:
                "radial-gradient(circle, #9B1C1C 2.5px, transparent 3px) 0 50% / 36px 100% repeat-x, linear-gradient(#14532D, #166534)",
            }}
          />
          {/* Hanging ornaments (left) */}
          <svg aria-hidden="true" viewBox="0 0 120 150" className="pointer-events-none absolute left-2 top-0 hidden w-24 sm:block md:left-10 md:w-32">
            <line x1="25" y1="0" x2="25" y2="40" stroke="#b8923f" strokeWidth="1" />
            <polygon points="25,42 29,52 40,53 32,60 34,71 25,65 16,71 18,60 10,53 21,52" fill="#D4AF37" />
            <line x1="70" y1="0" x2="70" y2="82" stroke="#b8923f" strokeWidth="1" />
            <rect x="66" y="80" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="70" cy="100" r="15" fill="#14532D" />
            <circle cx="65" cy="94" r="3.5" fill="#fff" opacity="0.45" />
            <line x1="105" y1="0" x2="105" y2="56" stroke="#b8923f" strokeWidth="1" />
            <rect x="101" y="54" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="105" cy="68" r="10" fill="#9B1C1C" />
            <circle cx="101" cy="64" r="2.5" fill="#fff" opacity="0.5" />
          </svg>
          {/* Hanging ornaments (right, mirror) */}
          <svg aria-hidden="true" viewBox="0 0 120 150" className="pointer-events-none absolute right-2 top-0 hidden w-24 -scale-x-100 sm:block md:right-10 md:w-32">
            <line x1="25" y1="0" x2="25" y2="40" stroke="#b8923f" strokeWidth="1" />
            <polygon points="25,42 29,52 40,53 32,60 34,71 25,65 16,71 18,60 10,53 21,52" fill="#D4AF37" />
            <line x1="70" y1="0" x2="70" y2="82" stroke="#b8923f" strokeWidth="1" />
            <rect x="66" y="80" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="70" cy="100" r="15" fill="#9B1C1C" />
            <circle cx="65" cy="94" r="3.5" fill="#fff" opacity="0.45" />
            <line x1="105" y1="0" x2="105" y2="56" stroke="#b8923f" strokeWidth="1" />
            <rect x="101" y="54" width="8" height="5" rx="1" fill="#d4a65a" />
            <circle cx="105" cy="68" r="10" fill="#14532D" />
            <circle cx="101" cy="64" r="2.5" fill="#fff" opacity="0.5" />
          </svg>
        </>
      )}

      {CHRISTMAS && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
          {[
            [14, 18, 14, 0], [86, 20, 12, 0.3],
            [6, 45, 12, 0.9], [94, 50, 14, 1.5],
            [20, 72, 10, 0.4], [80, 78, 12, 1],
          ].map(([l, t, s, d], i) => (
            <svg
              key={i}
              viewBox="0 0 24 24"
              width={s}
              height={s}
              className="xmas-star absolute"
              style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${d}s` }}
            >
              <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#D4AF37" />
            </svg>
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* HEADER */}
        <div className="text-center mb-10 sm:mb-16">
          <p className={`flex items-center justify-center gap-3 font-semibold uppercase tracking-[0.35em] text-xs ${CHRISTMAS ? "text-[#14532D]" : "text-[#82181A]"}`}>
            {CHRISTMAS && <Holly />}
            Featured Collection
            {CHRISTMAS && <Holly />}
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 sm:mt-4 tracking-tight text-[#82181A] font-elegant">
            Crafted for Professionals
          </h2>

          <p className="text-gray-500 mt-4 sm:mt-5 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Explore our premium salon chairs designed for ergonomic comfort, durability, and long-term professional usage.
          </p>
          {CHRISTMAS && (
            <>
              <div aria-hidden="true" className="mt-6 flex items-center justify-center gap-3">
                <CandyCane />
                <div
                  className="h-2 w-40 rounded-full border border-[#D4AF37]/60"
                  style={{ background: "repeating-linear-gradient(45deg,#9B1C1C 0 8px,#ffffff 8px 16px)" }}
                />
                <CandyCane flip />
              </div>
              <div className="mt-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/70 bg-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#14532D] shadow-sm sm:text-xs">
                  🎄 Christmas Special · Festive Season Setups
                </span>
              </div>
            </>
          )}
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-9">

          {homepageProducts.map((product, idx) => {
            const cartItem = cart.find((item: any) => item.name === product.name);

            return (
              <div
                key={product.name}
                onClick={() => {
                  sendGAEvent("select_item", {
                    item_list_name: "Featured Products",
                    items: [{ item_name: product.name, price: product.price }],
                  });
                  setSelectedProduct(product);
                }}
                className={`group relative cursor-pointer rounded-2xl overflow-hidden bg-white border shadow-[0_8px_25px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out hover:-translate-y-3 flex flex-col h-full ${
                  CHRISTMAS ? "border-[#D4AF37]/50 hover:ring-2 hover:ring-[#D4AF37]/40" : "border-gray-100 hover:border-red-900/30"
                }`}
              >
                {/* Red subtle glow overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-red-900/[0.04] via-transparent to-transparent pointer-events-none" />

                {/* IMAGE CONTAINER */}
                {CHRISTMAS && (
                  <>
                    <CardSnowCap />
                    {idx % 2 === 0 && <CardHat />}
                  </>
                )}
                <div className="relative h-44 sm:h-64 lg:h-80 flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden p-3 sm:p-4 border-b border-gray-50">
                  {product.dispatch && (
                    <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 flex items-center gap-1 rounded-full bg-gradient-to-r from-red-900 to-red-800 px-2 py-1 sm:px-3 sm:py-1 text-[8px] sm:text-[10px] font-semibold tracking-wide text-white shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                      <span className="hidden sm:inline">READY FOR DISPATCH</span>
                      <span className="inline sm:hidden">DISPATCH</span>
                    </div>
                  )}
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={420}
                    height={420}
                    className="object-scale-down h-full w-full transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-4 sm:p-6 flex flex-col flex-1">
                  <h3 className="font-bold text-sm sm:text-lg text-gray-900 group-hover:text-red-900 transition-colors duration-200 truncate sm:whitespace-normal">
                    {product.name}
                  </h3>

                  <p className="mt-1 sm:mt-2 text-[11px] sm:text-sm text-gray-500 leading-relaxed flex-1 line-clamp-2 sm:line-clamp-none">
                    {product.description}
                  </p>

                  <p className={`mt-2 sm:mt-3 text-base sm:text-xl font-extrabold ${CHRISTMAS ? "text-[#14532D]" : "text-gray-900"} tracking-tight`}>
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  {/* Share Button Block */}
                  <div className="mt-2 flex justify-end" onClick={(e) => e.stopPropagation()}>
                    <ShareButton title={product.name} text={`Check out ${product.name} at Salon Chair Wala`} />
                  </div>

                  <div onClick={(e) => e.stopPropagation()}>
                  {cartItem ? (
                    <div className="mt-3 sm:mt-4 flex items-center justify-center gap-3 bg-gray-50 p-1.5 rounded-lg sm:rounded-xl border border-gray-200">
                      <button
                        onClick={() => removeFromCart(product.name)}
                        className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-gray-200 transition active:scale-95 text-gray-700"
                      >
                        −
                      </button>
                      <span className="font-bold text-sm w-5 text-center">{cartItem.quantity}</span>
                      <button
                        onClick={() => handleFeaturedAddToCart(product)}
                        className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-gray-200 transition active:scale-95 text-gray-700"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleFeaturedAddToCart(product)}
                      className={`mt-3 sm:mt-6 inline-flex w-full items-center justify-center rounded-lg sm:rounded-xl bg-gradient-to-r from-red-900 to-red-800 px-3 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-red-900/30 active:scale-[0.98]${CHRISTMAS ? " xmas-shine border border-[#D4AF37]/70" : ""}`}
                    > 
                      Add to Cart
                    </button>
                  )}
                  </div>
                </div>

              </div>
            );
          })}

        </div>

        {/* 👉 EXPLORE ALL CATEGORIES CTA */}
        <div className="flex items-center justify-center gap-4 mt-12 sm:mt-16">
          {CHRISTMAS && <span className="hidden sm:block"><Gift /></span>}
          <Link
            href="/categories"
            className={`inline-flex items-center gap-2 rounded-full border-2 ${
              CHRISTMAS ? "xmas-shine border-[#D4AF37] bg-white text-[#9B1C1C]" : "border-red-900 text-red-900"
            } px-8 py-3.5 font-semibold text-sm sm:text-base hover:bg-red-900 hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg active:scale-95`}
          >
            Explore All Categories
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          {CHRISTMAS && <span className="hidden sm:block"><Gift color="#14532D" /></span>}
        </div>
      </div>

      {/* RECOMENDATION SLIDE-IN DRAWER */}
      {isDrawerOpen && (
        <>
          {/* Backdrop Overlay */}
          <div 
            className="fixed inset-0 bg-black/40 z-[90] backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsDrawerOpen(false)}
          />
          
          {/* Drawer Wrapper */}
          <div className="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-white z-[100] shadow-[-10px_0_40px_rgba(0,0,0,0.12)] flex flex-col animate-drawer-slide border-l border-gray-100">
            
            {/* Drawer Header */}
            <div className="p-6 bg-white border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-sm font-bold tracking-[0.15em] uppercase text-gray-950 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span> 
                Added to Selection
              </h2>
              <button 
                onClick={() => setIsDrawerOpen(false)} 
                className="text-3xl text-gray-400 hover:text-black transition-colors duration-200 font-light leading-none"
              >
                &times;
              </button>
            </div>

            {/* Drawer Body Container */}
            <div className="flex-1 overflow-y-auto p-6 space-y-10 bg-gray-50/40">
              
              {/* Added Product Card */}
              {recentlyAddedItem && (
                <div className="flex gap-5 items-center bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden">
                  <div className="h-24 w-24 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden relative p-1.5 border border-gray-100/50">
                    <Image 
                      src={recentlyAddedItem.image} 
                      alt={recentlyAddedItem.name} 
                      width={96} 
                      height={96} 
                      className="object-contain h-full w-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-bold tracking-wider text-green-600 bg-green-50 px-2 py-0.5 rounded-md uppercase">Successfully Added</span>
                    <h3 className="font-bold text-gray-900 text-base truncate mt-1.5">{recentlyAddedItem.name}</h3>
                    <p className="text-base font-black text-gray-950 mt-1">
                      ₹{recentlyAddedItem.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              )}

              {/* Fixed Accessories Recommendations Section */}
              {activeRecommendations.length > 0 ? (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-5 pb-2 border-b border-gray-200/50">
                    Essential Accessories
                  </h3>
                  
                  <div className="flex flex-col gap-4">
                    {activeRecommendations.map((rec) => (
                      <div 
                        key={rec.name} 
                        className="group flex gap-4 items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-red-900/20 transition-all duration-300"
                      >
                        <div className="h-20 w-20 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden p-1 relative">
                          <Image 
                            src={rec.image} 
                            alt={rec.name} 
                            width={80} 
                            height={80} 
                            className="object-contain h-full w-full transition-transform duration-300 ease-out group-hover:scale-110"
                          />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-gray-900 truncate group-hover:text-red-900 transition-colors duration-200">{rec.name}</h4>
                          <p className="text-sm text-gray-900 font-extrabold mt-1">
                            ₹{rec.price.toLocaleString("en-IN")}
                          </p>
                        </div>
                        
                        <button 
                          className="px-4 py-2 bg-white border border-gray-950 text-gray-950 text-xs font-bold rounded-lg hover:bg-gray-950 hover:text-white transition-all duration-300 shadow-sm"
                          onClick={() => addToCart({ name: rec.name, price: rec.price })}
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center text-xs text-gray-400 py-4">
                  All standard accessories have been added to your cart.
                </div>
              )}

            </div>

            {/* Drawer Footer Actions */}
            <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-10px_30px_rgba(0,0,0,0.02)]">
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className={`w-full ${CHRISTMAS ? "bg-[#14532D]" : "bg-gray-950"} text-white py-4 rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-red-900 transition-all duration-300 shadow-md active:scale-[0.99]`}
              >
                Continue Shopping
              </button>
            </div>

          </div>
        </>
      )}

      {/* PRODUCT DETAIL MODAL (BestSellers jaisa) */}
      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-[80] px-4 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className={`bg-white rounded-3xl max-w-md w-full p-6 relative animate-modal ${CHRISTMAS ? "border border-[#D4AF37]/60" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-3xl leading-none text-gray-400 hover:text-black transition-colors"
            >
              &times;
            </button>

            <div className="flex justify-center mb-6 w-full rounded-2xl overflow-hidden bg-gray-50">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                width={420}
                height={420}
                className="w-full max-h-[350px] object-contain"
              />
            </div>

            <h3 className={`text-2xl font-bold text-center mb-3 ${CHRISTMAS ? "text-[#14532D]" : ""}`}>{selectedProduct.name}</h3>

            <p className="text-gray-600 text-center leading-relaxed text-sm">
              {selectedProduct.description}
            </p>

            <div className="mt-5 flex justify-center">
              <ShareButton
                title={selectedProduct.name}
                text={`Check out ${selectedProduct.name} at Salon Chair Wala`}
              />
            </div>
          </div>
        </div>
      )}

      {/* Slide Animation CSS */}
      <style jsx>{`
        @keyframes drawerSlide {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0); }
        }
        .animate-drawer-slide {
          animation: drawerSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes modalPop {
          0% { opacity: 0; transform: scale(0.9) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-modal {
          animation: modalPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
}