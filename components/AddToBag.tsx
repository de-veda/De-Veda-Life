"use client";

import { useEffect, useRef } from "react";
import { Minus, Plus } from "lucide-react";
import { bag, useBag } from "@/lib/bag";
import type { Product } from "@/lib/products";
import { shop } from "@/lib/shop";

/** "Add to bag" that turns into − n + once the product is in the bag. */
export default function AddToBag({ product, className = "", onLeaf = false }: { product: Pick<Product, "slug" | "name">; className?: string; onLeaf?: boolean }) {
  const qty = useBag().qtyOf(product.slug);
  const box = useRef<HTMLDivElement>(null);
  const refocus = useRef<"plus" | "add" | null>(null);

  // The control swaps shape on the first add and the last remove: keep the keyboard where it was.
  useEffect(() => {
    if (refocus.current) box.current?.querySelector<HTMLButtonElement>(`[data-k=${refocus.current}]`)?.focus({ preventScroll: true });
    refocus.current = null;
  }, [qty]);

  const step = "grid h-full w-12 shrink-0 place-items-center rounded-full transition-colors disabled:opacity-35";
  return (
    <div ref={box} className={className}>
      {qty === 0 ? (
        <button
          type="button"
          data-k="add"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => {
            refocus.current = "plus";
            bag.add(product.slug);
          }}
          className={`btn w-full ${onLeaf ? "bg-paper text-leaf hover:bg-white" : "btn-leaf"}`}
        >
          Add to bag
        </button>
      ) : (
        <div role="group" aria-label={`${product.name} in your bag`} className={`flex h-12 w-full items-center justify-between rounded-full border ${onLeaf ? "border-paper/50" : "border-leaf"}`}>
          <button
            type="button"
            aria-label="One less"
            onClick={() => {
              if (qty === 1) refocus.current = "add";
              bag.set(product.slug, qty - 1);
            }}
            className={`${step} ${onLeaf ? "hover:bg-paper/10" : "hover:bg-shell"}`}
          >
            <Minus size={17} aria-hidden />
          </button>
          <span aria-live="polite" className="text-base font-semibold tabular-nums">
            {qty}
            <span className="sr-only"> in bag</span>
          </span>
          <button type="button" data-k="plus" aria-label="One more" disabled={qty >= shop.maxQty} onClick={() => bag.add(product.slug)} className={`${step} ${onLeaf ? "hover:bg-paper/10" : "hover:bg-shell"}`}>
            <Plus size={17} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
