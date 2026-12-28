"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import ScrubFrames from "@/components/ScrubFrames";
import { bySlug } from "@/lib/products";

const steps = [
  { slug: "seabuckthorn-ashwagandha-juice", verb: "Pour", film: "pour", how: "Shake the bottle, then pour against the marks on its side. They also show how much is left.", tags: ["300 ml", "Marked bottle"], card: "#B9480F" },
  { slug: "shilajit-drops", verb: "Drop", film: "drop-water", how: "Measure it out with the dropper in the cap. The serving size is on the carton.", tags: ["30 ml", "Dropper in the cap"], card: "#7E430D" },
  { slug: "shilajit-gummies", verb: "Chew", film: "chew-man", how: "Two gummies a day, with nothing to measure or mix. One jar lasts a month.", tags: ["60 gummies", "Two a day"], card: "#24160D" },
  { slug: "hair-oil", verb: "Massage", film: "massage-hair", how: "Warm a little in your palms, work it into the scalp, then wash as usual.", tags: ["100 ml", "30 ingredients"], card: "#0F4A36" },
];
const TILT = [-1, 0.8, -0.6, 0.7];

/** One card per product. They stick as you scroll, so each lands on the last like a deck. */
export default function HowToUse() {
  const deck = useRef<HTMLUListElement>(null);

  // Cards further down the pile shrink back a little as new ones land.
  useEffect(() => {
    const el = deck.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    const n = cards.length;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      cards.forEach((c, i) => {
        const t = Math.min(1, Math.max(0, (p - i / n) / (1 - i / n)));
        c.style.transform = `rotate(${TILT[i]}deg) scale(${1 - t * (n - 1 - i) * 0.035})`;
      });
    };
    const on = () => (raf ||= requestAnimationFrame(draw));
    draw();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <section aria-labelledby="how-to-use" className="py-12 lg:py-24">
      <h2 id="how-to-use" className="shout wrap text-center font-display text-[1.625rem] leading-tight text-leaf max-sm:text-ink sm:text-[2rem] lg:text-[2.375rem]">
        How to use
      </h2>
      <ul ref={deck} className="wrap relative mt-6 lg:mt-12">
        {steps.map((s, i) => (
          <li key={s.slug} className="sticky mb-[5vh] last:mb-0 sm:mb-[8vh]" style={{ top: `calc(4.5rem + ${i * 0.8}rem)` }}>
            <Link
              data-card
              href={`/products/${s.slug}`}
              style={{ transform: `rotate(${TILT[i]}deg)`, backgroundColor: s.card }}
              className={`on-leaf group grid origin-top gap-4 overflow-hidden rounded-[1.75rem] p-3 text-paper max-sm:gap-0 max-sm:rounded-none max-sm:p-0 shadow-[0_30px_60px_-36px_rgba(22,32,27,0.65)] sm:gap-8 sm:rounded-[2rem] sm:p-5 md:min-h-[24rem] md:grid-cols-12 lg:min-h-[28rem] lg:gap-12`}
            >
              <span className="relative block aspect-[10/9] overflow-hidden rounded-[1.25rem] max-sm:rounded-none sm:rounded-[1.5rem] md:col-span-5 md:aspect-auto">
                <ScrubFrames name={s.film} className="absolute inset-0 h-full w-full object-cover" />
                {/* on phones the photo melts into the card */}
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 sm:hidden" style={{ background: `linear-gradient(transparent, ${s.card})` }} />
              </span>
              <span className="flex flex-col justify-end px-2 pb-3 max-sm:px-4 max-sm:pb-5 max-sm:pt-1 md:col-span-7 md:py-6 md:pr-6">
                <span className="text-sm font-medium text-paper/75 lg:text-base">{bySlug(s.slug)!.name}</span>
                <span className="shout mt-1.5 block font-display text-[2.75rem] leading-none sm:text-6xl lg:mt-3 lg:text-[6rem]">{s.verb}</span>
                <span className="mt-3 block max-w-[34rem] text-pretty text-[0.9375rem] leading-relaxed text-paper/85 lg:mt-5 lg:text-xl lg:leading-relaxed">{s.how}</span>
                <span className="mt-4 flex flex-wrap items-center gap-2 lg:mt-7">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full max-sm:rounded-none border border-paper/30 px-3 py-1 text-xs font-medium lg:px-4 lg:py-1.5 lg:text-sm">
                      {t}
                    </span>
                  ))}
                  <span aria-hidden className="ml-auto grid h-10 w-10 place-items-center rounded-full max-sm:rounded-none bg-paper text-ink transition-transform duration-300 group-hover:translate-x-1 lg:h-12 lg:w-12">
                    <ArrowRight size={18} />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="wrap mt-8 text-center text-[0.8125rem] leading-relaxed text-stone lg:mt-12">Serving sizes are printed on each carton. If you are pregnant, nursing or on medication, ask your doctor first.</p>
    </section>
  );
}
