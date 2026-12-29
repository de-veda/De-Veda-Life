import type { Metadata } from "next";
import { packs, products, type Product } from "@/lib/products";
import { shop } from "@/lib/shop";

/** The one address search engines should know. The bare domain and the vercel.app address both redirect here. */
export const SITE = "https://www.devedalife.com";
export const abs = (path: string) => new URL(path, SITE).toString();

/** How people type the name. Google reads these from the structured data; keep them out of ordinary copy. */
const ALSO_KNOWN_AS = ["De Veda", "Deveda", "De Veda Life", "Deveda Life", "DÉ VEDA Life"];

/** The picture shown when a link is shared on WhatsApp and elsewhere. Use a new file name when it changes: apps remember the old one. */
export const CARD = { url: "/brand/de-veda-products.jpg", width: 1200, height: 630, alt: `The six ${shop.name} products: three seabuckthorn juices, shilajit drops, shilajit gummies and hair oil` };
/** The wide studio pictures make the best link previews; the two newer juices have none yet. */
const WIDE = ["seabuckthorn-ashwagandha-juice", "shilajit-drops", "shilajit-gummies", "hair-oil"];
export const cardFor = (p: Product) => (WIDE.includes(p.slug) ? { url: `/hero/${p.slug}.jpg`, width: 1536, height: 1024, alt: `${shop.name} ${p.name}` } : CARD);

/** Title, description, canonical address and link preview for one page. */
export function pageMeta({ title, description, path, image = CARD }: { title: string; description: string; path: string; image?: typeof CARD }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: shop.name, locale: "en_IN", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/**
 * Pages for the sitemap, with the day each was last really changed. Update the date when you edit the page.
 * Checkout and order pages are left out on purpose: they are marked noindex.
 */
export const PAGES: { path: string; updated: string; images?: string[] }[] = [
  { path: "/", updated: "2026-12-29" },
  { path: "/products", updated: "2026-12-29" },
  ...products.map((p) => ({ path: `/products/${p.slug}`, updated: "2026-12-28", images: [p.image.src, ...p.photos.map((x) => x.src)] })),
  ...packs.map((p) => ({ path: `/products/${p.slug}`, updated: "2026-12-29", images: [p.image.src] })),
  { path: "/story", updated: "2026-12-29", images: ["/story/berries.jpg"] },
];

/* ───────── Structured data (JSON-LD). Only facts that are also on the page. ───────── */

const ORG = `${SITE}/#organization`;

export function organization() {
  const c = shop.contact;
  const social = [c.instagram && `https://www.instagram.com/${c.instagram.replace("@", "")}`].filter(Boolean);
  const contact = c.phone || c.whatsapp || c.email;
  return {
    "@type": "Organization",
    "@id": ORG,
    name: shop.name,
    alternateName: ALSO_KNOWN_AS,
    url: `${SITE}/`,
    logo: { "@type": "ImageObject", url: abs("/brand/logo.png"), width: 512, height: 512 },
    image: abs(CARD.url),
    description: shop.description,
    slogan: shop.tagline,
    ...(contact && {
      contactPoint: { "@type": "ContactPoint", contactType: "customer service", areaServed: "IN", ...((c.phone || c.whatsapp) && { telephone: c.phone || c.whatsapp }), ...(c.email && { email: c.email }) },
    }),
    ...(social.length && { sameAs: social }),
  };
}

export const website = () => ({
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: shop.name,
  alternateName: [...ALSO_KNOWN_AS, "devedalife.com"],
  url: `${SITE}/`,
  inLanguage: "en-IN",
  publisher: { "@id": ORG },
});

export const breadcrumbs = (trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

/** A product. Its price is only given to search engines once it is confirmed, and its stock only once orders really reach the shop. */
export function productData(p: Product) {
  const url = abs(`/products/${p.slug}`);
  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name: p.name,
    description: `${p.line} ${p.about}`,
    url,
    image: [...p.photos.map((x) => abs(x.src)), abs(p.image.src)],
    sku: p.slug, // our own code for it; there is no barcode number (GTIN) on file yet
    size: p.size,
    brand: { "@type": "Brand", name: shop.name },
    ...(p.priceConfirmed && {
      offers: {
        "@type": "Offer",
        url,
        price: p.price,
        priceCurrency: "INR",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@id": ORG },
        ...(shop.ordersLive && {
          availability: "https://schema.org/InStock",
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: { "@type": "MonetaryAmount", value: p.price >= shop.freeDeliveryOver ? 0 : shop.deliveryFee, currency: "INR" },
            shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN" },
          },
        }),
      },
    }),
  };
}
