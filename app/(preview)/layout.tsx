import type { Metadata } from "next";
import "../components/page-push.css";
import "./v2/v2.css";
import PagePushTransition from "../components/PagePushTransition";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="v2-body">
        <PagePushTransition />
        {children}
      </body>
    </html>
  );
}
