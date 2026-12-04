"use client";

import { useRef, useState } from "react";

const videos = [
  "/videos/add1.mp4",
  "/videos/pune_review.mp4",
  "/videos/young_entrepruners.mp4",
];

const CHRISTMAS = true;

function Bow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 40" className={className}>
      <path d="M32 22C20 4 4 4 4 14s16 12 28 8z" fill="#b91c1c" />
      <path d="M32 22C44 4 60 4 60 14S44 26 32 22z" fill="#9B1C1C" />
      <path d="M32 22L22 38l6-1 4-8zM32 22l10 16-6-1-4-8z" fill="#7f1d1d" />
      <circle cx="32" cy="21" r="5" fill="#D4AF37" stroke="#7f1d1d" strokeWidth="1" />
    </svg>
  );
}

function CardSnow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 48"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -left-1.5 -top-3 z-10 h-7 w-[calc(100%+0.75rem)] drop-shadow-[0_2px_3px_rgba(130,24,26,0.15)] md:-top-4 md:h-9"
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


export default function HappyClients() {
  return (
      <section
        className={
          CHRISTMAS
            ? "relative z-[5] [clip-path:inset(-4rem_0_0_0)] pt-16 pb-36 md:pt-24 md:pb-52 bg-gradient-to-b from-[#FDFAF6] to-[#FFF6E5]"
            : "overflow-hidden py-16 md:py-24 bg-[#FEFCF7]"
        }
      >

      {CHRISTMAS && (
        <>
          {/* 🍭 Section divider (top) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-3 z-[4] md:-top-5">
            <div
              className="h-3 border-b border-[#D4AF37]/70 shadow-[0_3px_8px_rgba(155,28,28,0.18)] md:h-4"
              style={{ background: "repeating-linear-gradient(45deg,#9B1C1C 0 12px,#ffffff 12px 24px)" }}
            />
            <div
              className="h-3 drop-shadow-[0_2px_2px_rgba(150,170,190,0.35)]"
              style={{ background: "radial-gradient(circle at 50% 0, #ffffff 0 9px, transparent 10px) 0 0 / 22px 100% repeat-x" }}
            />
          </div>
          {/* Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(45% 35% at 8% 30%, rgba(155,28,28,0.07), transparent 70%)," +
                "radial-gradient(45% 35% at 92% 60%, rgba(20,83,45,0.08), transparent 70%)",
            }}
          />

          {/* ❄ Snow layer */}
          <img src="/christmas/clients/bottom-snow.png" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-5 left-1/2 z-[1] h-20 w-[108%] max-w-none -translate-x-1/2 select-none object-fill md:-bottom-9 md:h-36" />

          {/* 🎞 Filmstrip */}
          <img src="/christmas/clients/filmstrip.png" alt="" aria-hidden="true" className="pointer-events-none absolute bottom-14 left-[12%] z-[1] hidden w-[32%] select-none [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_25%,black_45%,transparent_100%)] [mask-image:linear-gradient(to_right,transparent_0%,black_25%,black_45%,transparent_100%)] xl:block" />

          {/* 🎬 Clapperboard + Santa cap (ek hi image) */}
          <img
            src="/christmas/clients/clapper-santa.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-0 z-[2] hidden w-60 select-none lg:block xl:w-[24rem]"
          />

          {/* 🎁 Gifts + pine sprig (right) */}
          <div className="pointer-events-none absolute bottom-8 right-[3%] z-[2] hidden w-36 select-none lg:block xl:w-60">
            <img src="/christmas/clients/gifts.png" alt="" aria-hidden="true" className="w-full" />
            <img src="/christmas/clients/pine-branch.png" alt="" aria-hidden="true" className="absolute -bottom-1 -left-[30%] w-[60%] -scale-x-100" />
          </div>
        </>
      )}

      <div className={`relative z-10 mx-auto px-4 md:px-6 ${CHRISTMAS ? "max-w-[1600px] lg:flex lg:items-start lg:gap-6" : "max-w-7xl"}`}>

        {/* Heading */}
        <div className={`text-center mb-10 md:mb-14 ${CHRISTMAS ? "lg:w-[30%] lg:shrink-0 lg:text-left lg:mb-0 lg:-mt-4" : ""}`}>

          <p className={`font-semibold uppercase tracking-[0.3em] text-xs md:text-sm ${CHRISTMAS ? "flex items-center justify-center gap-3 text-[#14532D] lg:justify-start" : "text-[#82181A]"}`}>
            Client Stories
            {CHRISTMAS && <span className="hidden h-px w-16 bg-[#D4AF37] lg:block" />}
          </p>

          <h2 className={`whitespace-nowrap text-3xl md:text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold mt-2 md:mt-3 ${CHRISTMAS ? "font-elegant italic text-[#14532D]" : "text-[#82181A]"}`}>
            Happy{" "}
            <span className={CHRISTMAS ? "relative inline-block text-[#9B1C1C]" : ""}>
              Clients
              {CHRISTMAS && (
                <svg aria-hidden="true" viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
                  <path d="M2 9C40 3 120 2 198 7C150 7 90 9 40 13" fill="none" stroke="#D4AF37" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              )}
            </span>
          </h2>

          <p className={`mt-3 md:mt-4 max-w-2xl mx-auto text-sm md:text-base ${CHRISTMAS ? "text-gray-700 lg:mx-0 lg:max-w-xs" : "text-gray-500"}`}>
            Real experiences shared by salon professionals who trust our craftsmanship.
          </p>

        </div>

        {/* Videos - FIXED FOR MOBILE (Horizontal Swipe/Carousel) */}
        <div className={`flex md:grid md:grid-cols-3 gap-4 md:gap-8 overflow-x-auto snap-x snap-mandatory pb-6 md:pb-0 hide-scrollbar ${CHRISTMAS ? "relative pt-6 md:overflow-visible lg:mt-16 lg:min-w-0 lg:flex-1" : ""}`}>
          
          {videos.map((video, index) => (
            // Mobile par width 85% taaki next video ka thoda sa hissa dikhe (swipe hint)
            <div key={index} className={`w-[85%] md:w-auto flex-shrink-0 snap-center md:snap-align-none ${CHRISTMAS && index === 1 ? "md:mt-10" : ""}`}>
              <VideoCard video={video} index={index} />
            </div>
          ))}
          {CHRISTMAS && <CardSnow />}

        </div>

      </div>

      <style jsx>{`
        /* Hide scrollbar for a clean swipe experience on mobile */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}

function VideoCard({ video, index }: { video: string; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      const newMutedState = !isMuted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  const ringColor = CHRISTMAS ? "border-[#D4AF37]" : "border-[#82181A]";

  return (
    <div
      className={`
        relative
        rounded-2xl md:rounded-[24px]
        shadow-[0_10px_30px_rgba(0,0,0,0.08)] md:shadow-[0_15px_40px_rgba(0,0,0,0.08)]
        hover:-translate-y-1
        hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]
        transition-all
        duration-500
        ${CHRISTMAS ? "bg-white p-1.5 md:p-2 ring-1 ring-[#D4AF37]/60" : "bg-black overflow-hidden"}
      `}
    >
      {CHRISTMAS && <CardSnow />}

      {/* Video - Autoplay, Muted, Loop */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className={`w-full h-[320px] object-cover ${CHRISTMAS && index === 1 ? "md:h-[380px]" : "md:h-[420px]"} ${CHRISTMAS ? "rounded-xl md:rounded-[18px]" : ""}`}
      >
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Volume Toggle Button */}
      <button
        onClick={toggleMute}
        className={`
          absolute bottom-3 right-3 md:bottom-4 md:right-4
          w-10 h-10 md:w-12 md:h-12
          rounded-full
          bg-black/55
          backdrop-blur-sm
          border-2
          flex items-center justify-center
          hover:scale-110
          hover:bg-black/70
          transition-all duration-300
          ${ringColor}
        `}
      >
        {isMuted ? (
          // Muted icon
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 md:w-6 md:h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 003.69-1.81L18.73 21 20 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
          </svg>
        ) : (
          // Unmuted icon
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 md:w-6 md:h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
          </svg>
        )}
      </button>

    </div>
  );
}