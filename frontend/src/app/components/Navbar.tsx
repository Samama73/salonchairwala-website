"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { categoryList, slugifyCategory } from "@/lib/productData";

// 🎄 Christmas ON/OFF switch. Christmas ke baad bas false kar dena.
const CHRISTMAS = true;

// 🎄 Upar scroll hone wali patti ka text (yahan apna offer likh sakte ho)
const CHRISTMAS_MESSAGES = [
  "🎄 Merry Christmas from Salon Chair Wala",
  "🎁 Special Christmas offers on salon chairs & full setups",
  "❄️ WhatsApp us for festive deals",
  "⭐ Happy New Year 2027",
];

// Lights: red, gold, green, cream (neela hata diya, palette ke andar)
const BULB_COLORS = ["#dc2626", "#D4AF37", "#16a34a", "#fef3c7"];

// Gold underline jo hover par badhti hai (nav links ke liye)
const LINK_FX =
  "relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:rounded-full after:bg-[#D4AF37] after:content-[''] after:transition-all after:duration-300 hover:after:w-full";

// Girta hua snow (deterministic values => hydration error nahi aayega)
function Snow({ count, color, className = "" }: { count: number; color: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="sc-flake absolute top-0"
          style={{
            left: `${(i * 37 + 11) % 100}%`,
            fontSize: `${8 + (i % 4) * 3}px`,
            color,
            opacity: 0.55 + (i % 3) * 0.15,
            animationDuration: `${6 + ((i * 7) % 6)}s`,
            animationDelay: `-${(i * 13) % 9}s`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { cart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false); // mobile Products dropdown

  useEffect(() => {
    setMounted(true);
  }, []);

  // Mobile menu: bahar tap karne ya page scroll karne pe apne aap band ho jaye
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeMenu = () => {
      setIsOpen(false);
      setProductsOpen(false);
    };

    const startY = window.scrollY;

    const handleOutsideTap = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };

    const handleScroll = () => {
      // 10px se zyada scroll hone pe hi band ho (chhote jitter pe nahi)
      if (Math.abs(window.scrollY - startY) > 10) closeMenu();
    };

    document.addEventListener("pointerdown", handleOutsideTap);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", handleOutsideTap);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/#products" },
    { name: "Setups", href: "/setups" },
    { name: "About", href: "/about" },
    { name: "Testimonials", href: "/#testimonials" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <>
      {/* 🎄 Christmas animations (CSS) */}
      {CHRISTMAS && (
        <style>{`
          @keyframes sc-snow {
            0%   { transform: translate3d(0,-14px,0) rotate(0deg); }
            50%  { transform: translate3d(8px,36px,0) rotate(120deg); }
            100% { transform: translate3d(-4px,86px,0) rotate(240deg); }
          }
          @keyframes sc-twinkle {
            0%   { opacity: .35; transform: scale(.9); }
            100% { opacity: 1;   transform: scale(1.08); }
          }
          @keyframes sc-marquee {
            from { transform: translateX(0); }
            to   { transform: translateX(-50%); }
          }
          .sc-flake   { animation: sc-snow linear infinite; }
          .sc-bulb    { animation: sc-twinkle 1.6s ease-in-out infinite alternate; }
          .sc-marquee { animation: sc-marquee 38s linear infinite; }
          .sc-bar:hover .sc-marquee { animation-play-state: paused; }
          @media (prefers-reduced-motion: reduce) {
            .sc-flake, .sc-bulb, .sc-marquee { animation: none; }
          }
        `}</style>
      )}

      {/* 🎄 Christmas offer bar (scroll karne pe gayab ho jati hai, navbar sticky rehta hai) */}
      {CHRISTMAS && (
        <div className="sc-bar relative overflow-hidden border-b border-[#D4AF37]/60 bg-gradient-to-r from-[#0f3d22] via-[#14532D] to-[#0f3d22] py-2 text-xs font-semibold tracking-wide text-[#FFF6E5]">
          <Snow count={14} color="#ffffff" className="opacity-70" />
          <div className="relative flex w-max sc-marquee">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={copy === 1}>
                {CHRISTMAS_MESSAGES.map((m) => (
                  <span key={m} className="flex items-center gap-12 whitespace-nowrap">
                    {m}
                    <span aria-hidden="true" className="text-[#D4AF37]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      <nav
        ref={navRef}
        className={`sticky top-0 z-50 backdrop-blur-lg transition-all ${
          CHRISTMAS
            ? "bg-[#FDFAF6]/80 border-b border-[#D4AF37]/50 shadow-[0_4px_18px_rgba(155,28,28,0.10)]"
            : "bg-[#FEFCF7]/70 border-b border-red-900/10 shadow-sm"
        }`}
      >

        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          
          {/* Logo + Brand */}
          <Link href="/" className="flex items-center gap-3">
            <span className="relative">
              <img
                src="/products/newlogo.png"
                alt="Salon Chair Wala Logo"
                className="h-14 w-auto drop-shadow-sm"
              />
              {/* 🎅 Logo pe Santa hat */}
              {CHRISTMAS && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 72 60"
                  className="pointer-events-none absolute -left-4 -top-4 h-9 w-11 -rotate-12 drop-shadow"
                >
                  <path d="M14 38C18 14 40 6 58 18C64 22 66 30 64 36C57 26 45 22 36 38H14Z" fill="#b91c1c" />
                  <path d="M24 38C28 20 44 13 58 18C47 18 37 24 33 38H24Z" fill="#82181A" opacity="0.55" />
                  <circle cx="63" cy="36" r="6.5" fill="#fff" stroke="#e5dccb" strokeWidth="1.2" />
                  <path d="M8 38C14 34 22 35 28 37C34 35 40 35 45 38C45 43 40 46 34 45C27 46 20 45 14 45C9 45 7 42 8 38Z" fill="#fff" stroke="#e5dccb" strokeWidth="1.2" />
                </svg>
              )}
            </span>
            <div className="leading-tight">
              <div className="text-2xl font-extrabold text-gray-900 tracking-tight">
                Salon Chair <span className="text-red-900">Wala</span>
              </div>
              <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mt-0.5">
                Redwal Furniture
              </p>
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-gray-700">
            {navLinks.map((item) =>
              item.name === "Products" ? (
                <div key={item.name} className="relative group">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 hover:text-red-900 transition-colors ${CHRISTMAS ? LINK_FX : ""}`}
                  >
                    Products
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </Link>

                  {/* pt-3 = invisible bridge, taaki mouse Products se dropdown tak jaate waqt menu band na ho */}
                  <div className="absolute left-0 top-full z-20 pt-3 hidden group-hover:block group-focus-within:block">
                    <div className={`min-w-[220px] rounded-2xl bg-[#FEFCF7] shadow-xl py-2 overflow-hidden ${CHRISTMAS ? "border border-[#D4AF37]/60 border-t-4 border-t-[#9B1C1C]" : "border border-red-900/10"}`}>
                      {categoryList.map((c) => (
                        <Link
                          key={c}
                          href={`/categories/${slugifyCategory(c)}`}
                          className="block px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-red-900/5 hover:text-red-900 transition-colors"
                        >
                          {c}
                        </Link>
                      ))}
                      <Link
                        href="/categories"
                        className="block px-5 py-2.5 mt-1 border-t border-gray-200/60 text-sm font-semibold text-red-900 hover:bg-red-900/5 transition-colors"
                      >
                        View All Categories →
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`hover:text-red-900 transition-colors ${CHRISTMAS ? LINK_FX : ""}`}
                >
                  {item.name}
                </Link>
              )
            )}

            {/* CTA Button */}
            <Link 
              href="/readytomove" 
              className={`px-6 py-2.5 rounded-full bg-red-900 text-white hover:bg-red-800 transition-colors shadow-md hover:shadow-lg ${CHRISTMAS ? "xmas-shine border border-[#D4AF37]/80" : ""}`}
            >
              {CHRISTMAS && "🎁 "}Ready to Order
            </Link>

            {/* CART BUTTON */}
            <Link 
              href="/cart" 
              className="relative flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 hover:border-red-900 bg-white/50 transition-colors"
            >
              <span>🛒 Cart</span>
              {mounted && cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-2xl text-gray-800 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* 🎄 Navbar ke neeche chamakti lights ki lad */}
        {CHRISTMAS && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-[14px] z-0 flex h-4 justify-between px-3"
          >
            <span className="absolute inset-x-0 top-0 h-px bg-neutral-800/30" />
            {Array.from({ length: 28 }).map((_, i) => {
              const color = BULB_COLORS[i % BULB_COLORS.length];
              return (
                <span
                  key={i}
                  className={`relative flex-col items-center ${i % 2 ? "hidden sm:flex" : "flex"}`}
                  style={{ marginTop: (i % 2) * 2 }}
                >
                  <span className="h-[3px] w-[4px] bg-neutral-700/70" />
                  <span
                    className="sc-bulb block h-[10px] w-[7px] rounded-b-full rounded-t-[40%]"
                    style={{
                      background: color,
                      boxShadow: `0 0 8px 1px ${color}`,
                      animationDelay: `${(i * 0.23) % 1.6}s`,
                    }}
                  />
                </span>
              );
            })}
          </div>
        )}

        {/* MOBILE DROPDOWN MENU */}
        <div
          inert={!isOpen}
          className={`md:hidden absolute top-full left-0 z-20 w-full max-h-[calc(100vh-5rem)] overflow-y-auto bg-[#FEFCF7]/90 backdrop-blur-xl shadow-lg border-t ${CHRISTMAS ? "border-[#D4AF37]/60" : "border-gray-100"} flex flex-col font-medium transition-[opacity,transform,visibility] duration-300 ease-out ${
            isOpen
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-2 invisible pointer-events-none"
          }`}
          >
            {navLinks.map((item) =>
              item.name === "Products" ? (
                <div key={item.name} className="border-b border-gray-200/50">
                  <button
                    onClick={() => setProductsOpen(!productsOpen)}
                    aria-expanded={productsOpen}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-red-900/5"
                  >
                    <span>Products</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                      className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>

                  <div
                    inert={!productsOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      productsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                    <div className="bg-red-900/[0.03] flex flex-col">
                      {categoryList.map((c) => (
                        <Link
                          key={c}
                          href={`/categories/${slugifyCategory(c)}`}
                          className="pl-10 pr-6 py-3 text-[15px] text-gray-700 border-t border-gray-200/40 hover:bg-red-900/5 hover:text-red-900"
                          onClick={() => {
                            setIsOpen(false);
                            setProductsOpen(false);
                          }}
                        >
                          {c}
                        </Link>
                      ))}
                      <Link
                        href="/categories"
                        className="pl-10 pr-6 py-3 text-[15px] font-semibold text-red-900 border-t border-gray-200/40 hover:bg-red-900/5"
                        onClick={() => {
                          setIsOpen(false);
                          setProductsOpen(false);
                        }}
                      >
                        View All Categories →
                      </Link>
                    </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-6 py-4 border-b border-gray-200/50 hover:bg-red-900/5"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              )
            )}

            <Link 
              href="/readytomove" 
              className={`px-6 py-4 border-b border-gray-200/50 text-red-900 font-bold hover:bg-red-900/5 ${CHRISTMAS ? "bg-[#FFF6E5]" : ""}`}
              onClick={() => setIsOpen(false)}
            >
              {CHRISTMAS && "🎁 "}Ready to Order
            </Link>

            <Link 
              href="/cart" 
              className="px-6 py-4 flex items-center justify-between hover:bg-red-900/5"
              onClick={() => setIsOpen(false)}
            >
              <span>🛒 Cart</span>
              {mounted && cart.length > 0 && (
                <span className="bg-red-600 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
      </nav>
    </>
  );
}