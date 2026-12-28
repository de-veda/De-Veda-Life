/*
 * Makes every picture size the site needs, ahead of time, into public/i. Visitors then get small ready-made
 * files straight from the network edge, and Vercel's image service (slow the first time, and limited on the
 * free plan) is not used at all. It runs before each build and only does work for new or changed pictures.
 *
 *   npm run images     after adding or replacing a picture in public/
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const WIDTHS = [96, 160, 256, 384, 640, 828, 1080, 1536]; // the same list is in lib/image-loader.ts
const MAX = 2172;
const FOLDERS = ["hero", "ingredients", "photos", "products", "props", "reviews", "story"];
const pub = path.resolve(import.meta.dirname, "../public");
const lib = path.resolve(import.meta.dirname, "../lib");
const VERSION = 1; // raise it to make everything again, after changing a setting below

mkdirSync(path.join(pub, "i"), { recursive: true });
const old = (f) => (existsSync(path.join(lib, f)) ? JSON.parse(readFileSync(path.join(lib, f), "utf8")) : {});
const [oldImages, oldShots] = [old("images.json"), old("shots.json")];
const images = {};
const shots = {};
const keep = new Set();
const jobs = [];
let sharp;
const load = async () => (sharp ??= (await import("sharp")).default);

for (const folder of FOLDERS)
  for (const file of readdirSync(path.join(pub, folder)).filter((f) => /\.(jpe?g|png|webp)$/.test(f)).sort()) {
    const src = `/${folder}/${file}`;
    const from = path.join(pub, folder, file);
    const hash = createHash("sha1").update(readFileSync(from)).update(`v${VERSION}`).digest("hex").slice(0, 8);
    const name = `${folder}-${file.replace(/\.\w+$/, "")}-${hash}`;

    // The studio pictures are only seen on phones, on top of the product page: one file, cut to the part that shows.
    if (folder === "hero" && !file.includes("-laptop")) {
      if (file.startsWith("all-")) continue;
      const slug = file.replace(/\.\w+$/, "");
      const out = `/i/${name}-shot.webp`;
      keep.add(path.basename(out));
      const was = oldShots[slug];
      if (was?.src === out && existsSync(path.join(pub, out))) shots[slug] = was;
      else
        jobs.push(async () => {
          const s = await load();
          const { width, height } = await s(from).metadata();
          const w = Math.min(width, Math.round(height * 1.094));
          const cut = () => s(from).extract({ left: width - w, top: 0, width: w, height });
          await cut().resize({ height: 960 }).webp({ quality: 74, effort: 6 }).toFile(path.join(pub, out));
          const blur = await cut().resize(18).webp({ quality: 40 }).toBuffer();
          shots[slug] = { src: out, blur: `data:image/webp;base64,${blur.toString("base64")}` };
        });
      continue;
    }

    const made = (max) => [...WIDTHS.filter((w) => w < max * 0.9), max].map((w) => ({ w, file: `${name}-${w}.webp` }));
    const was = oldImages[src]?.split(":");
    if (was?.[0] === hash && made(+was[1]).every((x) => existsSync(path.join(pub, "i", x.file)))) {
      images[src] = oldImages[src];
      made(+was[1]).forEach((x) => keep.add(x.file));
      continue;
    }
    jobs.push(async () => {
      const s = await load();
      const { width, hasAlpha } = await s(from).metadata();
      const max = Math.min(width, MAX);
      for (const x of made(max)) {
        keep.add(x.file);
        await s(from).resize(x.w).webp({ quality: hasAlpha ? 80 : 74, effort: 6 }).toFile(path.join(pub, "i", x.file));
      }
      images[src] = `${hash}:${max}`;
    });
  }

const total = jobs.length;
if (total) {
  try {
    await load();
  } catch {
    console.warn(`Pictures: ${total} new ones left as they are, because "sharp" is not installed here.`);
    process.exit(0); // the site still works: pictures without ready-made sizes are shown from the original file
  }
}
await Promise.all(Array.from({ length: 6 }, async () => { while (jobs.length) await jobs.shift()(); }));
const sorted = (o) => JSON.stringify(Object.fromEntries(Object.entries(o).sort()), null, 1) + "\n";
if (sorted(images) !== sorted(oldImages)) writeFileSync(path.join(lib, "images.json"), sorted(images));
if (sorted(shots) !== sorted(oldShots)) writeFileSync(path.join(lib, "shots.json"), sorted(shots));
for (const f of readdirSync(path.join(pub, "i"))) if (!keep.has(f)) rmSync(path.join(pub, "i", f)); // sizes of pictures that are gone
console.log(total ? `Pictures: made ${total} again.` : "Pictures: all ready.");
