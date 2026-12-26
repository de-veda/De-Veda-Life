import type { Metadata, Viewport } from "next";
import { Figtree, Marcellus } from "next/font/google";
import "./globals.css";
import BagBar from "@/components/BagBar";
import BagSheet from "@/components/BagSheet";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { shop } from "@/lib/shop";

// Marcellus carries the same flared Roman capitals as the packs; Figtree does the reading.
const marcellus = Marcellus({ variable: "--font-marcellus", weight: "400", subsets: ["latin", "latin-ext"], display: "swap" });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin", "latin-ext"], display: "swap" });

const host = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3400");
const title = "Dé Veda: Ayurvedic juice, shilajit and hair oil";

export const metadata: Metadata = {
  metadataBase: new URL(host),
  title: { default: title, template: "%s | Dé Veda" },
  description: shop.description,
  openGraph: { title, description: shop.description, siteName: shop.name, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#FAFAF8", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${marcellus.variable} ${figtree.variable}`}>
      <body>
        <a href="#main" className="btn btn-leaf fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BagBar />
        <BagSheet />
      </body>
    </html>
  );
}
