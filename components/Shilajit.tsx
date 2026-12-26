import Image from "next/image";
import Link from "next/link";
import AddToBag from "@/components/AddToBag";
import { inr } from "@/lib/format";
import { bySlug } from "@/lib/products";

export default function Shilajit() {
  const pair = [bySlug("shilajit-gummies")!, bySlug("shilajit-drops")!];
  return (
    <section id="shilajit" className="wrap py-20 lg:py-32">
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:self-center">
          <h2 className="h2">Shilajit, two ways</h2>
          <p className="mt-5 max-w-[42ch] text-[1.0625rem] leading-relaxed text-stone">Gummies if you like a routine: sixty in the jar, two a day, one month. Drops if you would rather measure it yourself.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:col-span-8">
          {pair.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="block">
                <span className="relative block aspect-[4/5] overflow-hidden rounded-[1.25rem] sm:rounded-[2rem]">
                  <Image src={p.photos[0].src} alt={p.photos[0].alt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover object-[50%_55%]" />
                </span>
                <span className="mt-4 block font-medium leading-snug">{p.name}</span>
                <span className="mt-0.5 block text-sm text-stone">{p.size}</span>
                <span className="mt-1.5 block font-semibold tabular-nums">{inr(p.price)}</span>
              </Link>
              <AddToBag product={{ slug: p.slug, name: p.name }} className="mt-4 max-w-[14rem]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
