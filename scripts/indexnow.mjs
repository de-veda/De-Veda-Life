/*
 * Tells Bing, Yandex and the other IndexNow search engines (not Google) that pages changed.
 * Run it after a push has gone live:
 *   npm run indexnow                      every page in the sitemap
 *   npm run indexnow -- /products/hair-oil   only these pages (also use it for a page you removed)
 * The key is public by design: it only proves that we own the site, at /<key>.txt.
 */
const site = "https://www.devedalife.com";
const key = "70d00a2ba6ad3f05f4ce4a272b3fb241";

const proof = await fetch(`${site}/${key}.txt`);
if (!proof.ok || (await proof.text()).trim() !== key) throw new Error("The key file is not live yet. Push first, wait for Vercel, then run this again.");

let urls = process.argv.slice(2).map((p) => new URL(p, site).href);
if (!urls.length) {
  const xml = await (await fetch(`${site}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: urls }),
});
console.log(res.ok ? `Sent ${urls.length} pages.` : `Not accepted: ${res.status} ${await res.text()}`);
if (!res.ok) process.exitCode = 1;
