"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import Logo from "@/components/Logo";
import { openBag, useBag } from "@/lib/bag";

export default function Header() {
  const { count } = useBag();
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const on = () => setLifted(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b bg-paper/90 backdrop-blur-md transition-colors duration-300 ${lifted ? "border-line" : "border-transparent"}`}>
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
        <Logo className="text-leaf" />
        <nav aria-label="Main" className="hidden items-center gap-9 text-[0.9375rem] font-medium md:flex">
          <Link href="/#range" className="link decoration-transparent">
            The range
          </Link>
          <Link href="/#juice" className="link decoration-transparent">
            Juice
          </Link>
          <Link href="/#shilajit" className="link decoration-transparent">
            Shilajit
          </Link>
          <Link href="/#hair-oil" className="link decoration-transparent">
            Hair oil
          </Link>
          <Link href="/orders" className="link decoration-transparent">
            Your orders
          </Link>
        </nav>
        <button type="button" onClick={openBag} aria-label={count ? `Open bag, ${count} in it` : "Open bag"} className="btn btn-line -mr-1 min-h-11 px-4">
          <ShoppingBag size={18} strokeWidth={1.8} aria-hidden />
          <span aria-hidden className="tabular-nums">
            {count || "Bag"}
          </span>
        </button>
      </div>
    </header>
  );
}
