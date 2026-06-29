"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import OrderSummary from "@/components/OrderSummary";
import { formatToman, toPersianDigits } from "@/lib/format";

type PaymentMethod = "online" | "card" | "cod";

const paymentMethods: { id: PaymentMethod; label: string; icon: string }[] = [
  { id: "online", label: "پرداخت آنلاین (درگاه)", icon: "💳" },
  { id: "card", label: "کارت به کارت", icon: "🏦" },
  { id: "cod", label: "پرداخت در محل", icon: "📦" },
];

export default function CheckoutPage() {
  const { lines, totalItems, subtotal, clear } = useCart();
  const [payment, setPayment] = useState<PaymentMethod>("online");
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // ثبت سفارش نمونه — بدون پرداخت واقعی
    const id = Math.floor(100000 + Math.random() * 900000).toString();
    setOrderId(id);
    setSubmitted(true);
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // پیام موفقیت پس از ثبت سفارش
  if (submitted) {
    return (
      <div className="container-app py-20">
        <div className="glass-strong mx-auto max-w-lg rounded-3xl p-10 text-center shadow-card">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-500/15 text-4xl">
            ✓
          </div>
          <h1 className="mt-6 text-2xl font-bold">سفارش شما با موفقیت ثبت شد!</h1>
          <p className="mt-3 leading-7 text-slate-400">
            از خرید شما متشکریم. این یک سفارش نمونه (دمو) است و پرداخت واقعی
            انجام نشده است.
          </p>
          <div className="glass mt-6 rounded-xl p-4 text-sm">
            <span className="text-slate-400">شماره پیگیری سفارش: </span>
            <span className="font-bold text-gradient">
              {toPersianDigits(orderId)}
            </span>
          </div>
          <Link href="/products" className="btn-primary mt-8">
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    );
  }

  // سبد خالی
  if (lines.length === 0) {
    return (
      <div className="container-app py-20">
        <div className="glass mx-auto max-w-md rounded-2xl py-16 text-center">
          <p className="text-6xl">🧾</p>
          <h1 className="mt-6 text-2xl font-bold">سبد خرید خالی است</h1>
          <p className="mt-2 text-sm text-slate-400">
            برای تسویه‌حساب ابتدا محصولی به سبد اضافه کنید.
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
      <h1 className="mb-8 text-3xl font-bold">تسویه‌حساب</h1>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        {/* فرم اطلاعات */}
        <div className="space-y-6 lg:col-span-2">
          {/* اطلاعات گیرنده */}
          <section className="glass rounded-2xl p-6">
            <h2 className="mb-5 text-lg font-semibold">اطلاعات گیرنده</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="نام و نام خانوادگی">
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="مثلاً علی رضایی"
                  className="input-field"
                />
              </Field>
              <Field label="شماره تماس">
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className="input-field"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="آدرس کامل">
                  <textarea
                    required
                    rows={3}
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    placeholder="استان، شهر، خیابان، کوچه، پلاک و کد پستی"
                    className="input-field resize-none"
                  />
                </Field>
              </div>
            </div>
          </section>

          {/* روش پرداخت */}
          <section className="glass rounded-2xl p-6">
            <h2 className="mb-5 text-lg font-semibold">روش پرداخت</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {paymentMethods.map((m) => (
                <label
                  key={m.id}
                  className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all ${
                    payment === m.id
                      ? "border-accent/50 bg-accent/10 shadow-glow"
                      : "border-white/10 bg-white/[0.03] hover:border-accent/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={m.id}
                    checked={payment === m.id}
                    onChange={() => setPayment(m.id)}
                    className="sr-only"
                  />
                  <span className="text-2xl">{m.icon}</span>
                  <span className="text-sm">{m.label}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* خلاصه سفارش */}
        <div className="lg:col-span-1">
          <div className="glass-strong sticky top-24 rounded-2xl p-6">
            <h2 className="mb-5 text-lg font-semibold">خلاصه سفارش</h2>

            {/* اقلام */}
            <div className="mb-5 space-y-3 border-b border-white/10 pb-5">
              {lines.map((line) => (
                <div
                  key={line.product.id}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <span className="line-clamp-1 text-slate-300">
                    {line.product.name}
                    <span className="text-slate-500">
                      {" "}
                      × {toPersianDigits(line.quantity)}
                    </span>
                  </span>
                  <span className="shrink-0 text-slate-200">
                    {formatToman(line.product.price * line.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <OrderSummary subtotal={subtotal} itemCount={totalItems} />

            <button type="submit" className="btn-primary mt-6 w-full">
              ثبت سفارش
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              این یک پرداخت نمونه است و مبلغی از شما دریافت نمی‌شود.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-slate-400">{label}</span>
      {children}
    </label>
  );
}
