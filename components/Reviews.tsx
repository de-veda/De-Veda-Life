"use client";

import Image from "next/image";
import { COPIES, useMovingRow } from "@/lib/moving-row";
import { reviews } from "@/lib/reviews";

/** Reviews move along one at a time; whichever is in the middle grows, the rest sit back. */
export default function Reviews() {
  const row = useMovingRow(reviews.length);

  return (
    <section aria-labelledby="reviews" className="overflow-hidden glow bg-shell py-8 max-sm:pb-10 max-sm:pt-12 lg:py-14">
      <h2 id="reviews" className="shout wrap text-center font-display text-[1.625rem] leading-tight text-leaf max-sm:text-white max-sm:[--shout:2.5rem] sm:text-[2rem] lg:text-[2.375rem]">
        What customers say
      </h2>
      <ul ref={row} className="relative mt-2 flex snap-x snap-mandatory overflow-x-auto py-3 [scrollbar-width:none] sm:mt-4 [&::-webkit-scrollbar]:hidden">
        {Array.from({ length: COPIES }, () => reviews).flat().map((r, i) => (
          <li key={i} aria-hidden={i >= reviews.length} className="w-[74%] shrink-0 snap-center sm:w-[23rem] lg:w-[36rem]">
            <figure className="mx-1.5 flex h-full flex-col items-center rounded-[1.5rem] bg-white px-5 pb-5 pt-5 text-center max-sm:items-start max-sm:rounded-none max-sm:p-0 max-sm:pb-5 max-sm:text-left max-sm:text-ink shadow-[0_18px_40px_-28px_rgba(22,32,27,0.45)] will-change-transform lg:mx-3 lg:grid lg:grid-cols-[11rem_1fr] lg:grid-rows-[1fr_auto] lg:gap-x-8 lg:p-5 lg:pr-9 lg:text-left">
              <span className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-[#DDE9DF] text-leaf ring-4 ring-shell max-sm:aspect-[5/4] max-sm:h-auto max-sm:w-full max-sm:rounded-none max-sm:ring-0 sm:h-28 sm:w-28 lg:row-span-2 lg:h-[14rem] lg:w-full lg:rounded-2xl lg:ring-0">
                {r.photo ? <Image src={r.photo} alt="" fill sizes="(max-width: 639px) 75vw, (min-width: 1024px) 220px, 112px" className="object-cover object-[50%_25%]" /> : <span aria-hidden className="font-display text-4xl">{r.name[0]}</span>}
              </span>
              <blockquote className="max-sm:px-4 mt-4 flex-1 text-pretty text-[0.9375rem] leading-relaxed lg:mt-3 lg:text-lg lg:leading-relaxed">{r.text}</blockquote>
              <figcaption className="max-sm:px-4 mt-4 lg:mb-3">
                <span className="bold block font-semibold max-sm:text-lg">{r.name}</span>
                <span className="mt-0.5 block text-[0.8125rem] text-stone">
                  {r.place}, bought {r.product}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {reviews.some((r) => r.sample) && <p className="wrap mt-1.5 text-center text-xs text-stone max-sm:text-white/70">Sample reviews, shown for preview</p>}
    </section>
  );
}
