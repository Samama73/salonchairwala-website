"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import CaseStudyVideo from "../components/CaseStudyVideo";
import FAQAccordion from "../components/FAQAccordion";
import {
  allProducts,
  type Product,
} from "@/lib/productData";
import type { FAQ } from "@/lib/faqData";

// ============ CONSTANTS ============
const WHATSAPP_NUMBER = "919403890310";
const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

// Site palette: cream background, white cards, maroon accent, gray-950 text
const INK = "#030712";
const MAROON = "#82181A";
const CREAM = "#FEFCF7";
const BLUSH = "#FEF2F2"; // red-50
const SOFT_PINK = "#F2C6C6";

// ============ REELS (add / change your videos here) ============
// Files must be inside frontend/public/videos/
const REELS = [
  { src: "/videos/whitestone.mp4", label: "Client setup 1" },
  { src: "/videos/nailart.mp4", label: "Client setup 2" },
  { src: "/videos/client3.mp4", label: "Client setup 3" },
  { src: "/videos/add1.mp4", label: "Salon setup" },
];

// ============ SALON TYPES (planner) ============
type TypeKey = "unisex" | "bridal" | "gents" | "nails";

type SetupLine = {
  product: string; // exact name from productData
  role: string; // what it's used for
  every: number; // 1 = one per station, 3 = one per 3 stations
  displayName?: string;
};

const SALON_TYPES: Record<
  TypeKey,
  { label: string; emoji: string; blurb: string; lines: SetupLine[] }
> = {
  unisex: {
    label: "Unisex Salon",
    emoji: "✂️",
    blurb: "Hair + beauty under one roof",
    lines: [
      { product: "QUEEN", role: "Styling chairs", every: 1 },
      { product: "ROYAL DELUXE", role: "Shampoo units", every: 3 },
      { product: "BLACK TROLLEY", role: "Tool trolleys", every: 1 },
      { product: "FACIAL BED", role: "Facial / beauty bed", every: 4 },
    ],
  },
  bridal: {
    label: "Bridal & Makeup Studio",
    emoji: "💄",
    blurb: "Statement looks, photo-ready interiors",
    lines: [
      { product: "GOLDEN D", role: "Makeup & styling chairs", every: 1 },
      { product: "FACIAL BED", role: "Facial beds", every: 2 },
      { product: "LOTUS", role: "Waiting / accent chairs", every: 2 },
      { product: "FACIAL STEAMER", role: "Facial steamer", every: 4 },
      { product: "WHITE TROLLEY", role: "Product trolleys", every: 1 },
    ],
  },
  gents: {
    label: "Gents Salon & Barber",
    emoji: "💈",
    blurb: "Bold chairs, fast turnaround",
    lines: [
      { product: "ULTIMATE MAHARAJA", role: "Statement styling chairs", every: 1 },
      { product: "WAVE", role: "Shampoo units", every: 3 },
      { product: "BLACK TROLLEY", role: "Tool trolleys", every: 2 },
    ],
  },
  nails: {
    label: "Nail & Spa Studio",
    emoji: "💅",
    blurb: "Mani-pedi stations and calm corners",
    lines: [
      { product: "LUXA", role: "Manicure stations", every: 1 },
      {
        product: "3 in 1 MENICURE AND PEDICURE CHAIR",
        role: "Pedicure chairs",
        every: 3,
        displayName: "3-in-1 Mani-Pedi Chair",
      },
      { product: "LOTUS", role: "Waiting / accent chairs", every: 2 },
      { product: "WHITE TROLLEY", role: "Product trolleys", every: 2 },
    ],
  },
};

const TYPE_KEYS = Object.keys(SALON_TYPES) as TypeKey[];

// ============ PUNE NEIGHBOURHOODS ============
type Area = {
  name: string;
  vibe: string;
  tip: string;
  suggest: TypeKey;
};

const AREAS: Area[] = [
  {
    name: "Koregaon Park",
    vibe: "Boutique & premium",
    tip: "Clients here notice details. Go for bold upholstery colours, plush finishes and a statement chair that photographs well.",
    suggest: "bridal",
  },
  {
    name: "Kalyani Nagar",
    vibe: "Upscale residential",
    tip: "A polished unisex setup with a proper shampoo corner and a comfortable waiting area works well here.",
    suggest: "unisex",
  },
  {
    name: "Viman Nagar",
    vibe: "Busy & mixed crowd",
    tip: "High footfall means you want durable chairs and enough stations to keep the waiting time short.",
    suggest: "unisex",
  },
  {
    name: "Baner",
    vibe: "Young professionals",
    tip: "A trend-led interior with a gents section and a few facial beds suits a crowd that books on their phones.",
    suggest: "gents",
  },
  {
    name: "Aundh",
    vibe: "Established & family",
    tip: "Families come in together. Plan for hair, beauty and a couple of comfortable waiting chairs.",
    suggest: "unisex",
  },
  {
    name: "Kothrud",
    vibe: "Neighbourhood regulars",
    tip: "Regular clients value reliability. Sturdy hydraulics and easy-to-clean upholstery pay off over the years.",
    suggest: "unisex",
  },
  {
    name: "Hinjewadi",
    vibe: "IT crowd, quick visits",
    tip: "Lunch-break and after-work appointments. Efficient styling stations and a good gents setup keep things moving.",
    suggest: "gents",
  },
  {
    name: "Wakad",
    vibe: "Fast-growing homes",
    tip: "New households, new salons. A compact studio with the essentials is a smart way to start and expand later.",
    suggest: "unisex",
  },
  {
    name: "Pimpri-Chinchwad",
    vibe: "High footfall",
    tip: "Busy salons wear furniture out faster. Choose heavy-duty bases and frames built for daily use.",
    suggest: "gents",
  },
  {
    name: "Camp & Deccan",
    vibe: "Heritage & bridal",
    tip: "Long-standing bridal and makeup studios do well here. Think classic colours, comfortable chairs and a refined look.",
    suggest: "bridal",
  },
  {
    name: "Hadapsar & Magarpatta",
    vibe: "Township living",
    tip: "Gated communities love a calm, spa-like salon. Nail and facial corners are a good fit.",
    suggest: "nails",
  },
];

const MARQUEE_AREAS = AREAS.map((a) => a.name);

// ============ HELPERS ============
type ResolvedLine = SetupLine & { item: Product; qty: number; subtotal: number };

function useSetup(type: TypeKey, stations: number) {
  return useMemo(() => {
    const lines: ResolvedLine[] = [];
    for (const l of SALON_TYPES[type].lines) {
      const item = allProducts.find((p) => p.name === l.product);
      if (!item) continue;
      const qty = Math.max(1, Math.ceil(stations / l.every));
      lines.push({ ...l, item, qty, subtotal: item.price * qty });
    }
    const total = lines.reduce((sum, l) => sum + l.subtotal, 0);
    return { lines, total };
  }, [type, stations]);
}

// ============ REEL CARD (autoplay, muted, loop + mute button: same as other pages) ============
function ReelCard({ src, label }: { src: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      const newMutedState = !isMuted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  return (
    <div
      className="
        relative shrink-0 snap-start
        w-[200px] sm:w-[230px] h-[340px] sm:h-[400px]
        bg-black rounded-2xl md:rounded-[24px] overflow-hidden
        shadow-[0_10px_30px_rgba(0,0,0,0.08)] md:shadow-[0_15px_40px_rgba(0,0,0,0.08)]
        hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]
        transition-all duration-500
      "
    >
      {/* Video - Autoplay, Muted, Loop */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="h-full w-full object-cover"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Volume Toggle Button */}
      <button
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="
          absolute bottom-3 right-3
          w-10 h-10 rounded-full bg-black/55 backdrop-blur-sm
          border-2 border-[#82181A]
          flex items-center justify-center
          hover:scale-110 hover:bg-black/70
          transition-all duration-300
        "
      >
        {isMuted ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 003.69-1.81L18.73 21 20 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
          </svg>
        )}
      </button>
    </div>
  );
}

// ============ COMPONENT ============
export default function PuneExperience({ faqs }: { faqs: FAQ[] }) {
  const [type, setType] = useState<TypeKey>("unisex");
  const [stations, setStations] = useState(4);
  const [areaName, setAreaName] = useState<string>(AREAS[0].name);

  const area = AREAS.find((a) => a.name === areaName) ?? AREAS[0];
  const { lines, total } = useSetup(type, stations);

  const plannerMessage = [
    `Hi, I'm setting up a ${SALON_TYPES[type].label.toLowerCase()} in ${area.name}, Pune with ${stations} styling station${stations > 1 ? "s" : ""}.`,
    "I'm looking at:",
    ...lines.map((l) => `- ${l.qty} x ${l.displayName ?? l.item.name} (${l.role})`),
    "Can you share a quote and delivery timeline?",
  ].join("\n");

  const generalMessage =
    "Hi, I'm setting up a salon in Pune and need furniture. Can you share a quote?";

  const planForArea = (a: Area) => {
    setAreaName(a.name);
    setType(a.suggest);
    document
      .getElementById("planner")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main style={{ backgroundColor: "#fff", color: INK }}>
      <style>{`
        @keyframes pune-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .pune-marquee-track { animation: pune-marquee 38s linear infinite; }
        .pune-marquee:hover .pune-marquee-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .pune-marquee-track { animation: none; }
        }
        .pune-outline {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(3, 7, 18, 0.35); /* thoda crisp/noticeable black outline */
        }
        .pune-outline-light {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.45);
        }
      `}</style>

      {/* ================= 1. HERO ================= */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pune-outline pointer-events-none select-none absolute -bottom-10 sm:-bottom-24 left-1/2 -translate-x-1/2 font-elegant font-black leading-none whitespace-nowrap"
          style={{ fontSize: "clamp(9rem, 34vw, 30rem)" }}
        >
          PUNE
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-10"
          style={{ backgroundColor: MAROON }}
        />

        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-28 sm:pt-24 sm:pb-40">
          <p
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em]"
            style={{ color: MAROON }}
          >
            <span
              className="h-px w-8 inline-block"
              style={{ backgroundColor: MAROON }}
            />
            Serving Pune &amp; PCMC
          </p>

          <h1 className="mt-6 font-elegant font-black leading-[1.05] text-4xl sm:text-6xl lg:text-7xl max-w-4xl">
            Salon Furniture Manufacturer &amp; Supplier in{" "}
            <span style={{ color: MAROON }}>Pune</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-gray-950/70">
            From a Koregaon Park boutique to a Hinjewadi express salon, we
            manufacture chairs, shampoo units, facial beds and stations and
            ship them straight to your door. Straight from the factory, in the
            colours your interior needs.
          </p>

          <dl className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-3xl">
            {[
              ["7-10 days", "Stock delivery"],
              ["30-35 days", "Custom colours"],
              ["Direct", "From manufacturer"],
            ].map(([big, small]) => (
              <div key={big} className="border-l pl-4 border-gray-950/15">
                <dt className="font-elegant font-bold text-xl sm:text-2xl">
                  {big}
                </dt>
                <dd className="text-xs sm:text-sm text-gray-950/55 mt-1">
                  {small}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= 2. AREA MARQUEE ================= */}
      <div
        className="pune-marquee overflow-hidden border-y border-gray-950/10 py-4"
        style={{ backgroundColor: MAROON, color: CREAM }}
        aria-label="Areas we deliver to in Pune"
      >
        <div className="pune-marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE_AREAS, ...MARQUEE_AREAS].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center gap-10 font-elegant text-lg sm:text-xl font-semibold"
            >
              {name}
              <span aria-hidden style={{ color: SOFT_PINK }}>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ================= 3. SALON PLANNER ================= */}
      <section
        id="planner"
        className="max-w-6xl mx-auto px-6 py-20 sm:py-28 scroll-mt-20"
      >
        <p
          className="text-xs font-bold uppercase tracking-[0.25em]"
          style={{ color: MAROON }}
        >
          Salon Planner
        </p>
        <h2 className="mt-3 font-elegant font-black text-3xl sm:text-5xl leading-tight max-w-3xl">
          Build your Pune salon in 30 seconds
        </h2>
        <p className="mt-4 text-gray-950/65 max-w-2xl">
          Pick your salon type and size. We&apos;ll sketch the furniture list
          and a ballpark budget, and you can send it to us on WhatsApp with
          one tap.
        </p>

        <div className="mt-12 grid lg:grid-cols-5 gap-8 items-start">
          {/* controls */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-950/50 mb-3">
                1. What kind of salon?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {TYPE_KEYS.map((key) => {
                  const t = SALON_TYPES[key];
                  const active = key === type;
                  return (
                    <button
                      key={key}
                      onClick={() => setType(key)}
                      aria-pressed={active}
                      className="text-left rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        borderColor: active ? MAROON : "#e5e7eb",
                        backgroundColor: active ? BLUSH : "#fff",
                      }}
                    >
                      <span className="text-2xl" aria-hidden>
                        {t.emoji}
                      </span>
                      <span className="block font-bold mt-2 text-sm sm:text-base">
                        {t.label}
                      </span>
                      <span className="block text-xs text-gray-950/55 mt-1">
                        {t.blurb}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-950/50 mb-3">
                2. How many styling stations?
              </h3>
              <div className="flex items-center gap-5">
                <button
                  onClick={() => setStations((s) => Math.max(1, s - 1))}
                  aria-label="Fewer stations"
                  className="h-12 w-12 rounded-full border border-[#82181A] bg-white text-[#82181A] text-2xl hover:bg-red-50 active:scale-95 transition"
                >
                  −
                </button>
                <span
                  className="font-elegant font-black text-5xl w-16 text-center"
                  aria-live="polite"
                >
                  {stations}
                </span>
                <button
                  onClick={() => setStations((s) => Math.min(15, s + 1))}
                  aria-label="More stations"
                  className="h-12 w-12 rounded-full border border-[#82181A] bg-white text-[#82181A] text-2xl hover:bg-red-50 active:scale-95 transition"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-950/50 mb-3">
                3. Which part of Pune?
              </h3>
              <select
                value={areaName}
                onChange={(e) => setAreaName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#82181A]"
              >
                {AREAS.map((a) => (
                  <option key={a.name} value={a.name} className="text-black">
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* quote slip */}
          <div
            className="lg:col-span-3 rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-200"
            style={{ backgroundColor: "#fff", color: INK }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.25em]"
                  style={{ color: MAROON }}
                >
                  Your setup
                </p>
                <h3 className="font-elegant font-black text-2xl sm:text-3xl mt-1">
                  {SALON_TYPES[type].label}
                </h3>
                <p className="text-sm text-black/55 mt-1">
                  {area.name}, Pune · {stations} station
                  {stations > 1 ? "s" : ""}
                </p>
              </div>
              <span className="text-4xl" aria-hidden>
                {SALON_TYPES[type].emoji}
              </span>
            </div>

            <div className="my-6 border-t-2 border-dashed border-black/15" />

            <ul className="space-y-4">
              {lines.map((l) => (
                <li key={l.product} className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-white border border-black/10">
                    <Image
                      src={l.item.image}
                      alt={l.displayName ?? l.item.name}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-sm sm:text-base leading-tight">
                      {l.qty} × {l.role}
                    </p>
                    <p className="text-xs text-black/50 mt-0.5 truncate">
                      {l.displayName ?? l.item.name} · {inr(l.item.price)} each
                    </p>
                  </div>
                  <p className="font-mono font-semibold text-sm sm:text-base whitespace-nowrap">
                    {inr(l.subtotal)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="my-6 border-t-2 border-dashed border-black/15" />

            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-black/50">
                  Indicative total
                </p>
                <p
                  className="font-elegant font-black text-3xl sm:text-4xl"
                  style={{ color: MAROON }}
                >
                  {inr(total)}
                </p>
              </div>
              <a
                href={waLink(plannerMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full px-6 py-3 text-sm sm:text-base font-bold text-white transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{ backgroundColor: MAROON }}
              >
                Send this to us →
              </a>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-black/45">
              Based on our listed prices. Custom colours, quantities and
              delivery to Pune are confirmed in your final quote on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 4. NEIGHBOURHOOD EXPLORER ================= */}
      <section
        className="border-y border-gray-950/10"
        style={{ backgroundColor: "#FFFFFF" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
          <p
            className="text-xs font-bold uppercase tracking-[0.25em]"
            style={{ color: MAROON }}
          >
            Pune, Area by Area
          </p>
          <h2 className="mt-3 font-elegant font-black text-3xl sm:text-5xl leading-tight max-w-3xl">
            Every part of Pune has its own salon personality
          </h2>
          <p className="mt-4 text-gray-950/65 max-w-2xl">
            Tap your neighbourhood to see what we&apos;d suggest. These are
            our general recommendations, and we&apos;ll tailor them to your
            exact space.
          </p>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {AREAS.map((a) => {
              const active = a.name === area.name;
              return (
                <button
                  key={a.name}
                  onClick={() => setAreaName(a.name)}
                  aria-pressed={active}
                  className="rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300"
                  style={{
                    borderColor: active ? MAROON : "#d1d5db",
                    backgroundColor: active ? MAROON : "#fff",
                    color: active ? "#fff" : INK,
                  }}
                >
                  {a.name}
                </button>
              );
            })}
          </div>

          <motion.div
            key={area.name}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-8 rounded-3xl border border-gray-950/10 p-7 sm:p-10 grid md:grid-cols-3 gap-8 items-center"
            style={{ backgroundColor: CREAM }}
          >
            <div className="md:col-span-2">
              <span
                className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                style={{ backgroundColor: BLUSH, color: MAROON }}
              >
                {area.vibe}
              </span>
              <h3 className="font-elegant font-black text-3xl sm:text-4xl mt-4">
                {area.name}
              </h3>
              <p className="mt-3 text-gray-950/70 leading-relaxed text-base sm:text-lg">
                {area.tip}
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-xs uppercase tracking-wider text-gray-950/45 mb-2">
                We&apos;d start with
              </p>
              <p className="font-elegant font-bold text-xl mb-4">
                {SALON_TYPES[area.suggest].emoji}{" "}
                {SALON_TYPES[area.suggest].label}
              </p>
              <button
                onClick={() => planForArea(area)}
                className="rounded-full px-6 py-3 text-sm font-bold transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{ backgroundColor: MAROON, color: "#fff" }}
              >
                Plan it for {area.name} ↑
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= 5. DELIVERY LANES ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
        <p
          className="text-xs font-bold uppercase tracking-[0.25em]"
          style={{ color: MAROON }}
        >
          Delivery to Pune
        </p>
        <h2 className="mt-3 font-elegant font-black text-3xl sm:text-5xl leading-tight max-w-3xl">
          Two lanes to your salon door
        </h2>
        <p className="mt-4 text-gray-950/65 max-w-2xl">
          Need it fast, or need it in your exact colours? Pick the lane that
          fits your opening date.
        </p>

        <div className="mt-12 space-y-8">
          {[
            {
              name: "Ready-stock lane",
              time: "7-10 business days",
              width: "26%",
              color: MAROON,
              text: "Stock items are dispatched right away and reach Pune in about a week to ten days.",
            },
            {
              name: "Custom-colour lane",
              time: "30-35 business days",
              width: "100%",
              color: "#B4474A",
              text: "We manufacture your chosen upholstery and finish to order, then dispatch it to Pune.",
            },
          ].map((lane) => (
            <div key={lane.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h3 className="font-elegant font-bold text-xl sm:text-2xl">
                  {lane.name}
                </h3>
                <span className="font-mono text-sm text-gray-950/60">
                  {lane.time}
                </span>
              </div>
              <div className="h-4 w-full rounded-full bg-gray-950/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: lane.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: lane.width }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
              <p className="mt-3 text-sm text-gray-950/60 max-w-xl">{lane.text}</p>
            </div>
          ))}
        </div>

        <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ["Tell us what you need", "Products, quantity and your colour theme on WhatsApp."],
            ["Get quote & timeline", "Pricing, customisation details and a delivery window."],
            ["We build & dispatch", "Stock ships now; custom orders are made, then shipped."],
            ["Delivered to your door", "Right to your Pune address, with setup support."],
          ].map(([title, text], i) => (
            <li
              key={title}
              className="rounded-2xl border border-gray-950/10 p-5"
              style={{ backgroundColor: "#fff" }}
            >
              <span
                className="font-elegant font-black text-4xl"
                style={{ color: MAROON }}
              >
                0{i + 1}
              </span>
              <h3 className="font-bold mt-2">{title}</h3>
              <p className="text-sm text-gray-950/55 mt-1 leading-relaxed">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ================= 6. VIDEO ================= */}
      <section
        className="border-y border-gray-950/10"
        style={{ backgroundColor: "#F8FAFC" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
          <div className="grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-2">
            <p
              className="text-xs font-bold uppercase tracking-[0.25em]"
              style={{ color: MAROON }}
            >
              Client Review
            </p>
            <h2 className="mt-3 font-elegant font-black text-3xl sm:text-4xl leading-tight">
              Heard from Pune, in their own words
            </h2>
            <p className="mt-4 text-gray-950/65 leading-relaxed">
              Watch a Pune client talk about their experience with Salon
              Chair Wala furniture. Want a similar setup? Tell us about your
              salon and we&apos;ll put one together.
            </p>
            <a
              href={waLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-7 rounded-full px-6 py-3 text-sm font-bold transition-transform duration-300 hover:scale-105 active:scale-95"
              style={{ backgroundColor: MAROON, color: "#fff" }}
            >
              Get a similar setup
            </a>
          </div>
          <div className="md:col-span-3">
            <CaseStudyVideo
              video="/videos/pune_review.mp4"
              ariaLabel="Pune client review of Salon Chair Wala salon furniture"
            />
          </div>
          </div>

          <h3 className="mt-16 mb-5 text-sm font-semibold uppercase tracking-wider text-gray-950/55">
            More setups &amp; client reels
          </h3>
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-6 px-6">
            {REELS.map((r) => (
              <ReelCard key={r.src} src={r.src} label={r.label} />
            ))}
          </div>
        </div>
      </section>


      {/* ================= 8. FAQ ================= */}
      <div style={{ backgroundColor: "#F8F5EE" }}>
        <FAQAccordion faqs={faqs} />
      </div>

      {/* ================= 9. FINAL CTA ================= */}
      <section className="relative overflow-hidden" style={{ backgroundColor: MAROON, color: "#fff" }}>
        <div
          aria-hidden
          className="pune-outline-light pointer-events-none select-none relative mt-6 sm:mt-10 text-center font-elegant font-black leading-[0.85] whitespace-nowrap -mb-[0.06em]"
          style={{ fontSize: "clamp(8rem, 28vw, 24rem)" }}
        >
          PUNE
        </div>
        <div className="relative max-w-2xl mx-auto px-6 py-20 text-center">
          <h2 className="font-elegant font-black text-3xl sm:text-5xl leading-tight">
            Ready to furnish your Pune salon?
          </h2>
          <p className="mt-4 text-red-100 text-base sm:text-lg">
            Tell us what you&apos;re setting up and we&apos;ll put together a
            quote with chairs, shampoo units, stations and more, delivered to
            your door.
          </p>
          <a
            href={waLink(plannerMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 rounded-full px-8 py-3.5 text-lg font-bold transition-transform duration-300 hover:scale-105 active:scale-95"
            style={{ backgroundColor: "#fff", color: MAROON }}
          >
            Talk to Us on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}