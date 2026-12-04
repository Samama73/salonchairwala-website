import Link from "next/link";

// 🎄 Christmas ON/OFF switch. Christmas ke baad bas false kar dena.
const CHRISTMAS = true;
const IMG = "/christmas/categories";

export default function Footer() {
  return (
    <footer
      id="contact"
      className={`text-white relative ${
        CHRISTMAS
          ? "overflow-hidden bg-[#0f3d22] pt-24 pb-44 md:pt-28 md:pb-52 [&_.text-gray-400]:text-[#F3E6C8] [&_.text-gray-500]:text-[#E8D9B0] [&_.text-gray-700]:text-[#D4AF37]/60 [&_.border-gray-800]:border-[#D4AF37]/30"
          : "bg-black py-16"
      }`}
    >
      <div className="absolute top-0 left-0 right-0 z-[4] h-1.5 flex">
        <div className={`flex-1 ${CHRISTMAS ? "bg-[#9B1C1C]" : "bg-[#FF9933]"}`} />
        <div className={`flex-1 ${CHRISTMAS ? "bg-[#D4AF37]" : "bg-white"}`} />
        <div className={`flex-1 ${CHRISTMAS ? "bg-[#14532D]" : "bg-[#138808]"}`} />
      </div>

      {CHRISTMAS && (
        <>
          {/* Halka gold glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(60% 45% at 50% 0%, rgba(212,175,55,0.12), transparent 70%)" }}
          />

          {/* Upar se latakti snow edge (Pan-India section se melt) */}
          <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-1.5 z-[3] h-8 w-full md:h-12">
            <path
              d="M0 0H1440V28C1380 52 1320 20 1260 36S1140 56 1080 30 960 14 900 34 780 58 720 32 600 12 540 34 420 56 360 30 240 16 180 36 60 52 0 28Z"
              fill="#FFF6E5"
            />
          </svg>

          {/* Garlands (upar ke corners, sirf md+) */}
          <img src={`${IMG}/garland-left.png`} alt="" aria-hidden="true" className="pointer-events-none absolute left-0 top-1.5 z-[5] hidden w-[26%] select-none md:block" />
          <img src={`${IMG}/garland-right.png`} alt="" aria-hidden="true" className="pointer-events-none absolute right-0 top-1.5 z-[5] hidden w-[26%] select-none md:block" />

          {/* Snow (neeche) */}
          <img src={`${IMG}/snow.png`} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 z-[1] w-full select-none" />

          {/* Gifts (neeche ke corners) */}
          <img src={`${IMG}/gifts-left.png`} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 z-[2] w-[28%] select-none md:w-[20%]" />
          <img src={`${IMG}/gifts-right.png`} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 z-[2] w-[28%] select-none md:w-[19.8%]" />
        </>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Company Info */}
          <div>
            <h2 className={`text-3xl font-bold tracking-tight ${CHRISTMAS ? "text-[#F5D98A]" : ""}`}>
              Salon Chair Wala
            </h2>

            <p className="text-gray-400 mt-2">
              A Division of Redwal Furniture OPC Pvt Ltd.
            </p>

            <p className="text-gray-400 mt-6 leading-relaxed">
              We specialize in manufacturing and supplying premium salon furniture,
              designed with precision engineering, durability, and modern aesthetics
              for professional salon environments.
            </p>
          </div>

          {/* Leadership */}
          <div>
            <h3 className={`text-xl font-semibold mb-4 ${CHRISTMAS ? "text-[#F5D98A]" : ""}`}>
              Leadership
            </h3>

            <p className="text-gray-400">
              <span className="text-white font-medium">Founder:</span> ARVIND REDWAL
            </p>

            <p className="text-gray-400 mt-2">
              <span className="text-white font-medium">Co-Founder:</span> DINESH REDWAL
            </p>

            <p className="text-gray-500 italic mt-6 leading-relaxed">
              &quot;Our focus is to deliver functional, durable, and design-driven furniture solutions
              that enhance the professional salon experience.&quot;
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`text-xl font-semibold mb-4 ${CHRISTMAS ? "text-[#F5D98A]" : ""}`}>
              Contact Information
            </h3>

            <p className="text-gray-400">
              📍 206, F4 Building,
            </p>

            <p className="text-gray-400">
              Bhumi World, Kalyan Bypass
            </p>

            <p className="text-gray-400 mt-4">
              📞 +91 94038 90310
            </p>

            <p className="text-gray-400">
              ✉️ redwalenterprises@gmail.com
            </p>
          </div>

        </div>

        {/* Policy Links */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-gray-400 text-sm">
          <Link href="/about" className="hover:text-white hover:underline">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-white hover:underline">
            Contact
          </Link>
          <Link href="/return-refund-policy" className="hover:text-white hover:underline">
            Return &amp; Refund Policy
          </Link>
          <Link href="/return-refund-policy/terms-and-conditions" className="hover:text-white hover:underline">
            Terms &amp; Conditions
          </Link>
          <Link href="/privacy-policy" className="hover:text-white hover:underline">
            Privacy Policy
          </Link>
          <Link href="/shipping-policy" className="hover:text-white hover:underline">
            Shipping Policy
          </Link>
        </div>

        {/* Locations Served */}
        <div className="border-t border-gray-800 mt-6 pt-6 flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-gray-400 text-sm">
          <span className="text-gray-500 uppercase tracking-wide text-xs mr-1">
            We Deliver To:
          </span>
          <Link href="/salon-furniture-mumbai" className="hover:text-white hover:underline">
            Salon Furniture in Mumbai
          </Link>
          <span className="text-gray-700">|</span>
          <Link href="/salon-furniture-bangalore" className="hover:text-white hover:underline">
            Salon Furniture in Bangalore
          </Link>
          <span className="text-gray-700">|</span>
          <Link href="/salon-furniture-hyderabad" className="hover:text-white hover:underline">
            Salon Furniture in Hyderabad
          </Link>
          <span className="text-gray-700">|</span>
          <Link href="/salon-furniture-kerala" className="hover:text-white hover:underline">
            Salon Furniture in Kerala
          </Link>
          <span className="text-gray-700">|</span>
          <Link href="/salon-furniture-pune" className="hover:text-white hover:underline">
            Salon Furniture in Pune
          </Link>
        </div>

        {CHRISTMAS && (
          <div className="mt-8 flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F5D98A]">
            <span aria-hidden="true">✦</span>
            Merry Christmas &amp; Happy New Year
            <span aria-hidden="true">✦</span>
          </div>
        )}

        {/* Bottom */}
        <div className="mt-6 pt-6 text-center text-gray-500 text-sm">
          © 2026 Salon Chair Wala. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}