import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsapp from "../components/FloatingWhatsapp";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import type { FAQ } from "@/lib/faqData";
import PuneExperience from "./PuneExperience";


// ============ SEO METADATA ============
const TITLE = "Salon Furniture Manufacturer & Supplier in Pune";
const DESCRIPTION =
  "Salon Chair Wala manufactures and delivers salon chairs, shampoo units, manicure & pedicure stations and facial beds across Pune & PCMC. Plan your salon setup online, get custom colours and a direct factory quote.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.salonchairwala.com/salon-furniture-pune/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.salonchairwala.com/salon-furniture-pune/",
    images: ["/products/goldencombo.webp"],
  },
};

// ============ PUNE-SPECIFIC FAQS ============
const puneFaqs: FAQ[] = [
  {
    question: "Do you deliver salon furniture across Pune and Pimpri-Chinchwad?",
    answer:
      "Yes. We deliver across Pune including Koregaon Park, Kalyani Nagar, Viman Nagar, Baner, Aundh, Kothrud, Hinjewadi, Wakad, Hadapsar, Camp, Deccan and Pimpri-Chinchwad.",
  },
  {
    question: "Are you a salon furniture manufacturer or a dealer in Pune?",
    answer:
      "Salon Chair Wala is a manufacturer, so you buy directly from us instead of through a middleman. We ship to Pune and can customise colours and upholstery to your salon's theme.",
  },
  {
    question: "I'm opening a new salon in Pune. Where do I start?",
    answer:
      "Use the salon planner on this page to get a rough setup and budget, then send it to us on WhatsApp. We'll refine it with your salon size and interior theme and give you a single bulk quote with a delivery timeline to Pune.",
  },
  {
    question: "What's the order-to-delivery timeline for Pune?",
    answer:
      "Stock items typically arrive within 7-10 business days. If you've asked for a custom colour or fabric, it takes 30-35 business days to manufacture before dispatch, depending on quantity.",
  },
  {
    question: "Can I match the furniture to my salon's colour theme?",
    answer:
      "Yes, this is one of our most requested customisations. Send your interior colour palette or reference photos on WhatsApp and we'll manufacture the upholstery and base finish to match.",
  },
  {
    question: "Can I mix different types of furniture in one order?",
    answer:
      "Absolutely. Many Pune salons order styling chairs, shampoo units, facial beds and trolleys together. Everything goes into one quote and one delivery plan.",
  },
  {
    question: "What if a part breaks after installation?",
    answer:
      "Structural components like the hydraulic base and frame are covered under manufacturer warranty. Contact our support team with your order details and we'll arrange genuine spare parts.",
  },
  {
    question: "Can I see the furniture before ordering in bulk?",
    answer:
      "We share detailed photos, videos and dimensions of every product on WhatsApp before you order. For large bulk orders, we can also arrange sample pieces on request.",
  },
];

export default function SalonFurniturePunePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: puneFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Salon furniture manufacturing and supply in Pune",
    serviceType: "Salon furniture manufacturing and supply",
    provider: {
      "@type": "Organization",
      name: "Salon Chair Wala",
      url: "https://www.salonchairwala.com",
    },
    areaServed: { "@type": "City", name: "Pune" },
    description: DESCRIPTION,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.salonchairwala.com" },
          {
            name: "Salon Furniture Pune",
            url: "https://www.salonchairwala.com/salon-furniture-pune/",
          },
        ]}
      />

      <Navbar />
      <PuneExperience faqs={puneFaqs} />
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}