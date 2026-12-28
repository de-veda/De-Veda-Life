"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const got = new Map<string, HTMLImageElement>(); // kept, so the picture is already unpacked when its page opens

/**
 * Phones: gets the big picture of a product page before the page is opened, so it is there at once.
 * Quietly for the product cards on screen, and straight away for any product link the moment a finger lands on it.
 */
export default function Warm({ shots }: { shots: Record<string, string> }) {
  const path = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(max-width: 639.98px)").matches) return;
    const get = (link: Element | null, fetchPriority: "high" | "low") => {
      const src = shots[link?.getAttribute("href")?.split("/")[2] ?? ""];
      if (!src || got.has(src)) return;
      const im = new Image();
      im.fetchPriority = fetchPriority;
      im.src = src;
      got.set(src, im);
    };
    const touch = (e: Event) => get((e.target as Element).closest('a[href^="/products/"]'), "high");
    document.addEventListener("pointerdown", touch, { passive: true });

    // Nothing extra for people saving data or on a very slow line.
    const line = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const io = new IntersectionObserver((all) => all.forEach((e) => e.isIntersecting && get(e.target, "low")));
    const watch = () => document.querySelectorAll("a[data-card-link]").forEach((a) => io.observe(a));
    if (!line?.saveData && !/2g/.test(line?.effectiveType ?? "")) {
      if (document.readyState === "complete") watch();
      else window.addEventListener("load", watch, { once: true });
    }
    return () => {
      io.disconnect();
      document.removeEventListener("pointerdown", touch);
      window.removeEventListener("load", watch);
    };
  }, [path, shots]);

  return null;
}
