"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { openBag, useBag } from "@/lib/bag";
import { inr, items } from "@/lib/format";

/** One quiet line at the bottom once something is in the bag. */
export default function BagBar() {
  const path = usePathname();
  const { count, subtotal } = useBag();
  if (!count || path.startsWith("/checkout") || path.startsWith("/order")) return null;
  return (
    <div data-bag-bar className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] sm:pb-6">
      <div className="on-leaf pointer-events-auto mx-auto flex h-14 max-w-md items-stretch rounded-2xl max-sm:rounded-none bg-leaf-deep text-paper shadow-[0_14px_36px_-16px_rgba(10,53,38,0.7)] [animation:appear_300ms_ease-out_both]">
        <button type="button" onClick={openBag} aria-label={`Open bag, ${items(count)}, ${inr(subtotal)}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-l-2xl pl-5 text-left text-[0.9375rem] tabular-nums">
          <span className="text-paper/70">{items(count)}</span>
          <span className="font-semibold">{inr(subtotal)}</span>
        </button>
        <Link href="/checkout" className="group flex items-center gap-2 rounded-r-2xl px-5 text-[0.9375rem] font-semibold">
          Checkout
          <ArrowRight size={17} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
