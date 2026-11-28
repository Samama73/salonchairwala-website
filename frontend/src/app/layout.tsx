import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WhatsappPopupProvider } from "@/context/WhatsappPopupContext";
import JsonLd from '@/components/JsonLd'
import ChatBot from "./components/ChatBot";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-poppins",
    display: "swap",
  });

const playfair = Playfair_Display({
   subsets: ["latin"],
   weight: ["400", "500", "600", "700"],
   variable: "--font-playfair",
   display: "swap",
 });

export const metadata: Metadata = {
  title: {
    default: "Salon Furniture Manufacturer & Supplier in India | Salon Chair Wala",
    template: "%s | Salon Chair Wala",
  },
  description:
    "Salon Chair Wala (Redwal Furniture OPC Pvt Ltd.) is a leading salon furniture manufacturer in India, offering premium salon chairs, shampoo chairs, manicure & pedicure stations, facial beds and salon furnishings with pan-India delivery to Mumbai, Pune, Bangalore, Hyderabad and beyond.",
   metadataBase: new URL("https://www.salonchairwala.com"),
    openGraph: {
      type: "website",
      siteName: "Salon Chair Wala",
      locale: "en_IN",
      url: "https://www.salonchairwala.com/",
      images: [
        {
          url: "/products/goldencombo.webp",
          width: 1376,
          height: 768,
          alt: "Salon Chair Wala - salon chairs, shampoo units and complete salon setups",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
    },
  };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${poppins.variable} ${playfair.variable}`} suppressHydrationWarning> 
      <head>
        <meta name="google-site-verification" content="ufVt9OgKY_OQx9EueCnK2PPJiJ0aZbIAZ1cRzO6Onro" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        {/* Google Analytics (GA4) Tracking Code */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-31V2J2933J"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-31V2J2933J');
          `}
        </Script>

        <Script id="whatsapp-click-tracking" strategy="afterInteractive">
          {`
            document.addEventListener('click', function (e) {
              var link = e.target.closest && e.target.closest('a');
              if (!link || !link.href) return;
              if (
                link.href.indexOf('wa.me') === -1 &&
                link.href.indexOf('api.whatsapp.com') === -1 &&
                link.href.indexOf('web.whatsapp.com') === -1
              ) return;
              if (window.gtag) {
                window.gtag('event', 'whatsapp_click', {
                  event_category: 'Engagement',
                  event_label: 'WhatsApp Link',
                  page_path: window.location.pathname,
                  link_url: link.href,
                  transport_type: 'beacon'
                });
              }
            }, true);
          `}
        </Script>
        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '747381911460735');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://www.facebook.com/tr?id=747381911460735&ev=PageView&noscript=1"
          />
        </noscript>
        {/* End Meta Pixel Code */}
        <JsonLd />
        {/* CART PROVIDER (GLOBAL STATE FIXED) */}
        <CartProvider>
          <WhatsappPopupProvider>
            {children}
            <ChatBot />
          </WhatsappPopupProvider>
        </CartProvider>
      </body>
    </html>
  );
}
 
