"use client";

import { useEffect, useRef } from "react";

const HOLD = 3200; // ms each card stays in the middle
export const COPIES = 5; // the row repeats, so it never reaches an end

/**
 * A row of cards that moves along one at a time: whichever is in the middle grows, the rest sit back.
 * Give the list this ref, and draw its `n` cards COPIES times. Used by the reviews and the team.
 */
export function useMovingRow(n: number) {
  const row = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const middle = (c: HTMLElement) => c.offsetLeft + c.offsetWidth / 2 - el.clientWidth / 2;
    const nearest = () => cards.reduce((best, c, i) => (Math.abs(middle(c) - el.scrollLeft) < Math.abs(middle(cards[best]) - el.scrollLeft) ? i : best), 0);

    const size = () => {
      for (const c of cards) {
        const away = Math.min(1, Math.abs(middle(c) - el.scrollLeft) / c.offsetWidth);
        const inner = c.firstElementChild as HTMLElement;
        inner.style.transform = `scale(${1 - away * 0.14})`;
        inner.style.opacity = String(1 - away * 0.45);
        inner.style.setProperty("--away", away.toFixed(2)); // 0 in the middle, 1 at the sides: for a card's own effects
      }
    };
    /** Step back to the same card in the middle set, where nothing looks different. */
    const recentre = () => {
      const i = nearest();
      const home = Math.floor(COPIES / 2) * n + (i % n);
      if (i !== home) el.scrollTo({ left: el.scrollLeft + middle(cards[home]) - middle(cards[i]), behavior: "instant" });
    };

    el.scrollTo({ left: middle(cards[Math.floor(COPIES / 2) * n]), behavior: "instant" });
    size();

    let raf = 0;
    let settle: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      raf ||= requestAnimationFrame(() => {
        raf = 0;
        size();
      });
      clearTimeout(settle);
      settle = setTimeout(recentre, 160);
    };
    let held = false;
    let wait = 0;
    let seen = false;
    const hold = () => (held = true);
    const release = () => {
      held = false;
      wait = Date.now() + 2500;
    };
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const timer = setInterval(() => {
      if (calm || held || !seen || document.hidden || Date.now() < wait) return;
      el.scrollTo({ left: middle(cards[Math.min(cards.length - 1, nearest() + 1)]), behavior: "smooth" });
    }, HOLD);

    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", size);
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("touchend", release);
    el.addEventListener("touchcancel", release);
    el.addEventListener("mouseenter", hold);
    el.addEventListener("mouseleave", release);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
      clearInterval(timer);
      io.disconnect();
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", size);
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("touchend", release);
      el.removeEventListener("touchcancel", release);
      el.removeEventListener("mouseenter", hold);
      el.removeEventListener("mouseleave", release);
    };
  }, [n]);

  return row;
}
