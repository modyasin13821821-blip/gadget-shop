"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";
import OrderSummary from "@/components/OrderSummary";

export default function CartPage() {
  const { lines, totalItems, subtotal, clear } = useCart();

  if (lines.length === 0) {
    return (
      <div className="container-app py-20">
        <div className="glass mx-auto max-w-md rounded-2xl py-16 text-center">
          <p className="text-6xl">🛒</p>
          <h1 className="mt-6 text-2xl font-bold">سبد خرید شما خالی است</h1>
          <p className="mt-2 text-sm text-slate-400">
            هنوز محصولی به سبد خرید اضافه نکرده‌اید.
          </p>
          <Link href="/products" className="btn-primary mt-8">
            مشاهده محصولات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-app py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">سبد خرید</h1>
        <button
          onClick={clear}
          className="text-sm text-slate-400 transition-colors hover:text-red-400"
        >
          خالی کردن سبد
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* لیست محصولات */}
        <div className="space-y-4 lg:col-span-2">
          {lines.map((line) => (
            <CartItem key={line.product.id} line={line} />
          ))}
        </div>

        {/* خلاصه سفارش */}
        <div className="lg:col-span-1">
          <div className="glass-strong sticky top-24 rounded-2xl p-6">
            <h2 className="mb-5 text-lg font-semibold">خلاصه سفارش</h2>
            <OrderSummary subtotal={subtotal} itemCount={totalItems} />
            <Link href="/checkout" className="btn-primary mt-6 w-full">
              ادامه به پرداخت
            </Link>
            <Link
              href="/products"
              className="mt-3 block text-center text-sm text-slate-400 transition-colors hover:text-accent"
            >
              ← ادامه خرید
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
