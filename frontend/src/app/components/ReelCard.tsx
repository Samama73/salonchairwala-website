"use client";

import { useEffect, useRef, useState } from "react";

// Ek vertical salon video: mute me chalti hai, loop hoti hai, aur sirf tab
// play hoti hai jab screen par dikhti hai (taaki bohot saari videos hone par
// bhi page halka rahe). Neeche right me unmute button.
export default function ReelCard({
  video,
  name,
  area,
  what,
}: {
  video: string;
  name: string;
  area: string;
  what: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !muted;
    videoRef.current.muted = next;
    setMuted(next);
  };

  return (
    <figure className="snap-start shrink-0 w-[68vw] max-w-[280px] sm:w-[260px]">
      <div className="relative overflow-hidden rounded-lg bg-black aspect-[9/16]">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${name}, ${area}: salon furniture setup walkthrough`}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={video} type="video/mp4" />
        </video>
        <button
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-black/55 backdrop-blur-sm border-2 border-[#82181A] flex items-center justify-center hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-white"
        >
          {muted ? (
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
      <figcaption className="mt-4">
        <p className="font-elegant text-xl text-white leading-snug">{name}</p>
        <p className="text-[#B08D57] text-sm font-semibold mt-0.5">{area}</p>
        <p className="text-stone-300 text-sm mt-2 leading-relaxed">{what}</p>
      </figcaption>
    </figure>
  );
}