"use client";

import { useEffect, useRef, useState } from "react";

/** Plays a film at the top of the page. Give the video `ref={film}` and `onPlaying={onPlaying}`, and hide it until `playing`. */
export function useHeroFilm() {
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
    let seen = false; // never true on the screen size this film is not for: its section is hidden there and nothing is loaded
    const play = () => {
      if (!seen || !el.paused || document.hidden) return;
      if (el.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) el.load(); // the window changed size and this film has just come on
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

  return { film, playing, onPlaying: () => setPlaying(true) };
}
