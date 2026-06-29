"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatToman } from "@/lib/format";
import StarRating from "@/components/StarRating";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group glass relative flex flex-col overflow-hidden rounded-2xl shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow">
      {product.badge && (
        <span className="absolute right-3 top-3 z-10 rounded-full bg-accent-gradient px-3 py-1 text-xs font-medium text-white shadow-glow">
          {product.badge}
        </span>
      )}

      <Link href={`/products/${product.id}`} className="relative block aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base-900/70 to-transparent opacity-60" />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <span className="text-xs text-accent-cyan">{product.category}</span>

        <Link
          href={`/products/${product.id}`}
          className="line-clamp-2 font-medium text-slate-100 transition-colors hover:text-accent"
        >
          {product.name}
        </Link>

        <StarRating rating={product.rating} />

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="font-bold text-gradient">
            {formatToman(product.price)}
          </span>
          <button
            onClick={() => addItem(product)}
            className="rounded-lg bg-accent-gradient px-3 py-2 text-xs font-medium text-white shadow-glow transition-all hover:brightness-110 active:scale-95"
            aria-label={`افزودن ${product.name} به سبد خرید`}
          >
            افزودن
          </button>
        </div>
      </div>
    </div>
  );
}
