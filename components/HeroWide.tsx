"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Sources from "@/components/Sources";
import { useHeroFilm } from "@/lib/hero-film";
import { shop } from "@/lib/shop";

/**
 * NOT IN USE YET. It waits for a clean, licensed export of the wide film: hero-wide-1 in public/video, in the three formats
 * of components/Sources.tsx plus a still, hero-wide-1.webp. Then use it in app/page.tsx in place of <Hero />.
 *
 * The hero on tablets and laptops: the wide film, whole, because its words run close to the edges. Where the screen is
 * wider than the film, the film's own colours light up the space beside it.
 */
export default function HeroWide() {
  const { film, playing, onPlaying } = useHeroFilm();
  const light = useRef<HTMLCanvasElement>(null);

  // A tiny copy of the picture, blurred by CSS: enough for the light, and almost no work.
  useEffect(() => {
    if (!playing) return;
    const ctx = light.current?.getContext("2d");
    const draw = () => film.current && !film.current.paused && ctx?.drawImage(film.current, 0, 0, 32, 18);
    draw();
    const t = setInterval(draw, 125);
    return () => clearInterval(t);
  }, [playing, film]);

  return (
    <section aria-label="DÉ VEDA" className="on-leaf relative isolate hidden overflow-hidden bg-[#0B0D0C] text-white sm:block">
      <canvas ref={light} aria-hidden width={32} height={18} className={`absolute inset-0 -z-10 h-full w-full scale-110 blur-3xl transition-opacity duration-1000 ${playing ? "opacity-70" : "opacity-0"}`} />
      <Link href="/products/seabuckthorn-ashwagandha-juice" aria-label="See our Seabuckthorn Ashwagandha Juice" className="relative mx-auto block aspect-video min-h-[22rem] max-w-full bg-[url(/video/hero-wide-1.webp)] bg-cover bg-center" style={{ width: "calc((100svh - 11rem) * 16 / 9)" }}>
        <video ref={film} onPlaying={onPlaying} autoPlay muted loop playsInline preload="auto" aria-hidden tabIndex={-1} className={`absolute inset-0 h-full w-full object-cover ${playing ? "" : "opacity-0"}`}>
          <Sources name="hero-wide-1" media="(min-width: 640px)" hd />
        </video>
      </Link>
      <div className="bg-[#0B0D0C]/85">
        <div className="wrap flex min-h-[4.375rem] items-center justify-between gap-6 py-2.5">
          <p className="font-display text-lg lg:text-xl">{shop.tagline}</p>
          <div className="flex shrink-0 gap-3">
            <Link href="#range" className="btn bg-white text-ink hover:bg-cream">
              Shop now
            </Link>
            <Link href="#how-to-use" className="btn border border-white/60 hover:border-white">
              How to use
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
