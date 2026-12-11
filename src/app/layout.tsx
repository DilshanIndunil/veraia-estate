import type { Metadata } from "next";
import React from "react";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/brand";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://veraia-estate.vercel.app"),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline}`,
    template: `%s — ${BRAND.name}`,
  },
  description:
    "Where quiet luxury meets open skies. A serene limestone hilltop retreat in the Kandy Highlands of Sri Lanka shaped by natural light, timeless suites, seasonal tables, and restorative stillness.",
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "A considered retreat on Hanthana Ridge in Kandy Highlands, Sri Lanka — sunlit suites, harvest-led dining, travertine thermal rituals, and open mountain skies.",
    images: [
      {
        url: "/images/hero-estate.jpg",
        width: 1600,
        height: 900,
        alt: "Veraia limestone hilltop pavilion overlooking misty Kandy Highlands tea ridges",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Quiet Luxury Hilltop Estate`,
    description:
      "Where quiet luxury meets open skies in the Kandy Highlands of Sri Lanka.",
    images: ["/images/hero-estate.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
