import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import BuyBox from "@/components/BuyBox";
import { Shelf } from "@/components/Range";
import { bySlug, products } from "@/lib/products";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return {};
  return { title: p.name, description: `${p.line} ${p.size}.`, openGraph: { title: p.name, description: p.line, images: [{ url: p.photos[0].src, width: p.photos[0].width, height: p.photos[0].height }] } };
}

export default async function ProductPage({ params }: Params) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug);
  const long = p.contains.length > 4;

  return (
    <>
      <div className="wrap grid gap-x-14 gap-y-8 pt-2 lg:grid-cols-12 lg:pt-6">
        <div className="lg:col-span-7">
          <div className="isolate flex h-[25rem] items-end justify-center rounded-[1.25rem] pb-10 pt-8 sm:h-[34rem] sm:rounded-[2rem] lg:h-[40rem] lg:pb-14" style={{ background: p.tint }}>
            <span className="standing relative block" style={{ height: `${Math.max(56, p.height)}%`, aspectRatio: `${p.image.width} / ${p.image.height}` }}>
              <Image src={p.image.src} alt={p.name} fill priority sizes="(min-width: 1024px) 360px, 60vw" className="object-contain" />
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 lg:row-span-2">
          <div className="lg:sticky lg:top-24">
            <h1 className="text-balance font-display text-[2.25rem] leading-[1.08] tracking-[-0.015em] sm:text-5xl">{p.name}</h1>
            <p className="mt-3 text-lg leading-snug text-stone">{p.line}</p>
            <BuyBox slug={p.slug} />
            <dl className="mt-9 divide-y divide-line border-y border-line">
              <div className="py-5">
                <dt className="font-semibold">About it</dt>
                <dd className="mt-1.5 leading-relaxed text-stone">{p.about}</dd>
              </div>
              <div className="py-5">
                <dt className="font-semibold">{long ? `What's in it (all ${p.contains.length})` : "What's in it"}</dt>
                <dd className="mt-1.5 leading-relaxed text-stone">{p.contains.map((x, i) => (i ? x[0].toLowerCase() + x.slice(1) : x)).join(", ").replace(/, himalayan/g, ", Himalayan")}.</dd>
              </div>
              <div className="py-5">
                <dt className="font-semibold">How to use it</dt>
                <dd className="mt-1.5 leading-relaxed text-stone">{p.use}</dd>
              </div>
              <div className="py-5">
                <dt className="font-semibold">Good to know</dt>
                <dd className="mt-1.5 leading-relaxed text-stone">{p.note ? `${p.note} ` : ""}A wellness product, not a medicine. If you are pregnant, nursing or taking medication, ask your doctor first.</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className={`grid gap-3 sm:gap-5 lg:col-span-7 ${p.photos.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {p.photos.map((x) => (
            <div key={x.src} className={`relative overflow-hidden rounded-[1.25rem] sm:rounded-[2rem] ${p.photos.length > 1 ? "aspect-[4/5]" : "aspect-[4/5] sm:aspect-[5/4]"}`}>
              <Image src={x.src} alt={x.alt} fill sizes={p.photos.length > 1 ? "(min-width: 1024px) 28vw, 100vw" : "(min-width: 1024px) 56vw, 100vw"} className="object-cover object-[50%_58%]" />
            </div>
          ))}
        </div>
      </div>

      <section className="wrap pb-24 pt-20 lg:pt-28">
        <h2 className="mb-8 font-display text-3xl sm:text-4xl lg:mb-2">The rest of the range</h2>
        <Shelf list={others} className="md:grid-cols-3" />
      </section>
    </>
  );
}
