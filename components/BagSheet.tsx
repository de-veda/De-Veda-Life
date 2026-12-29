"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import AddToBag from "@/components/AddToBag";
import DeliveryMeasure from "@/components/DeliveryMeasure";
import { closeBag, useBag } from "@/lib/bag";
import { inr } from "@/lib/format";

export default function BagSheet() {
  const { lines, subtotal, delivery, total } = useBag();
  return (
    <dialog id="bag" aria-labelledby="bag-title" className="sheet side" onClick={(e) => e.target === e.currentTarget && closeBag()}>
      <div className="flex max-h-[92dvh] flex-col sm:h-full sm:max-h-none">
        <div className="flex items-center justify-between pb-4 pl-6 pr-4 pt-5">
          <h2 id="bag-title" className="shout font-display text-2xl max-sm:[--shout:2.25rem]">
            Your bag
          </h2>
          <button type="button" onClick={closeBag} aria-label="Close bag" className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-shell">
            <X size={20} aria-hidden />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start gap-5 px-6 pb-12 pt-2">
            <p className="max-w-[26ch] text-stone">Nothing in here yet. Add something and it will wait for you.</p>
            <Link href="/#range" onClick={closeBag} className="btn btn-leaf">
              See our products
            </Link>
          </div>
        ) : (
          <>
            <div className="px-6 pb-5">
              <DeliveryMeasure subtotal={subtotal} />
            </div>
            <ul className="flex-1 divide-y divide-line overflow-y-auto overscroll-contain border-t border-line px-6">
              {lines.map(({ product: p, qty }) => (
                <li key={p.slug} className="flex gap-4 py-5">
                  <Link href={`/products/${p.slug}`} onClick={closeBag} tabIndex={-1} aria-hidden className="flex h-24 w-20 shrink-0 items-end justify-center rounded-2xl max-sm:rounded-none pb-2" style={{ background: p.tint }}>
                    <Image src={p.image.src} alt="" width={p.image.width} height={p.image.height} sizes="80px" className="w-auto max-w-full object-contain" style={{ height: `${Math.max(56, p.height * 0.84)}%` }} />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <Link href={`/products/${p.slug}`} onClick={closeBag} className="bold font-medium leading-snug">
                        {p.name}
                      </Link>
                      <p className="font-medium tabular-nums">{inr(p.price * qty)}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-stone">{p.size}</p>
                    <AddToBag product={p} className="mt-3" />
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] pt-5">
              <dl className="space-y-1.5 text-[0.9375rem]">
                <div className="flex justify-between text-stone">
                  <dt>Delivery</dt>
                  <dd className="tabular-nums">{delivery ? inr(delivery) : "Free"}</dd>
                </div>
                <div className="flex justify-between bold text-lg font-semibold max-sm:text-xl">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{inr(total)}</dd>
                </div>
              </dl>
              <Link href="/checkout" onClick={closeBag} className="btn btn-leaf mt-4 w-full">
                Go to checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
