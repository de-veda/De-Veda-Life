import Image from "next/image";
import Link from "next/link";
import { AddToBagWide } from "@/components/AddToBag";
import { inr } from "@/lib/format";
import { PACK_OFF, packs } from "@/lib/products";

/** The end of the range: the packs, on black under a warm light, so they stand apart from the single products. */
export default function Packs() {
  return (
    <ul className="mt-3 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-5">
      {packs.map((p) => (
        <li key={p.slug} className="on-leaf group flex flex-col overflow-hidden bg-[#0B0D0C] text-white sm:rounded-[1.75rem]">
          <Link href={`/products/${p.slug}`} className="flex flex-1 flex-col outline-offset-[-3px]">
            <span className="relative block aspect-[3/2] overflow-hidden bg-[radial-gradient(62%_70%_at_50%_54%,#E6C27C,#A87A33_34%,#3A2A12_68%,#0B0D0C)]">
              {p.cover ? (
                <Image src={p.image.src} alt="" fill sizes="(max-width: 639px) 92vw, 46vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
              ) : (
                <span className="absolute inset-x-0 bottom-[7%] top-[8%]">
                  <Image src={p.image.src} alt="" fill sizes="(max-width: 639px) 70vw, 36vw" className="origin-bottom object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                </span>
              )}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#0B0D0C] to-transparent" />
              <span className="absolute left-0 top-0 bg-foil px-3 py-2 text-[0.8125rem] font-bold leading-none text-ink sm:left-5 sm:top-5 sm:rounded-full">{PACK_OFF}% off</span>
            </span>
            <span className="block flex-1 px-4 pt-3 sm:px-7 sm:pt-4">
              <span className="shout block text-balance font-display text-3xl leading-tight [--shout:2.5rem] lg:text-[2.25rem]">{p.name}</span>
              <span className="mt-2 block text-pretty leading-snug text-white/80 lg:text-lg">{p.line}</span>
            </span>
          </Link>
          <div className="px-4 pb-5 pt-4 sm:px-7 sm:pb-7">
            <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums">
              <span className="bold text-[1.75rem] font-semibold leading-none">{inr(p.price)}</span>
              <s aria-label={`${inr(p.apart!)} one by one`} className="text-white/60">
                {inr(p.apart!)}
              </s>
              <span className="font-semibold text-foil">You save {inr(p.apart! - p.price)}</span>
            </p>
            <AddToBagWide product={{ slug: p.slug, name: p.name }} onLeaf className="mt-4" />
          </div>
        </li>
      ))}
    </ul>
  );
}
