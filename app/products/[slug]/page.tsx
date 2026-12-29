import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import { notFound } from "next/navigation";
import BuyBox from "@/components/BuyBox";
import JsonLd from "@/components/JsonLd";
import { ProductCard } from "@/components/Range";
import { bySlug, packs, products } from "@/lib/products";
import { breadcrumbs, cardFor, pageMeta, productData } from "@/lib/seo";
import shots from "@/lib/shots.json";

type Params = { params: Promise<{ slug: string }> };

/** Lamplight behind the packs. */
const GOLD = "radial-gradient(62% 58% at 50% 56%, #E6C27C, #A87A33 34%, #3A2A12 68%, #0B0D0C)";

export const dynamicParams = false;
export const generateStaticParams = () => [...products, ...packs].map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return {};
  return pageMeta({ ...p.seo, path: `/products/${p.slug}`, image: cardFor(p) });
}

export default async function ProductPage({ params }: Params) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug);
  const long = p.contains.length > 4;
  const alt = `DÉ VEDA ${p.name}, ${p.size}`;
  const shot = (shots as Record<string, { src: string; blur: string }>)[p.slug]; // the studio picture, for phones
  const big = getImageProps({ src: p.image.src, alt, fill: true, sizes: p.cover ? "(min-width: 1024px) 85vw, 130vw" : p.apart ? "(min-width: 1024px) 540px, 80vw" : "(min-width: 1024px) 360px, 60vw" }).props;

  return (
    <>
      <JsonLd data={[productData(p), breadcrumbs([["Products", "/products"], [p.name, `/products/${p.slug}`]])]} />
      {/* each screen size asks early for its own first picture, and only that one */}
      {shot && <link rel="preload" as="image" href={shot.src} media="(max-width: 639.98px)" fetchPriority="high" />}
      <link rel="preload" as="image" imageSrcSet={big.srcSet} imageSizes={big.sizes} media="(min-width: 640px)" fetchPriority="high" />
      <div className="wrap grid gap-x-14 gap-y-8 pt-2 max-sm:gap-y-0 max-sm:pt-0 lg:grid-cols-12 lg:pt-6">
        {/* phones: the studio photo edge to edge, up behind the header; it melts into the black panel below */}
        <div className={`relative -mx-5 overflow-hidden sm:hidden ${p.cover ? "h-[20rem]" : "h-[27rem]"}`} style={{ background: p.apart ? GOLD : "radial-gradient(70% 55% at 50% 45%, #F7A04A, #C9560F)" }}>
          {shot ? (
            <>
              {/* its colours are part of the page itself, so something is there from the first moment */}
              <div aria-hidden className="absolute -inset-6 bg-cover bg-right blur-xl" style={{ backgroundImage: `url(${shot.blur})` }} />
              <picture>
                <source media="(min-width: 640px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.src} alt={alt} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-right" />
              </picture>
            </>
          ) : p.cover ? (
            <Image src={p.image.src} alt={alt} fill priority sizes="(max-width: 639px) 125vw, 1px" className="object-cover object-[50%_100%]" />
          ) : (
            <Image src={p.image.src} alt={alt} width={p.image.width} height={p.image.height} priority sizes={p.apart ? "(max-width: 639px) 75vw, 1px" : "(max-width: 639px) 30vw, 1px"} className="absolute bottom-10 left-1/2 h-[20rem] w-auto -translate-x-1/2" />
          )}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.5),transparent_24%,transparent_80%,#0B0D0C)]" />
        </div>
        <div className="max-sm:hidden lg:col-span-7">
          <div className="relative isolate flex h-[25rem] items-end justify-center overflow-hidden rounded-[1.25rem] pb-10 pt-8 sm:h-[34rem] sm:rounded-[2rem] lg:h-[40rem] lg:pb-14" style={{ background: p.tint }}>
            {p.cover ? (
              <Image src={p.image.src} alt={alt} fill sizes={big.sizes} className="object-cover" />
            ) : (
              <span className="standing relative block" style={{ height: `${Math.max(56, p.height)}%`, aspectRatio: `${p.image.width} / ${p.image.height}` }}>
                <Image src={p.image.src} alt={alt} fill sizes={big.sizes} className="object-contain" />
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 lg:row-span-2">
          <div className="lg:sticky lg:top-24">
            <div className="glow band max-sm:!pt-3">
            <h1 className="shout text-balance font-display text-[2.25rem] leading-[1.08] tracking-[-0.015em] sm:text-5xl" style={{ "--shout": p.name.split(" ").some((w) => w.length > 9) ? "2.875rem" : "3.75rem" } as CSSProperties}>{p.name}</h1>
            <p className="mt-3 text-lg leading-snug text-stone max-sm:text-white/80">{p.line}</p>
            <BuyBox slug={p.slug} />
            </div>
            <dl className="mt-9 divide-y divide-line border-y border-line max-sm:mt-3 max-sm:border-t-0">
              <div className="py-5">
                <dt className="bold font-semibold max-sm:text-lg">About it</dt>
                <dd className="mt-1.5 leading-relaxed text-stone">{p.about}</dd>
              </div>
              <div className="py-5">
                <dt className="bold font-semibold max-sm:text-lg">{long ? `What's in it (all ${p.contains.length})` : "What's in it"}</dt>
                <dd className="mt-1.5 leading-relaxed text-stone">{p.contains.map((x, i) => (i ? x[0].toLowerCase() + x.slice(1) : x)).join(", ").replace(/, himalayan/g, ", Himalayan")}.</dd>
              </div>
              <div className="py-5">
                <dt className="bold font-semibold max-sm:text-lg">How to use it</dt>
                <dd className="mt-1.5 leading-relaxed text-stone">{p.use}</dd>
              </div>
              <div className="py-5">
                <dt className="bold font-semibold max-sm:text-lg">Good to know</dt>
                <dd className="mt-1.5 leading-relaxed text-stone">{p.note ? `${p.note} ` : ""}A wellness product, not a medicine. If you are pregnant, nursing or taking medication, ask your doctor first.</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className={`${p.photos.length ? "" : "hidden"} grid gap-3 max-sm:-mx-5 max-sm:mt-8 max-sm:gap-1 sm:gap-5 lg:col-span-7 ${p.photos.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {p.photos.map((x) => (
            <div key={x.src} className={`relative overflow-hidden rounded-[1.25rem] max-sm:rounded-none sm:rounded-[2rem] ${p.photos.length > 1 ? "aspect-[4/5]" : "aspect-[4/5] sm:aspect-[5/4]"}`}>
              <Image src={x.src} alt={x.alt} fill sizes={p.photos.length > 1 ? "(min-width: 1024px) 28vw, 100vw" : "(min-width: 1024px) 56vw, 100vw"} className="object-cover object-[50%_58%]" />
            </div>
          ))}
        </div>
      </div>

      <section className="wrap pb-24 pt-20 max-sm:pb-12 max-sm:pt-12 lg:pt-28">
        <h2 className="shout mb-8 font-display text-3xl max-sm:mb-6 max-sm:[--shout:2.875rem] sm:text-4xl lg:mb-8">More of our products</h2>
        <ul className="-mx-5 flex gap-2.5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-5 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          {others.map((x) => (
            <ProductCard key={x.slug} p={x} className="w-[46%] shrink-0 sm:w-auto" />
          ))}
        </ul>
      </section>
    </>
  );
}
