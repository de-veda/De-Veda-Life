"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import RangeScene from "@/components/RangeScene";
import WorldScene from "@/components/WorldScene";
import { inr } from "@/lib/format";
import { products } from "@/lib/products";
import { worlds } from "@/lib/worlds";

const HOLD = 3400; // ms each world stays

// The first slide is the whole range together; then one per product (the drops have no slide of their own).
const slides = [
  { slug: "range", href: "#range", label: "All", title: "Our products", note: "Juice, shilajit and hair oil", strip: "#4A3018" },
  ...products.filter((p) => worlds[p.slug] && p.slug !== "shilajit-drops").map((p) => ({ slug: p.slug, href: `/products/${p.slug}`, label: worlds[p.slug].verb, title: p.short, note: `${p.size}, ${inr(p.price)}`, strip: worlds[p.slug].strip })),
];

type View = { i: number; prev: number; last: number };
const show = (v: View, i: number): View => (i === v.i ? v : { i, prev: v.i, last: i || v.last });
/** On its own the range comes back between products: range, juice, range, gummies, range, hair oil. */
const next = (v: View) => show(v, v.i ? 0 : (v.last % (slides.length - 1)) + 1);

/** A slide's own words. They sit inside the slide, so they are drawn across with its picture. */
function Words({ slide, main, on }: { slide: (typeof slides)[number]; main: boolean; on: boolean }) {
  const all = slide.slug === "range"; // its picture already carries the name, so phones show it clean
  const Heading = main ? "h1" : "p"; // the line is the same on every slide: one real heading is enough
  return (
    <div className="wrap absolute inset-0 z-10 flex flex-col justify-center pb-7 pt-3 sm:pb-20 sm:pt-6">
      <Heading aria-hidden={main ? undefined : true} className={`font-rozha text-[2rem] leading-[1.08] sm:text-[length:clamp(2.25rem,4vw,3.75rem)] ${all ? "max-sm:sr-only" : ""}`}>
        {[
          ["Rooted", "in Veda."],
          ["Rising", "in you."],
        ].map(([a, b]) => (
          <span key={a} className="block">
            {a} <br className="sm:hidden" />
            {b}
          </span>
        ))}
      </Heading>
      <Link
        href={slide.href}
        tabIndex={on ? undefined : -1}
        aria-label={`${slide.title}, ${slide.note}`}
        className={`mt-3.5 w-fit max-w-[52%] sm:mt-5 ${all ? "max-sm:absolute max-sm:inset-0 max-sm:mt-0 max-sm:w-full max-sm:max-w-none" : ""}`}
      >
        <span className={`block text-[1rem] font-semibold leading-snug sm:text-xl ${all ? "max-sm:hidden" : ""}`}>{slide.title}</span>
        <span className={`mt-0.5 block text-[0.9375rem] tabular-nums sm:text-lg ${all ? "max-sm:hidden" : ""}`}>{slide.note}</span>
        <span aria-hidden className="mt-5 hidden h-11 items-center gap-2 rounded-full bg-cream px-6 text-[0.9375rem] font-semibold text-ink transition-transform duration-200 hover:scale-[1.03] sm:inline-flex">
          {all ? "See our products" : "Shop now"}
          <ArrowRight size={16} />
        </span>
      </Link>
    </div>
  );
}

export default function Hero() {
  const [{ i, prev }, setView] = useState<View>({ i: 0, prev: -1, last: 0 });
  const [picked, setPicked] = useState(false); // someone chose or swiped: stop moving on
  const [over, setOver] = useState(false);
  const [calm, setCalm] = useState(false);
  const touch = useRef<number | null>(null);
  const now = slides[i];
  const playing = !picked && !over && !calm;

  useEffect(() => setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  // The delivery strip above the header takes the colour of the set on show.
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--strip", now.strip);
    return () => void root.removeProperty("--strip");
  }, [now.strip]);

  const go = (n: number) => setView((v) => show(v, n));
  const step = (d: number) => setView((v) => show(v, (v.i + d + slides.length) % slides.length));

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => !document.hidden && setView(next), HOLD);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <section
      aria-label="Dé Veda products"
      className="on-colour relative isolate h-[clamp(17.5rem,43svh,21.5rem)] w-full overflow-hidden font-albert text-cream sm:h-[clamp(21rem,33.33vw,42rem)]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOver(true)}
      onPointerLeave={() => setOver(false)}
      onFocusCapture={() => setPicked(true)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = touch.current === null ? 0 : e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(d) < 45) return;
        setPicked(true);
        step(d < 0 ? 1 : -1);
      }}
    >
      {slides.map((p, n) => (
        <div
          key={p.slug}
          className={`absolute inset-0 ${
            n === i
              ? prev < 0
                ? "z-20"
                : "z-20 [animation:wipe_850ms_cubic-bezier(.65,0,.15,1)_both]"
              : n === prev
                ? "z-10 [animation:slip_850ms_cubic-bezier(.65,0,.15,1)_both]"
                : "invisible"
          }`}
        >
          {p.slug === "range" ? <RangeScene /> : <WorldScene slug={p.slug} />}
          <Words slide={p} main={n === 0} on={n === i} />
        </div>
      ))}

      <div className="wrap pointer-events-none absolute inset-x-0 bottom-1 z-30 flex justify-center sm:bottom-5 sm:justify-start">
        <div role="group" aria-label="Choose a product" className="pointer-events-auto flex gap-2 sm:gap-6">
          {slides.map((p, n) => (
            <button
              key={p.slug}
              type="button"
              aria-pressed={n === i}
              aria-label={`${p.label}: ${p.title}`}
              onClick={() => {
                setPicked(true);
                go(n);
              }}
              className={`py-2 text-left text-base font-medium transition-opacity duration-300 sm:min-w-[4.75rem] ${n === i ? "" : "opacity-70 hover:opacity-100"}`}
            >
              <span className="hidden sm:block">{p.label}</span>
              <span aria-hidden className="block h-[3px] w-7 overflow-hidden rounded-full bg-cream/30 sm:mt-2 sm:w-full">
                {n === i && <span key={String(playing)} className="block h-full origin-left bg-cream" style={playing ? { animation: `fill ${HOLD}ms linear both` } : undefined} />}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
