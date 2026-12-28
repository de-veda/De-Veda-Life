import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Dé Veda, home" className={`inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden className="emblem logo-tree h-7 w-[2rem] lg:h-10 lg:w-[2.85rem]" />
      <span aria-hidden className="inline-block scale-y-[1.15] font-display text-base leading-none lg:text-[1.375rem] lg:leading-none tracking-[0.06em] max-sm:scale-y-100 max-sm:font-archivo max-sm:text-[1.5rem] max-sm:font-extrabold max-sm:leading-none max-sm:tracking-[-0.03em] max-sm:[font-stretch:80%]">
        DÉ VEDA
      </span>
    </Link>
  );
}
