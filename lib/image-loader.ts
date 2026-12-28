import images from "./images.json";

const WIDTHS = [96, 160, 256, 384, 640, 828, 1080, 1536]; // the same list is in scripts/images.mjs
const known = images as Record<string, string>;

/** Points next/image at the ready-made sizes in public/i. A picture that has none yet is used as it is. */
export default function loader({ src, width }: { src: string; width: number }) {
  const entry = known[src];
  if (!entry) return src;
  const [hash, top] = entry.split(":");
  const max = +top;
  const w = WIDTHS.find((x) => x >= width && x < max * 0.9) ?? max;
  return `/i/${src.slice(1).replace("/", "-").replace(/\.\w+$/, "")}-${hash}-${w}.webp`;
}
