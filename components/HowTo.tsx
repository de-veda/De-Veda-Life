"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/products";
import { worlds } from "@/lib/worlds";

const HOLD = 4500; // ms each one stays

/** One photo and one line on how to take each product. They change softly by themselves until someone picks. */
export default function HowTo() {
  const box = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(false);
  const [seen, setSeen] = useState(false);
  const playing = seen && !picked;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((n) => (n + 1) % products.length), HOLD);
    return () => clearTimeout(t);
  }, [playing, i]);

  return (
    <section ref={box} aria-labelledby="how-to" className="wrap pb-16 lg:pb-24">
      <div className="overflow-hidden rounded-[1.5rem] bg-shell sm:rounded-[2rem] md:grid md:grid-cols-[1.15fr_1fr]">
        <div className="relative aspect-[5/4] overflow-hidden md:aspect-auto md:min-h-[25rem]">
          {products.map((p, n) => (
            <Image
              key={p.slug}
              src={`/hero/${p.slug}.jpg`}
              alt=""
              fill
              sizes="(min-width: 768px) 55vw, 110vw"
              className={`object-cover object-[76%_50%] transition-[opacity,transform] ease-out ${n === i ? "scale-105 opacity-100 [transition-duration:900ms,6000ms]" : "scale-100 opacity-0 [transition-duration:900ms,0ms] [transition-delay:0ms,900ms]"}`}
            />
          ))}
        </div>

        <div className="flex flex-col p-5 pt-6 sm:p-8 lg:p-12">
          <h2 id="how-to" className="font-display text-[1.625rem] leading-tight text-leaf sm:text-[2rem] lg:text-[2.375rem]">
            A small daily habit
          </h2>
          {/* all four sit in one cell, so the height never jumps */}
          <div className="mt-3 grid lg:mt-5">
            {products.map((p, n) => (
              <div key={p.slug} aria-hidden={n !== i} className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out ${n === i ? "delay-150" : "invisible translate-y-2 opacity-0"}`}>
                <p className="max-w-[40ch] leading-relaxed text-stone lg:text-lg">{p.use.split(". ")[0].replace(/\.$/, "")}.</p>
                <Link href={`/products/${p.slug}`} className="link mt-3 inline-block text-[0.9375rem] font-semibold text-leaf">
                  {p.name}
                </Link>
              </div>
            ))}
          </div>
          <div role="group" aria-label="Choose a product" className="mt-6 grid grid-cols-4 gap-2.5 md:mt-auto md:pt-8 lg:gap-4">
            {products.map((p, n) => (
              <button
                key={p.slug}
                type="button"
                aria-pressed={n === i}
                aria-label={`${worlds[p.slug].verb}: ${p.name}`}
                onClick={() => {
                  setPicked(true);
                  setI(n);
                }}
                className={`pb-1 text-left text-[0.9375rem] font-medium transition-colors duration-300 ${n === i ? "text-leaf" : "text-stone hover:text-leaf"}`}
              >
                <span aria-hidden className="mb-2.5 block h-0.5 overflow-hidden rounded-full bg-leaf/15">
                  {n === i && <span key={String(playing)} className="block h-full origin-left bg-leaf" style={playing ? { animation: `fill ${HOLD}ms linear both` } : undefined} />}
                </span>
                {worlds[p.slug].verb}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
