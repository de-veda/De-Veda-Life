"use client";

import Image from "next/image";
import { COPIES, useMovingRow } from "@/lib/moving-row";
import { team } from "@/lib/team";

/** The people behind the brand, in a moving row like the reviews, with smaller cards and centred words. Photos are black and white, and turn to colour in the middle. */
export default function Team() {
  const row = useMovingRow(team.length);
  return (
    <section aria-labelledby="team" className="overflow-hidden py-7 lg:py-8">
      <h2 id="team" className="shout wrap text-center font-display text-[1.125rem] leading-tight text-leaf max-sm:!text-center max-sm:text-ink max-sm:[--shout:1.625rem] sm:text-[1.375rem] lg:text-[1.5rem]">
        Our team
      </h2>
      <ul ref={row} className="relative mt-1 flex snap-x snap-mandatory overflow-x-auto py-3 [scrollbar-width:none] sm:mt-2 [&::-webkit-scrollbar]:hidden">
        {Array.from({ length: COPIES }, () => team).flat().map((p, i) => (
          <li key={i} aria-hidden={i >= team.length} className="w-[39%] shrink-0 snap-center sm:w-[10.5rem] lg:w-[12rem]">
            <div className="mx-1 h-full overflow-hidden rounded-[1.5rem] bg-white text-center shadow-[0_18px_40px_-28px_rgba(22,32,27,0.45)] ring-1 ring-ink/[0.06] will-change-transform max-sm:rounded-none lg:mx-2">
              <span className="relative block aspect-[4/5] overflow-hidden bg-[#2B2B2B]">
                <Image src={p.photo} alt="" fill sizes="(max-width: 639px) 39vw, 192px" className="object-cover object-[50%_25%] [filter:grayscale(var(--away,1))]" />
              </span>
              <span className="block px-2 pb-3.5 pt-2.5">
                <span className="bold block text-pretty text-[0.8125rem] font-semibold leading-tight">{p.name}</span>
                <span className="mt-1 block text-pretty text-xs font-semibold leading-snug text-leaf">{p.role}</span>
                <span className="mt-1.5 block text-balance text-xs leading-snug text-stone">{p.line}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
      {team.some((p) => p.sample) && <p className="wrap mt-1.5 text-center text-xs text-stone">Sample photos, shown for preview</p>}
    </section>
  );
}
