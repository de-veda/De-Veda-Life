import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import People from "@/components/People";
import { breadcrumbs, organization, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About DÉ VEDA (De Veda Life): Our Story and People",
  description: "What DÉ VEDA is, what we make, and the two people behind it: Ravi Singh Dhankhar, CEO, and Dev Nehra, Chairman.",
  path: "/story",
});

export default function StoryPage() {
  return (
    <>
      <JsonLd data={[organization(), breadcrumbs([["Our story", "/story"]])]} />
      {/* the mountain: edge to edge and up behind the header on phones, beside the words on wider screens */}
      <section className="relative isolate max-sm:flex max-sm:h-[68svh] max-sm:min-h-[26rem] max-sm:flex-col max-sm:justify-end max-sm:text-white sm:wrap sm:grid sm:grid-cols-2 sm:items-center sm:gap-12 sm:pt-6">
        <div className="absolute inset-0 -z-10 overflow-hidden sm:relative sm:order-2 sm:h-[30rem] sm:rounded-[2rem] lg:h-[36rem]">
          <Image src="/story/mountain.jpg" alt="Sunrise on a snow-covered Himalayan peak" fill priority sizes="(max-width: 639px) 100vw, 50vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.5),transparent_26%,transparent_45%,#0B0D0C)] sm:hidden" />
        </div>
        <div className="max-sm:px-5 max-sm:pb-8">
          <h1 className="shout font-display text-5xl leading-[1.05] text-leaf [--shout:4.25rem] max-sm:text-white lg:text-[4.25rem]">
            Strong things grow slowly.
          </h1>
          <p className="mt-4 max-w-md text-lg leading-snug text-stone max-sm:text-white/85">So do strong people. Meet the two behind DÉ VEDA, and what keeps them going.</p>
        </div>
      </section>

      <div className="sm:mt-20">
        <People />
      </div>

      {/* what they are building it on */}
      <section className="bg-shell sm:bg-paper">
        <div className="wrap grid gap-7 pb-12 sm:grid-cols-2 sm:items-center sm:gap-14 sm:py-20 lg:gap-20">
          <div className="relative aspect-[5/4] overflow-hidden max-sm:-mx-5 sm:rounded-[2rem]">
            <Image src="/story/berries.jpg" alt="Hands picking orange seabuckthorn berries at sunrise" fill sizes="(max-width: 639px) 100vw, 50vw" className="object-cover object-[50%_30%]" />
          </div>
          <div>
            <h2 className="shout text-balance font-display text-3xl leading-tight text-leaf [--shout:2.75rem] max-sm:text-ink lg:text-[2.75rem]">Nature did it first.</h2>
            <p className="mt-4 max-w-lg text-pretty text-[1.0625rem] leading-relaxed text-stone">
              High in the Himalayas, where the air is thin and the winters are long, seabuckthorn still covers its thorny branches in bright orange berries. That is the spirit of DÉ VEDA: old Ayurvedic knowledge, tough mountain ingredients, and a small daily habit that keeps you going.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap border-t border-line py-12 sm:py-20">
        <div className="max-w-2xl sm:mx-auto">
          <h2 className="shout font-display text-3xl leading-tight text-leaf [--shout:2.75rem] max-sm:text-ink lg:text-[2.75rem]">What is DÉ VEDA?</h2>
          <div className="mt-4 space-y-4 text-pretty text-[1.0625rem] leading-relaxed text-stone">
            <p>
              DÉ VEDA is an Ayurvedic wellness and hair care brand in India. You may also see it written as De Veda, Deveda or De Veda Life. This is our official website, devedalife.com.
            </p>
            <p>
              Our range is small: <Link href="/products/seabuckthorn-ashwagandha-juice" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">seabuckthorn ashwagandha juice</Link>, <Link href="/products/seabuckthorn-juice" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">plain seabuckthorn juice</Link>, one{" "}
              <Link href="/products/seabuckthorn-honey-juice" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">with honey</Link>, <Link href="/products/shilajit-drops" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">shilajit drops</Link>, <Link href="/products/shilajit-gummies" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">shilajit gummies</Link> and a{" "}
              <Link href="/products/hair-oil" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">hair oil</Link> of thirty ingredients.
            </p>
            <p>We tell you what is in each one and how to use it, in plain words. They are wellness products, not medicines.</p>
          </div>
        </div>
      </section>

      <section className="glow px-5 pb-14 pt-14 sm:bg-leaf-deep sm:py-20 sm:text-center sm:text-paper">
        <h2 className="shout font-display text-5xl leading-[1.08] [--shout:4rem] lg:text-6xl">
          Start small.
          <br />
          Stay with it.
          <br />
          Rise.
        </h2>
        <p className="mt-5 max-w-md text-pretty text-lg leading-snug text-white/80 sm:mx-auto">You don’t need a perfect day to begin. You need one good habit, and the patience to keep it tomorrow.</p>
        <Link href="/#range" className="btn mt-8 bg-white text-ink max-sm:w-full">
          Shop now
        </Link>
      </section>
    </>
  );
}
