import { products } from "@/lib/products";
import { abs, SITE } from "@/lib/seo";
import { shop } from "@/lib/shop";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
const tag = (name: string, value: string) => `      <${name}>${esc(value)}</${name}>`;

/**
 * The product feed for Google Merchant Center (RSS 2.0), built from lib/products.ts.
 * It stays empty until `ordersLive` is on in lib/shop.ts, and only ever lists products with a confirmed price.
 */
export function GET() {
  const items = shop.ordersLive ? products.filter((p) => p.priceConfirmed) : [];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${esc(shop.name)}</title>
    <link>${SITE}/</link>
    <description>${esc(shop.description)}</description>
${items
  .map((p) => {
    const [main, ...more] = [p.image, ...p.photos];
    return [
      "    <item>",
      tag("g:id", p.slug),
      tag("g:title", `${shop.name} ${p.name}, ${p.size}`),
      tag("g:description", `${p.line} ${p.about}`),
      tag("g:link", abs(`/products/${p.slug}`)),
      tag("g:image_link", abs(main.src)),
      ...more.map((x) => tag("g:additional_image_link", abs(x.src))),
      tag("g:availability", "in_stock"),
      tag("g:price", `${p.price.toFixed(2)} INR`),
      tag("g:brand", shop.name),
      tag("g:condition", "new"),
      tag("g:identifier_exists", "no"),
      "      <g:shipping>",
      `        <g:country>IN</g:country>`,
      `        <g:price>${(p.price >= shop.freeDeliveryOver ? 0 : shop.deliveryFee).toFixed(2)} INR</g:price>`,
      "      </g:shipping>",
      "    </item>",
    ].join("\n");
  })
  .join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
