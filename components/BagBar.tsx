"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import DeliveryMeasure from "@/components/DeliveryMeasure";
import { openBag, useBag } from "@/lib/bag";
import { inr, items } from "@/lib/format";

/** Slides up once something is in the bag, so checkout is always one tap away. */
export default function BagBar() {
  const path = usePathname();
  const { count, subtotal } = useBag();
  if (!count || path.startsWith("/checkout") || path.startsWith("/order")) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] sm:pb-6">
      <div className="pointer-events-auto mx-auto flex max-w-xl items-center gap-4 rounded-[1.5rem] border border-line bg-paper p-2.5 pl-5 shadow-[0_18px_50px_-18px_rgba(22,32,27,0.45)] [animation:slide-up_520ms_cubic-bezier(.22,1,.36,1)_both]">
        <button type="button" onClick={openBag} className="min-w-0 flex-1 py-1 text-left">
          <span className="block font-semibold tabular-nums">
            {items(count)}, {inr(subtotal)}
          </span>
          <DeliveryMeasure subtotal={subtotal} compact />
          <span className="sr-only">Open bag</span>
        </button>
        <Link href="/checkout" className="btn btn-leaf self-stretch px-6">
          Checkout
        </Link>
      </div>
    </div>
  );
}
