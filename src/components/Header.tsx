"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { toPersianDigits } from "@/lib/format";

const navLinks = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/cart", label: "سبد خرید" },
];

export default function Header() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-base-900/80 backdrop-blur-xl">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        {/* لوگو */}
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-gradient text-lg shadow-glow">
            ⚡
          </span>
          <span className="text-lg font-bold">
            گجت<span className="text-gradient">شاپ</span>
          </span>
        </Link>

        {/* منوی دسکتاپ */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-4 py-2 text-sm transition-colors ${
                isActive(link.href)
                  ? "text-accent"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* آیکون سبد خرید */}
          <Link
            href="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] transition-colors hover:border-accent/50"
            aria-label="سبد خرید"
          >
            <CartIcon />
            {totalItems > 0 && (
              <span className="absolute -left-1 -top-1 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-accent-gradient px-1 text-[10px] font-bold text-white shadow-glow">
                {toPersianDigits(totalItems)}
              </span>
            )}
          </Link>

          {/* دکمه منوی موبایل */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] md:hidden"
            aria-label="منو"
            aria-expanded={open}
          >
            <span className="text-xl">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* منوی موبایل */}
      {open && (
        <nav className="border-t border-white/10 bg-base-800/95 backdrop-blur-xl md:hidden">
          <div className="container-app flex flex-col py-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm transition-colors ${
                  isActive(link.href)
                    ? "text-accent"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function CartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-slate-200"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
