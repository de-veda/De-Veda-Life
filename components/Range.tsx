import Image from "next/image";
import Link from "next/link";
import AddToBag from "@/components/AddToBag";
import { inr } from "@/lib/format";
import { products, type Product } from "@/lib/products";
import { shop } from "@/lib/shop";

/** Products side by side on one shelf, at their true size next to each other. */
export function Shelf({ list, className = "" }: { list: Product[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-y-12 ${className}`}>
      {list.map((p) => (
        <li key={p.slug} className="flex flex-col text-center last:odd:col-span-2 md:last:odd:col-span-1">
          <Link href={`/products/${p.slug}`} className="group flex flex-1 flex-col outline-offset-[-2px]">
            <span className="isolate flex h-[17.5rem] items-end justify-center border-b border-ink/25 sm:h-[22rem] lg:h-[28rem]">
              <span className="standing relative block" style={{ height: `${p.height}%`, aspectRatio: `${p.image.width} / ${p.image.height}` }}>
                <Image src={p.image.src} alt={p.name} fill sizes="(min-width: 1024px) 240px, 33vw" className="object-contain" />
              </span>
            </span>
            <span className="block flex-1 px-2.5 pt-5 sm:px-4">
              <span className="block text-balance font-medium leading-snug group-hover:underline group-hover:decoration-ink/30 group-hover:underline-offset-4">{p.name}</span>
              <span className="mt-1 block text-sm text-stone">{p.size}</span>
              <span className="mt-2 block text-lg font-semibold tabular-nums">{inr(p.price)}</span>
            </span>
          </Link>
          <AddToBag product={{ slug: p.slug, name: p.name }} className="mx-auto mt-4 w-full max-w-[15rem] px-2.5 sm:px-4" />
        </li>
      ))}
    </ul>
  );
}

export default function Range() {
  return (
    <section id="range" className="wrap pb-24 pt-6 lg:pb-32 lg:pt-14">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 lg:mb-6">
        <h2 className="h2">The range</h2>
        <p className="text-stone lg:pb-2">Free delivery on orders over {inr(shop.freeDeliveryOver)}</p>
      </div>
      <Shelf list={products} className="md:grid-cols-4" />
    </section>
  );
}
