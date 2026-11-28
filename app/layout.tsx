import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { seo, shareImage, siteName, siteUrl, social } from "@/lib/site";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Social image is configured in lib/site.ts; omitted until the final one exists.
const shareImages = shareImage
  ? [{ url: shareImage.path, width: shareImage.width, height: shareImage.height, alt: shareImage.alt }]
  : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    title: social.title,
    description: social.description,
    url: `${siteUrl}/`,
    siteName,
    images: shareImages,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: shareImage ? "summary_large_image" : "summary",
    title: social.title,
    description: social.description,
    images: shareImages?.map((image) => image.url),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
