/* The words under each name are ours, not quotes. Change them here. */
const people = [
  {
    name: "Ravi Singh Dhankhar",
    role: "CEO and Marketing Head",
    motto: "Dream big. Begin today.",
    text: "Take something good from the mountains and put it in more hands every day. Show up, do the work, let it grow.",
  },
  {
    name: "Dev Nehra",
    role: "Chairman",
    motto: "Go deep. Then go high.",
    text: "A tree stands tall because of the part nobody sees. Strong roots, honest work, steady steps.",
  },
];

/** The two people who run DÉ VEDA, in words only: what each lives by, side by side on wider screens. */
export default function People() {
  return (
    <section aria-label="The people behind DÉ VEDA" className="bg-[#0B0D0C] text-white sm:bg-leaf-deep">
      <div className="wrap grid divide-y divide-white/15 pb-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:py-20 lg:max-w-6xl">
        {people.map((p) => (
          <div key={p.name} className="py-10 sm:py-2 sm:first:pr-10 sm:last:pl-10 lg:first:pr-16 lg:last:pl-16">
            <h2 className="bold text-xl font-semibold leading-tight">{p.name}</h2>
            <p className="mt-1 text-[0.9375rem] text-foil">{p.role}</p>
            <p className="shout mt-5 text-balance font-display text-4xl leading-[1.05] [--shout:3.25rem] lg:text-[3.25rem]">{p.motto}</p>
            <p className="mt-4 max-w-md text-pretty text-[1.0625rem] leading-relaxed text-white/80">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
