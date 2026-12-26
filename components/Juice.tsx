"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import AddToBag from "@/components/AddToBag";
import { inr } from "@/lib/format";
import { bySlug } from "@/lib/products";

/*
 * The real bottle has a clear strip marked in ml. Scrolling past "pours" it:
 * a picture of the empty strip is uncovered from the top, lined up with the
 * marks printed on the glass (240 sits at 34.1% of the height, each 30 ml is 8.35%).
 */
const juice = bySlug("seabuckthorn-ashwagandha-juice")!;
const FULL = 240;
const LOW = 30;
const at = (ml: number) => 34.1 + ((FULL - ml) / 30) * 8.35;

export default function Juice() {
  const bottle = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = bottle.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      // starts when the bottle's middle is low on screen, done as it nears the top
      const t = Math.min(1, Math.max(0, (h * 0.78 - (r.top + r.height * 0.5)) / (h * 0.62)));
      const ml = FULL - t * (FULL - LOW);
      el.style.setProperty("--level", `${at(ml)}%`);
      if (label.current) label.current.textContent = `${Math.round(ml / 5) * 5} ml`;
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
    <section id="juice" className="bg-shell">
      <div className="wrap grid gap-x-12 gap-y-12 py-20 md:grid-cols-2 lg:py-28">
        <div className="md:self-end">
          <h2 className="h2 max-w-[13ch]">The bottle keeps count</h2>
          <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-stone">A clear strip runs down the side of the juice bottle, marked from top to bottom. Pour against it, and see what is left without opening the cap.</p>
        </div>
        <div className="flex justify-center md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
          <div ref={bottle} className="standing relative isolate mr-20 h-[34rem] lg:h-[44rem]" style={{ aspectRatio: "409 / 1700", ["--level" as string]: "34.1%" }}>
            <Image src="/products/seabuckthorn-ashwagandha-juice.webp" alt="Juice bottle with a clear strip down one side, marked in millilitres" fill sizes="190px" className="object-contain" />
            <Image src="/products/juice-strip-empty.webp" alt="" fill sizes="190px" className="object-contain" style={{ clipPath: "inset(0 0 calc(100% - var(--level)) 0)" }} />
            <span aria-hidden className="absolute left-[82%] flex -translate-y-1/2 items-center gap-2.5" style={{ top: "var(--level)" }}>
              <span className="h-px w-12 bg-ink" />
              <span ref={label} className="whitespace-nowrap font-display text-3xl tabular-nums lg:text-4xl">
                240 ml
              </span>
            </span>
          </div>
        </div>
        <div className="md:self-start">
          <Link href={`/products/${juice.slug}`} className="block font-display text-2xl leading-snug sm:text-3xl">
            {juice.name}
          </Link>
          <p className="mt-2 text-stone">{juice.line}</p>
          <p className="mt-4 text-lg font-semibold tabular-nums">
            {inr(juice.price)} <span className="font-normal text-stone">for {juice.size}</span>
          </p>
          <AddToBag product={juice} className="mt-5 max-w-[15rem]" />
        </div>
      </div>
    </section>
  );
}
