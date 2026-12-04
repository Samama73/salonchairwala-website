"use client";

const testimonials = [
  {
    name: "Heaven Salon",
    city: "Mumbai",
    image: "/testimonials/heaven.webp",
    review: "Outstanding quality and elegant designs. The furniture completely transformed our salon.",
  },
  {
    name: "Trimx",
    city: "Kerala",
    image: "/testimonials/trimx.webp",
    review: "Professional service and excellent product quality. Highly recommended.",
  },
  {
    name: "Priyanka",
    city: "Hyderabad",
    image: "/testimonials/priyanka.webp",
    review: "Premium products at competitive prices. Our clients love the new look.",
  },
];

// 🎄 Christmas ON/OFF switch. Christmas ke baad bas false kar dena.
const CHRISTMAS = true;

function HollyCorner({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={`pointer-events-none absolute h-9 w-9 md:h-11 md:w-11 ${className}`}>
      <path d="M2 20C2 10 10 2 20 2c0 9-7 17-18 18z" fill="#166534" />
      <path d="M10 28C10 18 18 10 28 10c0 9-7 17-18 18z" fill="#14532D" />
      <circle cx="9" cy="11" r="3" fill="#b91c1c" />
      <circle cx="14.5" cy="15.5" r="3" fill="#9B1C1C" />
      <circle cx="8" cy="17" r="3" fill="#dc2626" />
    </svg>
  );
}

function WreathAvatar({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto mb-6 h-28 w-28 md:h-44 md:w-44">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {Array.from({ length: 18 }).map((_, i) => (
          <ellipse
            key={`l${i}`}
            cx="50"
            cy="9"
            rx="3.4"
            ry="7.5"
            fill={i % 2 === 0 ? "#166534" : "#14532D"}
            transform={`rotate(${i * 20} 50 50)`}
          />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <circle
            key={`b${i}`}
            cx="50"
            cy="8"
            r="2.6"
            fill={i % 3 === 0 ? "#D4AF37" : "#b91c1c"}
            transform={`rotate(${i * 40 + 10} 50 50)`}
          />
        ))}
      </svg>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute left-[12%] top-[12%] h-[76%] w-[76%] rounded-full border-2 border-[#D4AF37] object-cover shadow-lg"
      />
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className={`overflow-hidden ${
        CHRISTMAS
          ? "relative py-16 md:py-24 bg-gradient-to-b from-[#FDFAF6] to-[#FFF6E5]"
          : "py-16 md:py-24 bg-[#FEFCF7]"
      }`}
    >
      {CHRISTMAS && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 14% 20%, rgba(212,175,55,0.5) 0 2px, transparent 3px)," +
              "radial-gradient(circle at 28% 78%, rgba(212,175,55,0.4) 0 2px, transparent 3px)," +
              "radial-gradient(circle at 46% 12%, rgba(212,175,55,0.45) 0 2px, transparent 3px)," +
              "radial-gradient(circle at 72% 84%, rgba(212,175,55,0.5) 0 2px, transparent 3px)," +
              "radial-gradient(circle at 88% 26%, rgba(212,175,55,0.45) 0 2px, transparent 3px)," +
              "radial-gradient(45% 35% at 8% 25%, rgba(155,28,28,0.07), transparent 70%)," +
              "radial-gradient(45% 35% at 92% 70%, rgba(20,83,45,0.08), transparent 70%)",
          }}
        />
      )}

      {CHRISTMAS && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[4]">
          {/* Green ribbon + gold lattice */}
          <div
            className="h-3.5 border-y-2 border-[#D4AF37] bg-[#14532D] shadow-[0_3px_8px_rgba(20,83,45,0.35)] md:h-4"
            style={{
              backgroundImage:
                "linear-gradient(45deg, transparent 42%, rgba(212,175,55,0.85) 42% 58%, transparent 58%)," +
                "linear-gradient(-45deg, transparent 42%, rgba(212,175,55,0.85) 42% 58%, transparent 58%)",
              backgroundSize: "14px 14px",
            }}
          />
          {/* Neeche halka red glow cream mein ghulta hua */}
          <div className="h-8 bg-gradient-to-b from-[#9B1C1C]/15 to-transparent md:h-12" />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-16">
          <p className={`font-semibold uppercase tracking-[0.2em] text-xs md:text-sm ${CHRISTMAS ? "flex items-center justify-center gap-3 text-[#14532D]" : "text-red-900"}`}>
            {CHRISTMAS && <span aria-hidden="true" className="text-[#D4AF37]">✦</span>}
            Testimonials
            {CHRISTMAS && <span aria-hidden="true" className="text-[#D4AF37]">✦</span>}
          </p>
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mt-3 md:mt-4 font-elegant ${CHRISTMAS ? "text-[#14532D]" : ""}`}>
            Trusted By Salon Professionals
          </h2>
          {CHRISTMAS && (
            <div aria-hidden="true" className="mt-4 flex items-center justify-center gap-3">
              <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#D4AF37] md:w-44" />
              <span className="text-sm text-[#9B1C1C]">◆</span>
              <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#D4AF37] md:w-44" />
            </div>
          )}
        </div>

        {/* Testimonial Cards - Horizontal Swipe for Mobile */}
        <div className={`flex md:grid md:grid-cols-3 gap-4 md:gap-8 overflow-x-auto snap-x snap-mandatory pb-6 md:pb-0 hide-scrollbar ${CHRISTMAS ? "pt-2 md:overflow-visible" : ""}`}>

          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className={`relative w-[85%] md:w-auto flex-shrink-0 snap-center p-6 md:p-10 rounded-2xl transition-all duration-300 text-center ${
                CHRISTMAS
                  ? "bg-gradient-to-b from-white to-[#FFF6E5] border-2 border-[#D4AF37]/60 shadow-[0_10px_30px_rgba(155,28,28,0.10)] hover:-translate-y-2 hover:shadow-[0_20px_44px_rgba(155,28,28,0.18)] md:rounded-3xl"
                  : "bg-gray-50 shadow-sm hover:shadow-xl"
              }`}
            >
              {CHRISTMAS && (
                <>
                  <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-[#D4AF37]/50 md:rounded-[1.25rem]" />
                  <HollyCorner className="left-2 top-2" />
                  <HollyCorner className="bottom-2 right-2 rotate-180" />
                </>
              )}

              {/* Image */}
              {CHRISTMAS ? (
                <WreathAvatar src={testimonial.image} alt={testimonial.name} />
              ) : (
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  loading="lazy"
                  className="w-24 h-24 md:w-36 md:h-36 rounded-full object-cover border-4 border-red-200 shadow-lg mx-auto mb-6"
                />
              )}

              {/* Review */}
              <p className="text-gray-600 mb-6 italic text-sm md:text-base">
                &quot;{testimonial.review}&quot;
              </p>

              {CHRISTMAS && (
                <div aria-hidden="true" className="mx-auto mb-4 flex items-center justify-center gap-2">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                  <span className="text-xs text-[#D4AF37]">✦</span>
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
                </div>
              )}

              {/* Name & City */}
              <h3 className={`font-bold text-base md:text-lg ${CHRISTMAS ? "text-[#14532D]" : ""}`}>
                {testimonial.name}
              </h3>
              <p className={`text-xs md:text-sm ${CHRISTMAS ? "text-[#9B1C1C]" : "text-gray-500"}`}>
                {testimonial.city}
              </p>
            </div>
          ))}

        </div>

      </div>

      {/* Safe Styles for Horizontal Scroll */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}