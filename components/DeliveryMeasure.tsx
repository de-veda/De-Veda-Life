import { inr } from "@/lib/format";
import { shop } from "@/lib/shop";

/** How close the bag is to free delivery, filled like the strip on the juice bottle. */
export default function DeliveryMeasure({ subtotal, compact = false }: { subtotal: number; compact?: boolean }) {
  const left = shop.freeDeliveryOver - subtotal;
  const pct = Math.min(100, Math.max(4, (subtotal / shop.freeDeliveryOver) * 100));
  return (
    <div>
      <p className={`font-medium ${compact ? "text-[0.8125rem] leading-snug text-stone" : "text-[0.9375rem]"}`}>{left > 0 ? `Add ${inr(left)} more for free delivery` : "Your delivery is free"}</p>
      <div aria-hidden className={`measure mt-2 ${compact ? "!h-3" : ""}`}>
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
