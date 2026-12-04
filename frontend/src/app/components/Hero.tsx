"use client";

import { useEffect, useRef, useState } from "react";
import { Kaushan_Script } from "next/font/google";
import { useWhatsappPopup } from "@/context/WhatsappPopupContext";

// 🎄 Christmas ON/OFF switch. Christmas ke baad bas false kar dena.
const CHRISTMAS = true;

const script = Kaushan_Script({ subsets: ["latin"], weight: "400" });

const FADE_MS = 2000; // transition ka time (1400 karoge to aur slow aur dreamy lagega)
export default function Hero() {
  const videos = ["/videos/2.mp4", "/videos/1.mp4", "/videos/3.mp4"];

  const n = videos.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const advancedRef = useRef(-1);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const bgRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const { openPopup } = useWhatsappPopup();
  const goTo = (next: number) => {
    if (next === activeIndex) return;
    setPrevIndex(activeIndex);
    setActiveIndex(next);
  };

  const goNext = () => {
    if (advancedRef.current === activeIndex) return; // ek video ke liye sirf ek baar
    advancedRef.current = activeIndex;
    goTo((activeIndex + 1) % n);
  };

  useEffect(() => {
    advancedRef.current = -1;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const next = (activeIndex + 1) % n;

    [videoRefs.current, bgRefs.current].forEach((list) => {
      list.forEach((v, i) => {
        if (!v) return;
        if (i === activeIndex) {
          if (v.currentTime > 0.05) v.currentTime = 0;
          v.play().catch(() => {});
        } else if (i === next) {
          v.preload = "auto"; // agli video pehle se buffer ho jaye
        } else if (i !== prevIndex) {
          v.pause();
        }
      });
    });

    // purani video ko fade khatam hone ke baad hi pause karo
    if (prevIndex !== null) {
      timers.push(
        setTimeout(() => {
          [videoRefs.current[prevIndex], bgRefs.current[prevIndex]].forEach((v) => v?.pause());
        }, FADE_MS + 100)
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [activeIndex]);

  return (
    <section
      className={`relative overflow-hidden px-0 py-0 md:px-8 md:py-8 ${
        CHRISTMAS ? "bg-[#14532D] md:pt-14" : "bg-neutral-900"
      }`}
    >
      {/* 🎄 Mobile/tablet pe chhoti Christmas strip (card ke upar) */}
      {CHRISTMAS && (
        <div className="relative z-20 bg-gradient-to-r from-red-900 via-red-700 to-red-900 border-b border-[#D4AF37]/70 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white md:hidden">
          🎄 Merry Christmas · Special Festive Offers
        </div>
      )}

      {/* Background */}
      {CHRISTMAS ? (
        // 🎄 Christmas background (tree, chair, gifts, lights, snow)
        <div
          className="absolute inset-0 z-0 hidden pointer-events-none bg-[#e9dccb] bg-cover bg-center md:block"
          style={{ backgroundImage: "url('/christmas/hero-bg.webp')" }}
        />
      ) : (
        /* Blurred background: usi video ka zoomed + blur version */
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {videos.map((src, index) => {
            const isActive = index === activeIndex;
            const isPrev = index === prevIndex;
            return (
              <video
                key={index}
                ref={(el) => {
                  bgRefs.current[index] = el;
                }}
                src={src}
                muted
                playsInline
                autoPlay={index === 0}
                preload={index === 0 ? "auto" : "metadata"}
                className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl saturate-150"
                style={{
                  opacity: isActive || isPrev ? 1 : 0,
                  zIndex: isActive ? 2 : isPrev ? 1 : 0,
                  transition: `opacity ${FADE_MS}ms ease-in-out`,
                }}
              />
            );
          })}
          <div className="absolute inset-0 bg-black/30" />
        </div>
      )}

      {CHRISTMAS && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[9] hidden md:block">
          <div className="absolute inset-x-0 top-1 h-px bg-neutral-700/60" />
          <div className="flex justify-between px-4">
            {Array.from({ length: 28 }).map((_, i) => (
              <span
                key={i}
                className="xmas-bulb mt-1"
                style={{
                  color: ["#dc2626", "#D4AF37", "#16a34a", "#fef3c7"][i % 4],
                  animationDelay: `${(i % 7) * 0.25}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* 👇 YAHAN garland wala block paste karo */}
      {CHRISTMAS && (
        <>
          <img src="/christmas/categories/garland-left.png" alt="" aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-[10] hidden h-auto w-[24vw] max-w-[420px] select-none lg:block" />
          <img src="/christmas/categories/garland-right.png" alt="" aria-hidden="true" className="pointer-events-none absolute right-0 top-0 z-[10] hidden h-auto w-[24vw] max-w-[420px] select-none lg:block" />
        </>
      )}

      {/* 🎄 Left side Christmas text (sirf badi screen xl+ pe) */}
      {CHRISTMAS && (
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[calc(50%-240px)] flex-col items-center justify-center px-6 text-center xl:flex">
          <div className={`${script.className} leading-none`}>
            <div className="pr-10 text-7xl text-[#1f4a33]">Merry</div>
            <div className="-mt-1 text-8xl text-red-800">Christmas</div>
          </div>
          <div className="mt-4 h-px w-44 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          <p className="mt-4 text-xl font-medium leading-relaxed text-[#14532D]">
            Special Salon Setups &amp; Furniture
            <br />
            for the Festive Season
          </p>
          <a
            href="#products"
            className="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-800 to-red-700 px-7 xmas-shine border border-[#D4AF37]/80 py-3 text-base font-semibold text-white shadow-[0_10px_30px_rgba(127,29,29,0.35)] transition-all duration-300 hover:-translate-y-1 hover:scale-105"
          >
            🎁 Explore Christmas Offers →
          </a>
        </div>
      )}

      {/* Wrapper: frame + Santa hat (hat frame ke bahar hona chahiye, isliye alag wrapper) */}
      <div className="relative z-10 mx-auto w-full max-w-none md:max-w-[420px]">
        {/* Frame: 9:16 (video ka exact ratio) => koi crop nahi */}
        <div className={`relative z-10 mx-auto w-full max-w-none md:max-w-[420px] aspect-[9/16] max-h-[88vh] overflow-hidden rounded-none md:rounded-3xl bg-black shadow-none md:shadow-[0_25px_60px_rgba(0,0,0,0.5)]${CHRISTMAS ? " md:outline md:outline-2 md:outline-offset-4 md:outline-[#D4AF37]/70" : ""}`}>
          {videos.map((src, index) => {
            const isActive = index === activeIndex;
            const isPrev = index === prevIndex;
            return (
              <video
                key={index}
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                src={src}
                muted
                playsInline
                autoPlay={index === 0}
                preload={index === 0 ? "auto" : "metadata"}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (isActive && v.duration && v.duration - v.currentTime <= FADE_MS / 1000) goNext();
                }}
                onEnded={() => {
                  if (isActive) goNext();
                }}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{
                  opacity: isActive || isPrev ? 1 : 0,
                  zIndex: isActive ? 2 : isPrev ? 1 : 0,
                  transition: `opacity ${FADE_MS}ms ease-in-out`,
                }}
              />
            );
          })}

          <div
            className={`absolute inset-0 z-10 pointer-events-none bg-gradient-to-b ${
              CHRISTMAS ? "from-black/30 via-transparent to-red-950/70" : "from-black/30 via-transparent to-black/50"
            }`}
          />

          <div className={`absolute z-20 w-full px-6 text-center pointer-events-none ${CHRISTMAS ? "top-4 md:top-9" : "top-4"}`}>
            <h1 className={`uppercase tracking-[0.3em] text-xs font-semibold drop-shadow ${CHRISTMAS ? "text-[#F5E6B3]" : "text-white"}`}>
              Salon Furniture Manufacturer in India
            </h1>
          </div>

          <div className="absolute bottom-12 left-0 right-0 z-20 flex items-center justify-between px-3 w-full">
            <a
              href="#products"
              className="bg-gradient-to-r from-red-800 to-red-700 hover:from-red-900 hover:to-red-800 text-white px-4 py-2.5 rounded-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 font-medium shadow-[0_0_20px_rgba(127,29,29,0.3)] xmas-shine border border-[#D4AF37]/70 text-[13px] whitespace-nowrap flex items-center justify-center gap-1.5"
            >
              <span>→</span> Explore Collection
            </a>

            <button
              type="button"
              onClick={openPopup}
              className="border border-[#D4AF37]/70 bg-[#14532D]/60 backdrop-blur-xl text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 hover:bg-white hover:text-black hover:scale-105 hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.2)] text-[13px] whitespace-nowrap flex items-center justify-center gap-1.5"
            >
              <span>💬</span> WhatsApp Us
            </button>
          </div>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-3">
            {videos.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to video ${i + 1}`}
                onClick={() => goTo(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "bg-[#D4AF37] scale-[1.8] shadow-[0_0_10px_rgba(212,175,55,0.8)]"
                    : "bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>

        {/* 🎅 Santa hat + snow cap (card ke top-right corner pe) */}
        {CHRISTMAS && (
          <img
            src="/christmas/hat.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute z-30 hidden max-w-none md:block"
            style={{ width: "119.2%", left: "-3.1%", top: "-7%" }}
          />
        )}
      </div>

      {/* ❄ Mobile: video ke neeche snow-drift edge */}
      {CHRISTMAS && (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 28"
          preserveAspectRatio="none"
          className="pointer-events-none relative z-10 -mb-px block h-6 w-full md:hidden"
        >
          <path
            d="M0 28V14C30 2 60 2 90 12S150 24 200 12 270 0 310 10 370 22 400 10V28Z"
            fill="#FDFAF6"
          />
        </svg>
      )}

      {/* Desktop: hero-bg ka neeche cream mein fade */}
      {CHRISTMAS && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] hidden h-40 bg-gradient-to-b from-transparent to-[#FDFAF6] md:block"
        />
      )}
      {CHRISTMAS && (
        <div className="pointer-events-none absolute inset-x-0 bottom-2 z-20 hidden text-center text-xs font-semibold uppercase tracking-[0.2em] text-red-800 md:block xl:hidden">
          🎄 Merry Christmas · Special Festive Offers
        </div>
      )}
    </section>
  );
}