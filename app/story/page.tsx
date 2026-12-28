import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import People from "@/components/People";

export const metadata: Metadata = {
  title: "Our story",
  description: "Where Dé Veda begins, what goes into it, and the two people behind it.",
};

export default function StoryPage() {
  return (
    <>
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
          <p className="mt-4 max-w-md text-lg leading-snug text-stone max-sm:text-white/85">So do strong people. Meet the two behind Dé Veda, and what keeps them going.</p>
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
              High in the Himalayas, where the air is thin and the winters are long, seabuckthorn still covers its thorny branches in bright orange berries. That is the spirit of Dé Veda: old Ayurvedic knowledge, tough mountain ingredients, and a small daily habit that keeps you going.
            </p>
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
