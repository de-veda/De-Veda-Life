import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, organization, pageMeta } from "@/lib/seo";
import { team } from "@/lib/team";

export const metadata = pageMeta({
  title: "Our Story: What DÉ VEDA (De Veda Life) Means",
  description: "Where the name DÉ VEDA comes from, why a tree grows out of a book on every pack, what we make, and the people who run it.",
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
const prose = "max-w-[36rem] space-y-4 text-pretty text-[1.0625rem] leading-relaxed text-stone max-sm:mt-4 lg:text-lg lg:leading-relaxed";
const row = "wrap max-w-6xl py-12 sm:grid sm:grid-cols-[5fr_7fr] sm:gap-14 sm:py-20";

export default function StoryPage() {
  return (
    <>
      <JsonLd data={[organization(), breadcrumbs([["Our story", "/story"]])]} />
      {/* the page's one photo: edge to edge and up behind the header on phones, beside the words on wider screens */}
      <section className="relative isolate max-sm:flex max-sm:h-[62svh] max-sm:min-h-[25rem] max-sm:flex-col max-sm:justify-end max-sm:text-white sm:wrap sm:grid sm:grid-cols-2 sm:items-center sm:gap-12 sm:pt-6">
        <div className="absolute inset-0 -z-10 overflow-hidden sm:relative sm:order-2 sm:h-[28rem] sm:rounded-[2rem] lg:h-[34rem]">
          <Image src="/story/berries.jpg" alt="Hands picking orange seabuckthorn berries at sunrise" fill priority sizes="(max-width: 639px) 100vw, 50vw" className="object-cover object-[50%_30%]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.5),transparent_26%,transparent_40%,#0B0D0C)] sm:hidden" />
        </div>
        <div className="max-sm:px-5 max-sm:pb-8">
          <h1 className="shout text-balance font-display text-5xl leading-[1.05] text-leaf [--shout:4rem] max-sm:text-white lg:text-[4.25rem]">The story behind DÉ VEDA</h1>
          <p className="mt-4 max-w-md text-lg leading-snug text-stone max-sm:text-white/85">Old knowledge about plants, made easy to use on an ordinary day.</p>
        </div>
      </section>

      <section className={row}>
        <h2 className={h2}>It starts with a word</h2>
        <div className={prose}>
          <p>Veda is an old Sanskrit word. It means knowledge. Put it next to the word for life and you get Ayurveda, the knowledge of life.</p>
          <p>For centuries that knowledge has been about simple things: which berry, which root, which oil, and how to use each one. People wrote it down, tried it at home and passed it on.</p>
          <p>We took our name from it, because that is where everything we make begins.</p>
        </div>
      </section>

      {/* the logo, large: the only other thing to look at on the page */}
      <section className="glow text-white sm:bg-leaf-deep">
        <div className="wrap max-w-6xl py-14 sm:grid sm:grid-cols-[5fr_7fr] sm:items-center sm:gap-14 sm:py-20">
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
          <p className={prose}>Knowledge only helps if it fits into your day. So each product has one small thing that makes it easier to use.</p>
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

      <section className="border-t border-line">
        <div className={row}>
          <h2 className={h2}>Who runs it</h2>
          <div>
            <ul className="divide-y divide-line max-sm:mt-4">
              {team.map((p) => (
                <li key={p.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 py-3.5 sm:first:pt-0">
                  <span className="bold font-semibold max-sm:text-lg">{p.name}</span>
                  <span className="text-[0.9375rem] text-stone">{p.role}</span>
                </li>
              ))}
            </ul>
            <Link href="/products" className="btn btn-leaf mt-8 max-sm:w-full">
              See our products
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-stone">You may also see us written as De Veda, Deveda or De Veda Life. This is our official website.</p>
          </div>
        </div>
      </section>
    </>
  );
}
