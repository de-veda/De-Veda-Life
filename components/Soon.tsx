"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { SOON } from "@/lib/bag";
import { bySlug } from "@/lib/products";

/** Until orders are live (lib/shop.ts), every way into the bag opens this instead, with the product that was tapped. */
export default function Soon() {
  const box = useRef<HTMLDialogElement>(null);
  const [slug, setSlug] = useState("");
  const p = bySlug(slug);

  useEffect(() => {
    const show = (e: Event) => {
      setSlug((e as CustomEvent<string>).detail);
      if (!box.current?.open) box.current?.showModal();
    };
    window.addEventListener(SOON, show);
    return () => window.removeEventListener(SOON, show);
  }, []);

  const close = () => box.current?.close();
  return (
    <dialog ref={box} aria-labelledby="soon-title" aria-describedby="soon-text" className="sheet middle" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="relative">
        <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 z-10 grid h-11 w-11 place-items-center rounded-full">
          <X size={20} aria-hidden />
        </button>
        <div className="relative isolate flex h-56 items-end justify-center pb-5 pt-6" style={{ background: `radial-gradient(70% 70% at 50% 45%, rgba(255,255,255,.8), transparent), ${p?.tint ?? "#DAE8DE"}` }}>
          {p?.cover ? (
            <Image key={p.slug} src={p.image.src} alt="" fill sizes="(max-width: 639px) 100vw, 400px" className="object-cover object-[50%_80%]" />
          ) : p ? (
            <span className="standing relative block" style={{ height: `${Math.max(66, p.height)}%`, aspectRatio: `${p.image.width} / ${p.image.height}` }}>
              <Image key={p.slug} src={p.image.src} alt="" fill sizes="180px" className="object-contain" />
            </span>
          ) : (
            <span aria-hidden className="emblem mb-6 h-28 w-32 text-leaf" />
          )}
        </div>
        <div className="px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] pt-6 sm:text-center">
          <h2 id="soon-title" className="shout font-display text-[1.875rem] leading-tight text-leaf [--shout:2.75rem] max-sm:text-ink">
            Ordering opens soon
          </h2>
          <p id="soon-text" className="mt-3 text-pretty leading-relaxed text-stone">
            {p ? `Good choice. You will be able to order ${p.name} right here very soon.` : "You will be able to order right here very soon."} Thank you for being early.
          </p>
          <button type="button" autoFocus onClick={close} className="btn btn-leaf mt-6 w-full">
            Keep looking
          </button>
        </div>
      </div>
    </dialog>
  );
}
