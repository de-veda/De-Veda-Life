"use client";

import { useEffect, useRef } from "react";

const COUNT = 36;

/**
 * A short film played by the scroll: down runs it forward, up runs it back. The frames are
 * in public/scrub/<name>. It lives in a sticky card of a deck (ul > li), and runs from when
 * its card comes into view until the next card has started to cover it.
 */
export default function ScrubFrames({ name, className = "" }: { name: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const li = el?.closest("li");
    const deck = li?.parentElement;
    const ctx = el?.getContext("2d");
    if (!el || !li || !deck || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frames: HTMLImageElement[] = [];
    const ready = (i: number) => frames[i]?.complete && frames[i].naturalWidth > 0;
    let at = -1; // where the film is, 0 to 1; it eases after the scroll
    let shown = -1;
    let raf = 0;

    const target = () => {
      // Where the card would be if it did not stick.
      let top = deck.getBoundingClientRect().top;
      for (let c = deck.firstElementChild as HTMLElement; c && c !== li; c = c.nextElementSibling as HTMLElement) top += c.offsetHeight + parseFloat(getComputedStyle(c).marginBottom);
      const vh = window.innerHeight;
      const from = vh * 0.7;
      const last = !li.nextElementSibling;
      const to = parseFloat(getComputedStyle(li).top) - (last ? 0 : li.offsetHeight * 0.3);
      return Math.min(1, Math.max(0, (from - top) / (from - to)));
    };

    const tick = () => {
      raf = 0;
      const goal = target();
      at = at < 0 ? goal : at + (goal - at) * 0.2;
      if (Math.abs(goal - at) < 0.002) at = goal;
      const want = Math.round(at * (COUNT - 1));
      let i = want;
      while (i > 0 && !ready(i)) i--; // still loading: the nearest earlier frame
      if (ready(i) && i !== shown) {
        ctx.drawImage(frames[i], 0, 0, el.width, el.height);
        shown = i;
      }
      if (at !== goal) raf = requestAnimationFrame(tick);
    };
    const go = () => void (raf ||= requestAnimationFrame(tick));

    const load = () => {
      // every eighth frame first, then the ones between: the film can follow the scroll long before all are here
      for (const step of [8, 4, 2, 1])
        for (let i = 0; i < COUNT; i += step) {
          if (frames[i]) continue;
          const im = (frames[i] = new Image());
          im.onload = go;
          im.src = `/scrub/${name}/${String(i).padStart(2, "0")}.webp`;
        }
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        load();
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(li);
    window.addEventListener("scroll", go, { passive: true });
    window.addEventListener("resize", go);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", go);
      window.removeEventListener("resize", go);
      frames.forEach((f) => (f.onload = null));
    };
  }, [name]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/scrub/${name}/18.webp`} alt="" loading="lazy" className={className} />
      <canvas ref={canvas} aria-hidden width={640} height={576} className={className} />
    </>
  );
}
