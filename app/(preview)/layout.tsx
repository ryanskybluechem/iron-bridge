import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "../components/page-push.css";
import "./v2/v2.css";
import PagePushTransition from "../components/PagePushTransition";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-v2-sans",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ironbridgesolution.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Iron Bridge Solutions — v2 Preview",
  description: "Unindexed design preview for Iron Bridge Solutions.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function PreviewRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={interTight.variable}>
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
      </head>
      <body className="v2-body">
        <PagePushTransition />
        {children}
      </body>
    </html>
  );
}
