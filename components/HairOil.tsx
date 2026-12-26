import Image from "next/image";
import Link from "next/link";
import AddToBag from "@/components/AddToBag";
import { inr } from "@/lib/format";
import { bySlug, HAIR_OIL_INGREDIENTS } from "@/lib/products";

export default function HairOil() {
  const p = bySlug("hair-oil")!;
  return (
    <section id="hair-oil" className="on-leaf bg-leaf text-paper">
      <div className="wrap py-20 lg:py-28">
        <h2 className="h2 max-w-[18ch]">Thirty ingredients, and here are all of them</h2>
        <ul className="mt-10 flex flex-wrap gap-x-[0.45em] font-display text-[1.375rem] leading-[1.42] text-paper/85 sm:text-[1.75rem] lg:mt-14 lg:text-[2.125rem]">
          {HAIR_OIL_INGREDIENTS.map((x, i) => (
            <li key={x} className="whitespace-nowrap">
              {i ? x[0].toLowerCase() + x.slice(1) : x}
              {i < HAIR_OIL_INGREDIENTS.length - 1 ? "," : "."}
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Link href={`/products/${p.slug}`} className="relative block aspect-[3/2] overflow-hidden rounded-[1.25rem] sm:rounded-[2rem] lg:col-span-8">
            <Image src={p.photos[1].src} alt={p.photos[1].alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </Link>
          <div className="lg:col-span-4">
            <p className="font-display text-3xl">{p.name}</p>
            <p className="mt-2 max-w-[36ch] leading-relaxed text-paper/75">No silicones. The card in the box lists every ingredient and how to use the oil.</p>
            <p className="mt-5 text-lg font-semibold tabular-nums">
              {inr(p.price)} <span className="font-normal text-paper/70">for {p.size}</span>
            </p>
            <AddToBag product={{ slug: p.slug, name: p.name }} onLeaf className="mt-5 max-w-[15rem]" />
          </div>
        </div>
      </div>
    </section>
  );
}
