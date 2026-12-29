import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, organization, pageMeta } from "@/lib/seo";
import { team } from "@/lib/team";

export const metadata = pageMeta({
  title: "Our Story and People | DÉ VEDA (De Veda Life)",
  description: "What the name DÉ VEDA means, why a tree grows out of a book on every pack, how our products are made to be used, and the people who run the brand.",
  path: "/story",
});

/** What each product does to be easy to use. All of it can be seen on the packs. */
const details = [
  { name: "Seabuckthorn juices", href: "/products/seabuckthorn-juice", text: "Marks on the side of the bottle show how much you pour and how much is left." },
  { name: "Shilajit drops", href: "/products/shilajit-drops", text: "A dropper in the cap does the measuring." },
  { name: "Shilajit gummies", href: "/products/shilajit-gummies", text: "Two a day, with nothing to measure or mix." },
  { name: "Hair oil", href: "/products/hair-oil", text: "Thirty ingredients, and a card in the box that lists every one." },
];

const h2 = "shout text-balance font-display text-3xl leading-tight text-leaf [--shout:2.75rem] max-sm:text-ink lg:text-[2.75rem]";
const prose = "max-w-[36rem] text-pretty text-[1.0625rem] leading-relaxed text-stone lg:text-lg lg:leading-relaxed";
const row = "wrap max-w-6xl py-12 sm:grid sm:grid-cols-[5fr_7fr] sm:gap-14 sm:py-20 lg:py-24";

export default function StoryPage() {
  return (
    <>
      <JsonLd data={[organization(), breadcrumbs([["Our story", "/story"]])]} />
      {/* edge to edge and up behind the header on phones, beside the words on wider screens */}
      <section className="relative isolate max-sm:flex max-sm:h-[70svh] max-sm:min-h-[27rem] max-sm:flex-col max-sm:justify-end max-sm:text-white sm:wrap sm:grid sm:grid-cols-2 sm:items-center sm:gap-12 sm:pt-6">
        <div className="absolute inset-0 -z-10 overflow-hidden sm:relative sm:order-2 sm:h-[28rem] sm:rounded-[2rem] lg:h-[34rem]">
          <Image src="/story/berries.jpg" alt="Hands picking orange seabuckthorn berries at sunrise" fill priority sizes="(max-width: 639px) 100vw, 50vw" className="object-cover object-[50%_30%]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.5),transparent_26%,transparent_40%,#0B0D0C)] sm:hidden" />
        </div>
        <div className="max-sm:px-5 max-sm:pb-9">
          <h1 className="shout text-balance font-display text-5xl leading-[1.05] text-leaf [--shout:4.25rem] max-sm:text-white lg:text-[4.25rem]">The story behind DÉ VEDA</h1>
          <p className="mt-4 max-w-md text-lg leading-snug text-stone max-sm:text-white/85">Old knowledge about plants, made easy to use on an ordinary day.</p>
        </div>
      </section>

      {/* the name, taken apart: the two words are the picture here */}
      <section className="wrap max-w-6xl py-14 sm:py-20 lg:py-24">
        <h2 className="bold text-lg font-semibold sm:text-xl">It starts with two old words</h2>
        <dl className="mt-4 divide-y divide-line border-y border-line sm:mt-6">
          {[
            ["Ayur", "life"],
            ["Veda", "knowledge"],
          ].map(([word, meaning]) => (
            <div key={word} className="flex items-baseline justify-between gap-6 py-4 sm:py-6">
              <dt lang="sa-Latn" className="shout font-display text-7xl leading-none text-leaf [--shout:5.25rem] lg:text-[8.5rem]">
                {word}
              </dt>
              <dd className="shrink-0 text-lg text-stone sm:text-2xl lg:text-3xl">{meaning}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-14">
          <p className={prose}>Side by side they make Ayurveda, the knowledge of life. For centuries it has been about simple things: which berry, which root, which oil, and how to use each one.</p>
          <p className={prose}>People wrote it down, tried it at home and passed it on. We took our name from the second word, because that is where everything we make begins.</p>
        </div>
      </section>

      <section className="glow text-white sm:bg-leaf-deep">
        <div className="wrap max-w-6xl py-14 sm:grid sm:grid-cols-[5fr_7fr] sm:items-center sm:gap-14 sm:py-20 lg:py-24">
          <span aria-hidden className="emblem block h-44 w-[12.45rem] text-foil max-sm:mb-9 sm:h-56 sm:w-[15.8rem] lg:h-72 lg:w-[20.3rem]" />
          <div>
            <h2 className="shout text-balance font-display text-3xl leading-tight [--shout:2.75rem] lg:text-[2.75rem]">A tree that grows out of a book</h2>
            <div className="mt-4 max-w-[36rem] space-y-4 text-pretty text-[1.0625rem] leading-relaxed text-white/80 lg:text-lg lg:leading-relaxed">
              <p>That is the drawing on every pack. The open book is what people have already learned. The tree is what grows when you put it to use.</p>
              <p>Under it are two Spanish words, Lujo Ayurvedico, meaning Ayurvedic luxury. A Sanskrit name and a Spanish line share one label because good plants, and good habits, do not belong to one place.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={row}>
        <h2 className={h2}>Made to be used</h2>
        <div>
          <p className={`${prose} max-sm:mt-4`}>Knowledge only helps if it fits into your day. So each product has one small thing that makes it easier to use.</p>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {details.map((x) => (
              <div key={x.name} className="py-4 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-6 lg:py-5">
                <dt>
                  <Link href={x.href} className="bold link font-semibold max-sm:text-lg">
                    {x.name}
                  </Link>
                </dt>
                <dd className="mt-1 leading-relaxed text-stone lg:mt-0">{x.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* the team, from lib/team.ts: two by two and edge to edge on phones, one row on laptops */}
      <section aria-labelledby="people" className="on-leaf bg-[#0B0D0C] pb-10 pt-14 text-white sm:bg-leaf-deep sm:py-20 lg:py-24">
        <div className="wrap max-w-6xl">
          <h2 id="people" className="shout text-balance font-display text-3xl leading-tight [--shout:3.5rem] lg:text-[2.75rem]">The people behind it</h2>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/80 lg:text-lg">A small team, each with a clear job.</p>
          <ul className="mt-8 grid grid-cols-2 gap-x-1 gap-y-9 max-sm:-mx-5 sm:gap-x-5 lg:mt-12 lg:grid-cols-4 lg:gap-x-6">
            {team.map((p) => (
              <li key={p.name}>
                <span className="relative block aspect-[4/5] overflow-hidden bg-[#2B2B2B] sm:rounded-[1.25rem]">
                  <Image src={p.photo} alt={`${p.name}, ${p.role} of DÉ VEDA`} fill sizes="(max-width: 1023px) 50vw, 270px" className="wake object-cover object-[50%_25%]" />
                </span>
                <h3 className="bold mt-4 text-pretty text-lg font-semibold leading-tight max-sm:px-4 max-sm:text-[1.1875rem] lg:text-xl">{p.name}</h3>
                <p className="mt-1 text-pretty text-sm font-semibold leading-snug text-foil max-sm:px-4 lg:text-[0.9375rem]">{p.role}</p>
                <p className="mt-2 text-pretty text-[0.9375rem] leading-snug text-white/75 max-sm:px-4 lg:text-base">{p.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap max-w-6xl py-12 sm:flex sm:items-center sm:justify-between sm:gap-14 sm:py-16">
        <p className="max-w-[36rem] text-pretty leading-relaxed text-stone">You may also see us written as De Veda, Deveda or De Veda Life. This is our official website.</p>
        <Link href="/products" className="btn btn-leaf shrink-0 max-sm:mt-6 max-sm:w-full">
          See our products
        </Link>
      </section>
    </>
  );
}
