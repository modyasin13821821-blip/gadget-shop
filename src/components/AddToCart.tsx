"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { toPersianDigits } from "@/lib/format";
import type { Product } from "@/types";

export default function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* انتخاب تعداد */}
      <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.03]">
        <button
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="grid h-11 w-11 place-items-center text-lg text-slate-300 transition-colors hover:text-accent"
          aria-label="کاهش تعداد"
        >
          −
        </button>
        <span className="w-10 text-center font-medium">
          {toPersianDigits(quantity)}
        </span>
        <button
          onClick={() => setQuantity((q) => q + 1)}
          className="grid h-11 w-11 place-items-center text-lg text-slate-300 transition-colors hover:text-accent"
          aria-label="افزایش تعداد"
        >
          +
        </button>
      </div>

      {/* دکمه افزودن */}
      <button onClick={handleAdd} className="btn-primary flex-1 sm:flex-none">
        {added ? "✓ به سبد اضافه شد" : "افزودن به سبد خرید"}
      </button>
    </div>
  );
}
