import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsapp from "../components/FloatingWhatsapp";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FAQAccordion from "../components/FAQAccordion";
import ReelCard from "../components/ReelCard";
import { categoryList, categoryInfo, slugifyCategory } from "@/lib/productData";

// ============ SEO METADATA ============
export const metadata: Metadata = {
  title: "Salon Furniture Manufacturer in Mumbai",
  description:
    "Salon chairs, shampoo units, facial beds and pedicure chairs made in our Kalyan factory and delivered across Mumbai. Visit the showroom or WhatsApp us.",
  alternates: {
    canonical: "https://www.salonchairwala.com/salon-furniture-mumbai/",
  },
  openGraph: {
    title: "Salon Furniture Manufacturer in Mumbai",
    description:
      "Made in our Kalyan factory, delivered across Mumbai. Salon chairs, shampoo units, facial beds, custom colors and warranty.",
    url: "https://www.salonchairwala.com/salon-furniture-mumbai/",
    images: ["/products/bubbly.webp"],
  },
};

// ============ MUMBAI INSTALLATIONS ============
// Nayi video add karne ke liye bas ek block yahan copy karo.
// Files: public/videos/<slug>.mp4 aur public/videos/<slug>.jpg (thumbnail, sirf Google schema ke liye)
const installs = [
  {
    slug: "meraki-salon-goregaon",
    name: "Meraki Salon",
    area: "Goregaon",
    what: "Salon chairs, shampoo units and pedicure stations",
    uploadDate: "2026-11-19",
  },
  {
    slug: "smitz-salon-mulund",
    name: "Smitz Salon",
    area: "Mulund",
    what: "Salon chairs, shampoo units and a treatment room",
    uploadDate: "2026-11-19",
  },
  {
    slug: "edvara-salon-kandivali",
    name: "Edvara Salon",
    area: "Kandivali",
    what: "Salon chairs, pedicure stations and shampoo units",
    uploadDate: "2026-11-19",
  },
  {
    slug: "pastel-and-curls-thane",
    name: "Pastel & Curls",
    area: "Thane",
    what: "Salon chairs, styling stations and shampoo units",
    uploadDate: "2026-11-19",
  },
];

// ============ FAQS ============
const mumbaiFaqs = [
  {
    question: "Where is your showroom and can I visit from Mumbai?",
    answer:
      "Our showroom and manufacturing unit are at 206, F4 Building, Bhumi World, Bhiwandi-Kalyan Bypass, Kalyan, within the Mumbai Metropolitan Region. You can visit to see and try the chairs, shampoo units and facial beds in person before ordering.",
  },
  {
    question: "Do you deliver salon furniture across Mumbai?",
    answer:
      "Yes. We have delivered salon furniture to salons all over Mumbai. Since our factory is in Kalyan, deliveries within the Mumbai region are quicker than outstation orders.",
  },
  {
    question: "Can I get salon furniture in custom colors for my Mumbai salon?",
    answer:
      "Yes, every product can be made in custom colors and upholstery to match your salon's interior. Custom orders take 30-35 business days to manufacture. Share your color or fabric choice on WhatsApp.",
  },
  {
    question: "Do you offer bulk pricing for new salon setups in Mumbai?",
    answer:
      "Yes. If you are opening a new salon or setting up multiple stations, we offer special bulk pricing. Send your requirement on WhatsApp for a custom quote.",
  },
  {
    question: "Is there a warranty on the furniture?",
    answer:
      "Every product comes with a manufacturer warranty covering the hydraulic base, frame and structural components against manufacturing defects, along with after-sales support for genuine spare parts.",
  },
];

const steps = [
  {
    title: "Tell us what you need",
    text: "Message us on WhatsApp, or visit the showroom with your salon layout.",
  },
  {
    title: "Pick the finish",
    text: "Choose colors and upholstery to match your interior.",
  },
  {
    title: "We build it in Kalyan",
    text: "Custom-color orders take 30-35 business days to manufacture.",
  },
  {
    title: "It reaches your salon",
    text: "We deliver across Mumbai and guide you through installation.",
  },
];

const WHATSAPP_NUMBER = "919403890310";
const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi, I'm looking for salon furniture in Mumbai. Please share details and pricing."
)}`;
const directionsHref =
  "https://www.google.com/maps/search/?api=1&query=Bhumi+World+Bhiwandi+Kalyan+Bypass+Kalyan";

export default function SalonFurnitureMumbaiPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mumbaiFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const videoSchemas = installs.map((item) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${item.name} ${item.area}: Salon Furniture Setup by Salon Chair Wala`,
    description: `Walkthrough of the salon furniture installed by Salon Chair Wala at ${item.name} in ${item.area}, Mumbai: ${item.what.toLowerCase()}.`,
    thumbnailUrl: [`https://www.salonchairwala.com/videos/${item.slug}.jpg`],
    uploadDate: item.uploadDate,
    contentUrl: `https://www.salonchairwala.com/videos/${item.slug}.mp4`,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {videoSchemas.map((schema) => (
        <script
          key={schema.contentUrl}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.salonchairwala.com/" },
          {
            name: "Salon Furniture Mumbai",
            url: "https://www.salonchairwala.com/salon-furniture-mumbai/",
          },
        ]}
      />

      <Navbar />

      <main className="font-sans">
        {/* 1. HERO: sirf headline, ek line aur do actions */}
        <section className="bg-white pt-20 pb-14 sm:pt-28 sm:pb-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="font-elegant font-black text-gray-950 text-4xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl mx-auto text-balance">
              Salon Furniture Manufacturer in Mumbai
            </h1>
            <p className="mt-6 text-base sm:text-xl text-gray-600 md:whitespace-nowrap leading-relaxed">
              Made in our own Kalyan factory. Delivered to salons across Mumbai.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#82181A] text-white py-3.5 px-8 rounded-lg font-bold text-lg shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82181A]"
              >
                Get a quote on WhatsApp
              </a>
              <a
                href="#showroom"
                className="text-gray-950 font-semibold underline underline-offset-4 decoration-2 decoration-[#82181A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82181A]"
              >
                Visit the showroom
              </a>
            </div>
          </div>
        </section>

        {/* 2. REEL WALL: asli Mumbai salons ki videos */}
        <section id="installs" className="bg-[#2A0B0D] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="font-elegant font-black text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight sm:whitespace-nowrap">
              Salons we have set up in Mumbai
            </h2>
            <div className="mt-10 -mx-6 px-6 flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*:first-child]:ml-auto [&>*:last-child]:mr-auto">
              {installs.map((item) => (
                <ReelCard
                  key={item.slug}
                  video={`/videos/${item.slug}.mp4`}
                  name={item.name}
                  area={item.area}
                  what={item.what}
                />
              ))}
            </div>
            {installs.length > 1 && (
              <p className="mt-2 text-stone-400 text-sm">Swipe to see more salons.</p>
            )}
          </div>
        </section>

        {/* 3. PRODUCTS: index list */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-elegant font-black text-gray-950 text-3xl sm:text-5xl max-w-2xl leading-tight">
              What we make
            </h2>
            <ul className="mt-10 border-b border-gray-200">
              {categoryList.map((category) => (
                <li key={category} className="border-t border-gray-200">
                  <Link
                    href={`/categories/${slugifyCategory(category)}`}
                    className="group flex items-baseline justify-between gap-6 py-6 sm:py-7 transition-all duration-300 hover:bg-slate-50 hover:pl-4 focus-visible:outline-2 focus-visible:outline-[#82181A]"
                  >
                    <span className="font-elegant font-bold text-gray-950 text-2xl sm:text-4xl group-hover:text-[#82181A] transition-colors">
                      {category}
                    </span>
                    <span className="hidden sm:block text-gray-500 text-sm max-w-xs text-right leading-relaxed">
                      {categoryInfo[category].tagline}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. PROCESS: asli sequence */}
        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-elegant font-black text-gray-950 text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight sm:whitespace-nowrap">
              From first message to your salon floor
            </h2>
            <ol className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-10">
              {steps.map((step, i) => (
                <li key={step.title} className="border-t-2 border-[#82181A] pt-5">
                  <span className="font-elegant text-5xl font-black text-[#B08D57] leading-none">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-bold text-gray-950 text-lg">{step.title}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* TESTIMONIAL: yahan customer ka review aayega */}

        {/* 5. FAQs */}
        <FAQAccordion faqs={mumbaiFaqs} />

        {/* 6. SHOWROOM + CTA */}
        <section id="showroom" className="bg-[#82181A] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <h2 className="font-elegant font-black text-white text-3xl sm:text-5xl leading-tight max-w-xl">
                Sit in the chairs before you order
              </h2>
              <p className="mt-5 text-red-100 text-lg max-w-lg leading-relaxed">
                Our Kalyan showroom has the chairs, shampoo units and facial
                beds set up to try.
              </p>
              <address className="mt-6 not-italic text-white font-semibold leading-relaxed">
                206, F4 Building, Bhumi World,
                <br />
                Bhiwandi-Kalyan Bypass, Kalyan, Maharashtra
              </address>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#82181A] py-3.5 px-8 rounded-lg font-bold text-lg text-center shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get directions
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold underline underline-offset-4 decoration-2 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Or message us on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
