import type { Metadata } from "next";
import Script from "next/script";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "../components/page-push.css";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import GridPointer from "./components/GridPointer";
import PagePushTransition from "../components/PagePushTransition";
import { OG_IMAGE_URL, SITE_NAME, SITE_URL } from "./lib/seo";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-inter-tight",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Iron Bridge Solutions | Proactive Tax Strategy for Business Owners",
    template: "%s | Iron Bridge Solutions",
  },
  description:
    "Know what you owe while you can still change it. Iron Bridge Solutions in Ogden, Utah builds forward tax projections before December 31 and models real estate, 1031 DST, entity, energy, and M&A strategies for business owners nationwide.",
  keywords: [
    "proactive tax strategy",
    "forward tax projection",
    "business owner tax planning",
    "tax strategist Ogden Utah",
    "Utah tax strategy firm",
    "cost segregation study",
    "1031 exchange DST",
    "S-Corp reasonable compensation",
    "M&A tax planning",
    "fractional CFO tax strategy",
  ],
  authors: [
    { name: "David Young, MBA", url: `${SITE_URL}/team#david-young` },
    { name: "David Edwards, MBA", url: `${SITE_URL}/team#david-edwards` },
  ],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    title: "Iron Bridge Solutions | Proactive Tax Strategy for Business Owners",
    description:
      "Know what you owe while you can still change it. Forward tax projections and multi-layer tax strategy executed before December 31.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Iron Bridge Solutions — Proactive Tax Strategy & Forward Projections for Business Owners",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Iron Bridge Solutions | Proactive Tax Strategy for Business Owners",
    description:
      "Know what you owe while you can still change it. Forward tax projections and multi-layer tax strategy executed before December 31.",
    images: [OG_IMAGE_URL],
  },
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/hero-golden-gate.webp"
          media="(min-width: 769px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/hero-golden-gate-mobile.webp"
          media="(max-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs.txt — Iron Bridge Solutions Summary"
          href="/llms.txt"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Iron Bridge Solutions — Tax Strategy & CFO Insights"
          href="/feed.xml"
        />
      </head>
      <body>
        {/* Google Tag Manager (afterInteractive — non-blocking for LCP/FCP) */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K6PZMFGW');`}
        </Script>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K6PZMFGW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <PagePushTransition />
        <SmoothScroll />
        <GridPointer />
        {children}
      </body>
    </html>
  );
}
