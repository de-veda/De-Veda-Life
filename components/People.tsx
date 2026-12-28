import Image from "next/image";

/* The words under each name are ours, not quotes. Change them here. */
const people = [
  {
    name: "Ravi Singh Dhankhar",
    role: "CEO and Marketing Head",
    photo: "/people/ravi-suit.webp",
    motto: "Dream big. Begin today.",
    text: "Ravi leads DÉ VEDA and carries its name out into the world. The goal is easy to say and hard to do: take something good from the mountains and put it in more hands every day. No waiting for the perfect moment. Show up, do the work, and let it grow.",
  },
  {
    name: "Dev Nehra",
    role: "Chairman",
    photo: "", // add a cut-out photo here when there is one; until then the emblem stands in
    motto: "Go deep. Then go high.",
    text: "As Chairman, Dev takes the long view. A tree stands tall because of the part nobody sees, and a good company is no different. Strong roots, honest work, steady steps. Trends pass. What is built with patience stays.",
  },
];

/** The people who run DÉ VEDA, one full panel each: a round portrait, the name, and a few words to live by. */
export default function People() {
  return (
    <>
      {people.map((p, i) => {
        const dark = i % 2 === 0;
        return (
          <section key={p.name} aria-label={p.name} className={dark ? "bg-[#0B0D0C] text-white sm:bg-leaf-deep" : "bg-paper text-ink"}>
            <div className="wrap grid gap-8 py-14 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-14 sm:py-20 lg:max-w-6xl lg:gap-24">
              {/* gold ring, a gap, then the portrait */}
              <span className={`mx-auto block h-[15.5rem] w-[15.5rem] rounded-full border-[1.5px] border-foil p-2 lg:h-[23rem] lg:w-[23rem] lg:p-3 ${dark ? "" : "sm:order-2"}`}>
                <span
                  className={`relative grid h-full w-full place-items-center overflow-hidden rounded-full text-foil ${
                    p.photo ? "bg-[radial-gradient(110%_110%_at_25%_12%,#F6EBD0,#E4C78E_48%,#B5843C)]" : "bg-[radial-gradient(70%_55%_at_80%_100%,rgba(205,140,40,.65),transparent),radial-gradient(90%_80%_at_35%_25%,#1C7556,#0B2F23)]"
                  }`}
                >
                  {p.photo ? <Image src={p.photo} alt={p.name} fill sizes="(min-width: 1024px) 344px, 232px" className="object-cover object-bottom" /> : <span aria-hidden className="emblem h-[46%] w-[65%]" />}
                </span>
              </span>
              <div>
                <h2 className="bold text-2xl font-semibold leading-tight">{p.name}</h2>
                <p className={`mt-1 ${dark ? "text-foil" : "text-stone"}`}>{p.role}</p>
                <p className={`shout mt-6 text-balance font-display text-4xl leading-[1.05] [--shout:3.5rem] lg:text-6xl ${dark ? "" : "text-leaf max-sm:text-ink"}`}>{p.motto}</p>
                <p className={`mt-5 max-w-lg text-pretty text-[1.0625rem] leading-relaxed ${dark ? "text-white/80" : "text-stone"}`}>{p.text}</p>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
