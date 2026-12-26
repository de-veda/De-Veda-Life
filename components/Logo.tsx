import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Dé Veda, home" className={`inline-flex items-center gap-2.5 ${className}`}>
      <span aria-hidden className="emblem h-10 w-[2.85rem]" />
      <span aria-hidden className="font-display text-[1.375rem] leading-none tracking-[0.06em]">
        DÉ VEDA
      </span>
    </Link>
  );
}
