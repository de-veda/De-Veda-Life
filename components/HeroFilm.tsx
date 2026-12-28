"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Sources from "@/components/Sources";

/** The phone hero: one film from the berry to the people who use it, filling the screen behind the header. */
export default function HeroFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = film.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return el.pause();
    if (!el.paused && el.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) setPlaying(true); // it started before this ran
    el.muted = true; // React leaves this off the first HTML, and phones only autoplay muted video
    // iPhones in Low Power Mode refuse to autoplay and draw a play button on the video. The film stays
    // invisible over its still until it really plays (onPlaying), and the first tap anywhere starts it.
    let seen = false; // never true on wide screens, where this section is hidden and the film is not loaded
    const play = () => {
      if (!seen || !el.paused || document.hidden) return;
      if (el.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) el.load(); // opened wide, then made phone-sized
      el.play().catch(() => {});
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) play();
      else el.pause();
    });
    io.observe(el);
    document.addEventListener("touchend", play, { passive: true });
    document.addEventListener("click", play);
    document.addEventListener("visibilitychange", play); // coming back from another app or tab
    return () => {
      io.disconnect();
      document.removeEventListener("touchend", play);
      document.removeEventListener("click", play);
      document.removeEventListener("visibilitychange", play);
    };
  }, []);

  return (
    <section aria-label="DÉ VEDA" className="on-leaf relative isolate flex h-[calc(100svh-2.375rem)] max-h-[54rem] min-h-[30rem] flex-col justify-end overflow-hidden bg-[#141A1C] text-white sm:hidden">
      <div aria-hidden className="absolute inset-0 -z-20 bg-[url(/video/hero-phone-16.webp)] bg-cover bg-center" />
      <video ref={film} onPlaying={() => setPlaying(true)} autoPlay muted loop playsInline preload="auto" aria-hidden tabIndex={-1} className={`absolute inset-0 -z-20 h-full w-full object-cover ${playing ? "" : "opacity-0"}`}>
        <Sources name="hero-phone-16" media="(max-width: 639.98px)" />
      </video>
      {/* dark where the header and words sit, with a low green and gold glow along the bottom */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,.62),transparent_22%,transparent_42%,rgba(0,0,0,.76)_76%,rgba(0,0,0,.88))]" />
      <div aria-hidden className="absolute inset-x-[-20%] bottom-[-8.5rem] -z-10 h-[15rem] bg-[radial-gradient(closest-side_at_32%_50%,rgba(20,110,76,.6),transparent),radial-gradient(closest-side_at_68%_55%,rgba(205,140,40,.48),transparent)] blur-2xl" />

      <div className="px-5 pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))]">
        <p>
          <span className="block font-albert text-[1.0625rem] font-medium">Rooted in Veda.</span>
          <span className="mt-1.5 block font-archivo text-[5rem] font-extrabold uppercase leading-[0.88] tracking-[-0.03em] [font-stretch:88%]">
            Rising
            <br />
            in you.
          </span>
        </p>
        <div className="mt-7 grid grid-cols-2 gap-3 font-albert text-[0.9375rem] font-bold">
          <Link href="#range" className="grid h-[3.125rem] place-items-center bg-white text-ink transition-transform active:scale-[0.98]">
            Shop now
          </Link>
          <Link href="#how-to-use" className="grid h-[3.125rem] place-items-center border border-white/80 transition-transform active:scale-[0.98]">
            How to use
          </Link>
        </div>
      </div>
    </section>
  );
}
