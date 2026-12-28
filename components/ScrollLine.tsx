"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** A hairline along the very top that fills to the right as the page is scrolled. */
export default function ScrollLine() {
  const line = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    let raf = 0;
    const draw = () => {
      raf = 0;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const p = room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0;
      if (line.current) line.current.style.transform = `scaleX(${p})`;
    };
    const on = () => void (raf ||= requestAnimationFrame(draw));
    draw();
    const ro = new ResizeObserver(on); // the page grows as pictures arrive
    ro.observe(document.body);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [path]);

  return <div ref={line} aria-hidden style={{ transform: "scaleX(0)" }} className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#06170F]" />;
}
