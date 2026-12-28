"use client";

import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { inr } from "@/lib/format";
import { products } from "@/lib/products";

const sheet = () => document.getElementById("menu") as HTMLDialogElement | null;
export const openMenu = () => {
  const d = sheet();
  if (d && !d.open) d.showModal();
};
const close = () => sheet()?.close();

/** The phone menu, a sheet from the bottom like the bag. */
export default function Menu() {
  return (
    <dialog id="menu" aria-label="Menu" className="sheet" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="px-5 pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))] pt-4">
        <div className="flex justify-end">
          <button type="button" onClick={close} aria-label="Close menu" className="-mr-2 grid h-11 w-11 place-items-center rounded-full">
            <X size={22} aria-hidden />
          </button>
        </div>
        <ul>
          {products.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={`/products/${p.slug}`} onClick={close} className="flex items-center justify-between gap-4 py-4">
                <span className="bold font-display text-[1.375rem] leading-tight text-ink">{p.short}</span>
                <span className="flex items-center gap-3 tabular-nums text-stone">
                  {inr(p.price)}
                  <ArrowRight size={17} aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex gap-7 text-[0.9375rem] font-medium">
          <Link href="/story" onClick={close}>
            Our story
          </Link>
          <Link href="/#how-to-use" onClick={close}>
            How to use
          </Link>
          <Link href="/orders" onClick={close}>
            Your orders
          </Link>
        </div>
      </div>
    </dialog>
  );
}
