"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatToman, toPersianDigits } from "@/lib/format";
import type { CartLine } from "@/types";

export default function CartItem({ line }: { line: CartLine }) {
  const { setQuantity, removeItem } = useCart();
  const { product, quantity } = line;

  return (
    <div className="glass flex gap-4 rounded-2xl p-4">
      {/* تصویر */}
      <Link
        href={`/products/${product.id}`}
        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="96px"
          className="object-cover"
        />
      </Link>

      {/* جزئیات */}
      <div className="flex flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <Link
              href={`/products/${product.id}`}
              className="font-medium text-slate-100 transition-colors hover:text-accent"
            >
              {product.name}
            </Link>
            <p className="text-xs text-accent-cyan">{product.category}</p>
          </div>
          <button
            onClick={() => removeItem(product.id)}
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
            aria-label={`حذف ${product.name}`}
          >
            🗑
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* تغییر تعداد */}
          <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.03]">
            <button
              onClick={() => setQuantity(product.id, quantity - 1)}
              className="grid h-9 w-9 place-items-center text-slate-300 transition-colors hover:text-accent"
              aria-label="کاهش تعداد"
            >
              −
            </button>
            <span className="w-9 text-center text-sm font-medium">
              {toPersianDigits(quantity)}
            </span>
            <button
              onClick={() => setQuantity(product.id, quantity + 1)}
              className="grid h-9 w-9 place-items-center text-slate-300 transition-colors hover:text-accent"
              aria-label="افزایش تعداد"
            >
              +
            </button>
          </div>

          {/* قیمت */}
          <span className="font-bold text-gradient">
            {formatToman(product.price * quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
