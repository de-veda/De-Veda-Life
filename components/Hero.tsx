"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AddToBag from "@/components/AddToBag";
import Ring from "@/components/Ring";
import { inr } from "@/lib/format";
import { products, type Prop } from "@/lib/products";

/*
 * The products take turns on a small round stage. On phones it tucks in beside the
 * short headline lines; on desktop it sits on the right with a ring of ingredients
 * turning around it and a row of bottles to pick from.
 */

const HOLD = 1500; // ms from one product to the next
const GLIDE = "duration-[550ms] ease-[cubic-bezier(.4,.1,.2,1)]";

// One steady ring for the whole range, so it never restarts as the products change.
const RING = ["Seabuckthorn", "Ashwagandha", "Himalayan shilajit", "Bhringraj", "Amla", "Brahmi", "Hibiscus", "Rosemary", "Neem", "Sandalwood", "Jatamansi", "Shikakai", "Fenugreek"];

function PropImage({ x, on, delay, style, className }: { x: Prop; on: boolean; delay: number; style: React.CSSProperties; className: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute transition-[opacity,transform] ${on ? "duration-[380ms] [transition-timing-function:cubic-bezier(.34,1.5,.64,1)]" : "scale-50 opacity-0 duration-300"} ${className}`}
      style={{ ...style, width: `${x.width}%`, transitionDelay: on ? `${delay}ms` : "0ms" }}
    >
      <span className="still block" style={x.float ? { animation: `bob ${x.float}s ease-in-out infinite alternate` } : undefined}>
        <Image src={x.src} alt="" width={300} height={300} sizes="(min-width: 1024px) 160px, 18vw" className="h-auto w-full" style={{ rotate: `${x.rotate}deg` }} />
      </span>
    </span>
  );
}

export default function Hero() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(false); // someone chose one: stop cycling
  const [over, setOver] = useState(false);
  const now = products[i];

  useEffect(() => {
    if (picked || over || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => !document.hidden && setI((n) => (n + 1) % products.length), HOLD);
    return () => clearInterval(t);
  }, [picked, over]);

  return (
    <section className="overflow-x-clip">
      <div className="wrap relative grid items-center gap-x-10 pb-12 pt-7 sm:pt-10 lg:grid-cols-2 lg:pb-16 lg:pt-10">
        <div className="relative z-10">
          <h1 className="font-display text-[length:min(12vw,17svh,5.5rem)] leading-[1] tracking-[-0.025em] text-ink lg:text-[length:min(4.9vw,4.5rem)] lg:leading-[1.05]">
            {[
              ["Rooted", "in Veda."],
              ["Rising", "in you."],
            ].map(([a, b], n) => (
              <span key={a} className="block">
                {[a, b].map((w, k) => (
                  <span key={w} className="block overflow-hidden pb-[0.12em] lg:inline-block lg:align-top">
                    <span className="block [animation:rise_900ms_cubic-bezier(.16,1,.3,1)_both]" style={{ animationDelay: `${60 + (n * 2 + k) * 70}ms` }}>
                      {w}
                      {k === 0 && <span className="hidden lg:inline">&nbsp;</span>}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div className="[animation:appear_700ms_cubic-bezier(.16,1,.3,1)_450ms_both]">
            <p className="mt-5 max-w-[36ch] text-[1.0625rem] leading-relaxed text-stone lg:text-lg lg:leading-relaxed">Seabuckthorn juice, Himalayan shilajit and a hair oil of thirty Ayurvedic ingredients.</p>
            <Link href="#range" className="btn btn-leaf mt-6 px-8 lg:mt-7">
              Shop the range
            </Link>
          </div>
        </div>

        {/* Stage */}
        <div
          className="absolute right-[-5vw] top-3 w-[min(49vw,62svh,27rem)] sm:right-0 sm:top-6 lg:static lg:w-auto"
          onPointerEnter={(e) => e.pointerType === "mouse" && setOver(true)}
          onPointerLeave={() => setOver(false)}
          onFocusCapture={() => setPicked(true)}
        >
          <div className="relative mx-auto aspect-[56/70] w-full lg:aspect-square lg:max-w-[min(29rem,55svh)]">
            <div aria-hidden className="absolute inset-x-[4%] bottom-[2%] aspect-square rounded-full transition-colors duration-500 [animation:disc_900ms_cubic-bezier(.16,1,.3,1)_both] lg:inset-[9%] lg:bottom-auto" style={{ backgroundColor: now.tint }} />
            <div aria-hidden className="absolute inset-0 hidden lg:block">
              <Ring words={RING} />
            </div>

            {products.map((p, n) => {
              const on = n === i;
              const left = n === (i + products.length - 1) % products.length; // the one that was just here
              return (
                <div key={p.slug} className={`absolute inset-0 ${on ? "z-10" : "pointer-events-none"}`}>
                  {/* the product and anything lying beside it share one ground line */}
                  <div
                    className={`absolute inset-x-0 bottom-[7%] top-0 flex items-end justify-center transition-[opacity,transform] lg:bottom-[11%] lg:top-[-4%] ${GLIDE} ${
                      on ? "" : left ? "-translate-x-[38%] opacity-0" : "translate-x-[38%] opacity-0"
                    }`}
                  >
                    <Link
                      href={`/products/${p.slug}`}
                      tabIndex={on ? 0 : -1}
                      aria-hidden={!on}
                      aria-label={`${p.name}, ${inr(p.price)}`}
                      className={`standing relative z-10 block origin-bottom transition-transform ${GLIDE} ${on ? "" : left ? "-rotate-6" : "rotate-6"}`}
                      style={{ height: `${p.height === 44 ? 50 : p.height}%`, aspectRatio: `${p.image.width} / ${p.image.height}` }}
                    >
                      <span className="block h-full origin-bottom [animation:stand_1000ms_cubic-bezier(.2,1.3,.4,1)_both]">
                        <span className="still relative block h-full origin-bottom" style={{ animation: "sway 4.5s ease-in-out infinite alternate" }}>
                          <Image src={p.image.src} alt="" fill sizes="(min-width: 1024px) 260px, 36vw" priority={n === 0} className="object-contain" />
                        </span>
                      </span>
                    </Link>
                    {p.props.filter((x) => x.float === 0).map((x, k) => (
                      <PropImage key={k} x={x} on={on} delay={90} style={{ left: `${x.left}%`, bottom: "-2.5%" }} className="z-20" />
                    ))}
                  </div>
                  {/* berries, gummies and leaves in the air */}
                  {p.props.filter((x) => x.float > 0).map((x, k) => (
                    <PropImage key={k} x={x} on={on} delay={70 + k * 45} style={{ left: `${x.left}%`, top: `${x.top}%` }} className={x.wideOnly ? "hidden lg:block" : ""} />
                  ))}
                </div>
              );
            })}
          </div>

          {/* Pick a product (desktop) */}
          <div className="relative z-20 mx-auto mt-3 hidden w-fit max-w-full items-center gap-6 lg:flex">
            <div role="group" aria-label="Choose a product" className="flex shrink-0 items-end gap-1">
              {products.map((p, n) => (
                <button
                  key={p.slug}
                  type="button"
                  aria-label={p.name}
                  aria-pressed={n === i}
                  onClick={() => {
                    setPicked(true);
                    setI(n);
                  }}
                  className={`flex h-14 w-10 items-end justify-center rounded-xl border-b-2 pb-1.5 transition-[border-color,opacity] duration-300 ${n === i ? "border-leaf" : "border-transparent opacity-55 hover:opacity-100"}`}
                >
                  <Image src={p.image.src} alt="" width={p.image.width} height={p.image.height} sizes="48px" className="w-auto" style={{ height: `${p.height * 0.92}%` }} />
                </button>
              ))}
            </div>
            <div className="w-[9.5rem] shrink-0">
              <p className="truncate font-medium">{now.short}</p>
              <p className="text-sm tabular-nums text-stone">
                {now.size}, {inr(now.price)}
              </p>
            </div>
            <AddToBag key={now.slug} product={{ slug: now.slug, name: now.name }} className="hidden w-36 shrink-0 xl:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
