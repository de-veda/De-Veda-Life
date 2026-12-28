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
import Soon from "@/components/Soon";
import Warm from "@/components/Warm";
import { CARD, SITE } from "@/lib/seo";
import { shop } from "@/lib/shop";
import shots from "@/lib/shots.json";

// These are the full fonts. The small copies the pages really use are at the top of globals.css.
// Marcellus carries the same flared Roman capitals as the packs; Figtree does the reading.
const marcellus = Marcellus({ variable: "--font-marcellus", weight: "400", display: "swap", preload: false });
// The hero has its own pair: Rozha One for the headline, Albert Sans for the rest.
const rozha = Rozha_One({ variable: "--font-rozha", weight: "400", display: "swap", preload: false });
const albert = Albert_Sans({ variable: "--font-albert", display: "swap", preload: false });
const archivo = Archivo({ variable: "--font-archivo", axes: ["wdth"], display: "swap", preload: false }); // the phone hero's big line
const figtree = Figtree({ variable: "--font-figtree", display: "swap", preload: false });

/** The fonts each screen size opens with, asked for early. */
const FONTS = [
  ["archivo-efe72838", "(max-width: 639.98px)"],
  ["albert-8d5d664f", "(max-width: 639.98px)"],
  ["figtree-eddba2ef", "(min-width: 640px)"],
  ["marcellus-9161d937", "(min-width: 640px)"],
];
/** The big picture of each product page on phones. */
const SHOTS = Object.fromEntries(Object.entries(shots).map(([slug, x]) => [slug, x.src]));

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
        {FONTS.map(([name, media]) => (
          <link key={name} rel="preload" as="font" type="font/woff2" href={`/fonts/${name}.woff2`} media={media} crossOrigin="anonymous" />
        ))}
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
        {!shop.ordersLive && <Soon />}
        <Warm shots={SHOTS} />
      </body>
    </html>
  );
}
