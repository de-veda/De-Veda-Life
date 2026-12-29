import Image from "next/image";
import Link from "next/link";
import { CartPill } from "@/components/AddToBag";
import { inr } from "@/lib/format";
import Packs from "@/components/Packs";
import { products, type Product } from "@/lib/products";

type Piece = { src: string; w: number; h: number; left: number; width: number; rotate?: number; front?: boolean };

/** How each product stands in its card: its height, and what lies beside it (all in %). */
const SCENE: Record<string, { height: number; panel: string; pieces: Piece[] }> = {
  "seabuckthorn-ashwagandha-juice": { height: 100, panel: "#FBE9D8, #F6D9BF", pieces: [{ src: "cluster", w: 634, h: 360, left: 9, width: 35 }] },
  "seabuckthorn-juice": { height: 100, panel: "#FDE6CF, #F8CFA6", pieces: [{ src: "cluster", w: 634, h: 360, left: 9, width: 35 }] },
  "seabuckthorn-honey-juice": { height: 100, panel: "#FDF0CF, #F5DB9C", pieces: [{ src: "cluster", w: 634, h: 360, left: 9, width: 35 }] },
  "shilajit-drops": {
    height: 88, panel: "#F3EADB, #E6D5BA",
    pieces: [
      { src: "drop1", w: 262, h: 260, left: 67, width: 12, front: true },
      { src: "drop1", w: 262, h: 260, left: 25, width: 7, rotate: 60 },
    ],
  },
  "shilajit-gummies": {
    height: 67, panel: "#F3E6DE, #E5CFC2",
    pieces: [
      { src: "gummy1", w: 301, h: 300, left: 73, width: 15, rotate: 22, front: true },
      { src: "gummy3", w: 317, h: 300, left: 12, width: 12, rotate: -14, front: true },
    ],
  },
  "hair-oil": {
    height: 88, panel: "#E4EFE6, #CBDFD0",
    pieces: [
      { src: "leaf", w: 286, h: 420, left: 20, width: 17, rotate: -52 },
      { src: "leaf", w: 286, h: 420, left: 63, width: 14, rotate: 24 },
    ],
  },
};

export function ProductCard({ p, className = "" }: { p: Product; className?: string }) {
  const scene = SCENE[p.slug];
  return (
    <li className={`flex flex-col group overflow-hidden rounded-[1.25rem] max-sm:rounded-none bg-white shadow-[0_1px_2px_rgba(22,32,27,0.05),0_14px_30px_-22px_rgba(22,32,27,0.35)] ring-1 ring-ink/[0.06] transition-shadow duration-300 hover:shadow-[0_26px_48px_-26px_rgba(15,74,54,0.5)] sm:rounded-[1.75rem] ${className}`}>
      <Link data-card-link href={`/products/${p.slug}`} className="flex flex-1 flex-col outline-offset-[-3px]">
        <span className="relative isolate block h-[10.75rem] w-full overflow-hidden pb-2.5 pt-2.5 sm:h-[16.5rem] lg:h-[21rem] sm:pb-5 sm:pt-5" style={{ background: `radial-gradient(75% 55% at 50% 42%, rgba(255,255,255,.75), transparent), linear-gradient(${scene.panel})` }}>
          <span className="absolute left-2.5 top-2.5 z-30 rounded-full max-sm:rounded-none bg-white/80 px-2 py-1 text-[0.6875rem] font-medium leading-none text-ink sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-xs">{p.size}</span>
          <span className="relative flex h-full items-end justify-center">
            {scene.pieces.map((x, i) => (
              <Image
                key={i}
                src={`/props/${x.src}.webp`}
                alt=""
                width={x.w}
                height={x.h}
                sizes="(min-width: 1024px) 110px, 16vw"
                className={`absolute bottom-0 h-auto max-w-none ${x.front ? "z-20" : ""}`}
                style={{ left: `${x.left}%`, width: `${x.width}%`, rotate: `${x.rotate ?? 0}deg` }}
              />
            ))}
            <span className="standing relative z-10 block" style={{ height: `${scene.height}%`, aspectRatio: `${p.image.width} / ${p.image.height}` }}>
              <Image src={p.image.src} alt="" fill sizes="(min-width: 1024px) 280px, 38vw" className="origin-bottom object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]" />
            </span>
          </span>
        </span>
        <span className="block flex-1 px-3 pt-2 sm:px-4 sm:pt-3">
          <span className="bold block text-pretty max-sm:text-[0.9375rem] text-[0.8125rem] font-medium leading-[1.3] sm:text-base">{p.name}</span>
        </span>
      </Link>
      <div className="flex items-center justify-between gap-1.5 px-3 pb-2.5 pt-2 sm:px-4 sm:pb-3.5 sm:pt-2.5">
        <p className="flex flex-col gap-0 leading-none tabular-nums sm:flex-row sm:items-baseline sm:gap-1.5">
          <span className="bold text-base max-sm:text-[1.0625rem] font-semibold leading-none text-leaf sm:text-lg sm:leading-none">{inr(p.price)}</span>
          {p.mrp && p.mrp > p.price && <s aria-label={`MRP ${inr(p.mrp)}`} className="text-xs leading-none text-stone/75 sm:text-sm sm:leading-none">{inr(p.mrp)}</s>}
        </p>
        <CartPill product={{ slug: p.slug, name: p.name }} />
      </div>
    </li>
  );
}

export default function Range({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="range" className="wrap pb-12 pt-12 lg:pb-16 lg:pt-20">
      <Heading className="shout mb-5 text-center font-display text-[1.625rem] leading-tight text-leaf max-sm:mb-6 max-sm:text-ink sm:text-[2rem] lg:mb-8 lg:text-[2.375rem]">Our Products</Heading>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </ul>
      <Packs />
    </section>
  );
}
