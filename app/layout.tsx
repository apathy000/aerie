import type { Metadata } from "next";
import { photos } from "../lib/photos";
import localFont from "next/font/local";
import "./globals.css";
import { studioDescription } from "../lib/content";
import { isPublicSite, siteUrl } from "../lib/site";

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  display: "swap",
  variable: "--font-instrument-serif",
});

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "AERIE — Architecture & Interiors", template: "%s | AERIE" },
  description: studioDescription,
  robots: { index: isPublicSite, follow: isPublicSite },
  openGraph: { type: "website", siteName: "AERIE", images: [photos.aether.src] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
