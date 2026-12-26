"use client";

import { useEffect, useRef } from "react";

const R = 93;
const AROUND = 2 * Math.PI * R;

/** The product's real ingredients, set around the stage and slowly turning. */
export default function Ring({ words }: { words: string[] }) {
  const text = useRef<SVGTextElement>(null);

  // Repeat or trim the list to roughly one lap, then spread the letters to close the circle exactly.
  let line = "";
  for (let i = 0; line.length < 128; i++) {
    const next = `${words[i % words.length]},  `;
    if (line && line.length + next.length > 152) break;
    line += next;
  }

  useEffect(() => {
    const el = text.current;
    if (!el) return;
    let on = true;
    const fit = () => {
      if (!on) return;
      el.style.letterSpacing = "0px";
      const natural = el.getComputedTextLength();
      if (natural > 0) el.style.letterSpacing = `${(AROUND - natural) / line.length}px`;
      el.style.opacity = "1";
    };
    fit();
    document.fonts?.ready.then(fit);
    return () => {
      on = false;
    };
  }, [line]);

  return (
    <svg aria-hidden viewBox="0 0 200 200" className="still absolute inset-0 h-full w-full overflow-visible text-leaf/70 [animation:turn_90s_linear_infinite]">
      <defs>
        <path id="ring-path" d={`M100,100 m-${R},0 a${R},${R} 0 1,1 ${R * 2},0 a${R},${R} 0 1,1 -${R * 2},0`} />
      </defs>
      <text ref={text} fill="currentColor" className="font-display opacity-0 transition-opacity duration-500" style={{ fontSize: 7, whiteSpace: "pre" }}>
        <textPath href="#ring-path">{line}</textPath>
      </text>
    </svg>
  );
}
