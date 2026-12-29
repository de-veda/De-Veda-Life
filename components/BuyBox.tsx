"use client";

import { useRouter } from "next/navigation";
import { AddToBagWide } from "@/components/AddToBag";
import { bag, useBag } from "@/lib/bag";
import { inr } from "@/lib/format";
import { bySlug } from "@/lib/products";
import { shop } from "@/lib/shop";

export default function BuyBox({ slug }: { slug: string }) {
  const p = bySlug(slug)!;
  const { qtyOf, subtotal } = useBag();
  const router = useRouter();
  const free = subtotal + (qtyOf(slug) ? 0 : p.price) >= shop.freeDeliveryOver;

  return (
    <div className="mt-6">
      <p className="bold text-3xl font-semibold tabular-nums">
        {inr(p.price)} <span className="text-lg font-normal text-stone max-sm:text-white/70">for {p.size}</span>
      </p>
      {p.apart && (
        <p className="mt-1 text-[0.9375rem] text-stone max-sm:text-white/70">
          <s>{inr(p.apart)}</s> one by one. <span className="font-semibold text-leaf max-sm:text-foil">You save {inr(p.apart - p.price)}.</span>
        </p>
      )}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <AddToBagWide product={p} />
        <button
          type="button"
          className="btn btn-line max-sm:border-white/80 max-sm:text-white"
          onClick={() => {
            if (!qtyOf(slug)) bag.add(slug);
            if (shop.ordersLive) router.push("/checkout");
          }}
        >
          Buy now
        </button>
      </div>
      <p className="mt-4 text-[0.9375rem] text-stone max-sm:text-white/70">{free ? "Delivery is free with this in your bag." : `Delivery ${inr(shop.deliveryFee)}, or free from ${inr(shop.freeDeliveryOver)}.`} Pay by UPI, card or cash.</p>
    </div>
  );
}
