"use client";

import Image from "next/image";
import { COPIES, useMovingRow } from "@/lib/moving-row";

/**
 * Shown in this order. The photos are the SAMPLE ones from the reviews, not these people, and are labelled so on the site.
 * Put each real photo in public/story, change the name here ("/story/ravi.jpg") and delete its `sample: true`.
 * Colour photos are shown in black and white. The "Sample photos" line goes once none are left.
 */
const team: { name: string; role: string; photo: string; sample?: true }[] = [
  { name: "Dalbir Nehra", role: "Director", photo: "/reviews/2b.jpg", sample: true },
  { name: "Geeta Nehra", role: "Director", photo: "/reviews/1.jpg", sample: true },
  { name: "Dev Nehra", role: "Chairman", photo: "/reviews/2b.jpg", sample: true },
  { name: "Ravi Singh Dhankhar", role: "CEO and Marketing Head", photo: "/reviews/3.jpg", sample: true },
  { name: "Chirag", role: "CTO", photo: "/reviews/1.jpg", sample: true },
];

/** The people behind the brand, in a moving row like the reviews, with smaller cards and centred words. */
export default function Team() {
  const row = useMovingRow(team.length);
  return (
    <section aria-labelledby="team" className="overflow-hidden py-10 lg:py-14">
      <h2 id="team" className="shout wrap text-center font-display text-[1.375rem] leading-tight text-leaf max-sm:!text-center max-sm:text-ink max-sm:[--shout:2.25rem] sm:text-[1.75rem] lg:text-[2rem]">
        Our team
      </h2>
      <ul ref={row} className="relative mt-2 flex snap-x snap-mandatory overflow-x-auto py-3 [scrollbar-width:none] sm:mt-4 [&::-webkit-scrollbar]:hidden">
        {Array.from({ length: COPIES }, () => team).flat().map((p, i) => (
          <li key={i} aria-hidden={i >= team.length} className="w-[62%] shrink-0 snap-center sm:w-[17rem] lg:w-[20rem]">
            <div className="mx-1.5 h-full overflow-hidden rounded-[1.5rem] bg-white text-center shadow-[0_18px_40px_-28px_rgba(22,32,27,0.45)] ring-1 ring-ink/[0.06] will-change-transform max-sm:rounded-none lg:mx-3">
              <span className="relative block aspect-[5/4] overflow-hidden bg-[#2B2B2B]">
                <Image src={p.photo} alt="" fill sizes="(max-width: 639px) 62vw, 320px" className="object-cover object-[50%_25%] grayscale" />
              </span>
              <span className="block px-3 pb-5 pt-4">
                <span className="bold block text-pretty text-[0.9375rem] font-semibold leading-tight">{p.name}</span>
                <span className="mt-1 block text-pretty text-xs leading-snug text-stone">{p.role}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
      {team.some((p) => p.sample) && <p className="wrap mt-1.5 text-center text-xs text-stone">Sample photos, shown for preview</p>}
    </section>
  );
}
