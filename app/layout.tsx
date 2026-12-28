import type { Metadata, Viewport } from "next";
import { Albert_Sans, Archivo, Figtree, Marcellus, Rozha_One } from "next/font/google";
import "./globals.css";
import BagBar from "@/components/BagBar";
import BagSheet from "@/components/BagSheet";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Menu from "@/components/Menu";
import ScrollLine from "@/components/ScrollLine";
import Strip from "@/components/Strip";
import { CARD, SITE } from "@/lib/seo";
import { shop } from "@/lib/shop";

// Marcellus carries the same flared Roman capitals as the packs; Figtree does the reading.
const marcellus = Marcellus({ variable: "--font-marcellus", weight: "400", subsets: ["latin", "latin-ext"], display: "swap" });
// The hero has its own pair: Rozha One for the headline, Albert Sans for the rest.
const rozha = Rozha_One({ variable: "--font-rozha", weight: "400", subsets: ["latin"], display: "swap" });
const albert = Albert_Sans({ variable: "--font-albert", subsets: ["latin", "latin-ext"], display: "swap" });
const archivo = Archivo({ variable: "--font-archivo", axes: ["wdth"], subsets: ["latin", "latin-ext"], display: "swap" }); // the phone hero's big line
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin", "latin-ext"], display: "swap" });


export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "DÉ VEDA", template: "%s | DÉ VEDA" },
  description: shop.description,
  applicationName: shop.name,
  openGraph: { siteName: shop.name, locale: "en_IN", type: "website", images: [CARD] },
  twitter: { card: "summary_large_image", images: [CARD.url] },
  robots: { "max-image-preview": "large", "max-snippet": -1 }, // pages are indexable unless they say otherwise
  verification: { ...(shop.verify.google && { google: shop.verify.google }), ...(shop.verify.bing && { other: { "msvalidate.01": shop.verify.bing } }) },
};
export const viewport: Viewport = { themeColor: "#FAFAF8", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${marcellus.variable} ${figtree.variable} ${rozha.variable} ${albert.variable} ${archivo.variable}`}>
      <body>
        <a href="#main" className="btn btn-leaf fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <ScrollLine />
        <Strip />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BagBar />
        <BagSheet />
        <Menu />
      </body>
    </html>
  );
}
