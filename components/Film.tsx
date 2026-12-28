"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Sources from "@/components/Sources";
import { products } from "@/lib/products";
import { worlds } from "@/lib/worlds";

/** Plays only while on screen. Neither the clip nor its still is downloaded until it is close. */
function Clip({ name, className, paused = false, onTime }: { name: string; className: string; paused?: boolean; onTime?: (t: number) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    const a = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px" });
    const b = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 });
    a.observe(el);
    b.observe(el);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = ref.current!;
    if (!near) return;
    if (seen && !paused) el.play().catch(() => {}); // phones in low-power mode may refuse: the still picture stays
    else el.pause();
  }, [near, seen, paused]);

  return (
    <video ref={ref} poster={near ? `/video/${name}.webp` : undefined} muted loop playsInline preload="none" aria-hidden tabIndex={-1} onTimeUpdate={onTime && ((e) => onTime(e.currentTarget.currentTime))} className={className}>
      {near && <Sources name={name} />}
    </video>
  );
}

/** The products that have a clip. */
const filmed = products.filter((p) => worlds[p.slug]);
/** When each product comes on in film.mp4, in seconds. */
const CUES = [0, 2.1, 3.85, 5.95];

/** Phones: one fast film of all four. Wider screens: the four products moving side by side. */
export default function Film() {
  const [n, setN] = useState(0);
  const [paused, setPaused] = useState(false); // still pictures for people who ask for less motion
  const now = filmed[n];

  useEffect(() => setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  return (
    <section aria-label="Our products in motion" className="on-leaf bg-ink text-paper">
      <div className="relative aspect-[3/4] max-sm:aspect-[4/5.6] overflow-hidden sm:hidden">
        <Clip name="film" paused={paused} onTime={(t) => setN(CUES.reduce((k, c, i) => (t >= c ? i : k), 0))} className="absolute inset-0 h-full w-full object-cover" />
        <Link href={`/products/${now.slug}`} className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-transparent p-5 pb-7">
          <span key={now.slug} className="w-full [animation:appear_250ms_ease-out_both]">
            <span className="shout block [--shout:3rem]">{now.short}</span>
            <span className="mt-5 grid h-[3.125rem] w-1/2 place-items-center bg-white text-[0.9375rem] font-bold text-ink">Shop now</span>
          </span>
        </Link>
      </div>

      <div className="relative hidden grid-cols-4 sm:grid">
        {filmed.map((p) => (
          <Link key={p.slug} href={`/products/${p.slug}`} className="group relative block h-[clamp(24rem,72svh,42rem)] overflow-hidden">
            <Clip name={p.slug} paused={paused} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent p-5 lg:p-7">
              <span className="flex items-center gap-2 font-display text-lg leading-tight lg:text-2xl">
                {p.short}
                <ArrowRight size={18} aria-hidden className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
