"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/data/products";
import { toPersianDigits } from "@/lib/format";
import type { CategorySlug } from "@/types";

type SortOption = "default" | "price-asc" | "price-desc";

function readCategory(param: string | null): CategorySlug | "all" {
  return categories.some((c) => c.slug === param)
    ? (param as CategorySlug)
    : "all";
}

export default function ProductsView() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [category, setCategory] = useState<CategorySlug | "all">(() =>
    readCategory(categoryParam)
  );
  const [sort, setSort] = useState<SortOption>("default");
  const [query, setQuery] = useState("");

  // همگام‌سازی فیلتر با تغییر پارامتر دسته‌بندی در آدرس
  useEffect(() => {
    setCategory(readCategory(categoryParam));
  }, [categoryParam]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (category !== "all") {
      list = list.filter((p) => p.categorySlug === category);
    }

    const q = query.trim();
    if (q) {
      list = list.filter((p) => p.name.includes(q));
    }

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);

    return list;
  }, [category, sort, query]);

  return (
    <div className="container-app py-10">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold">همه محصولات</h1>
        <p className="text-sm text-slate-400">
          {toPersianDigits(filtered.length)} محصول یافت شد
        </p>
      </div>

      {/* نوار ابزار: جستجو، فیلتر، مرتب‌سازی */}
      <div className="glass mb-8 flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
        {/* جستجو */}
        <div className="relative lg:max-w-xs lg:flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی نام محصول..."
            className="input-field pr-10"
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
            🔍
          </span>
        </div>

        {/* مرتب‌سازی */}
        <div className="flex items-center gap-2">
          <label className="whitespace-nowrap text-sm text-slate-400">
            مرتب‌سازی:
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="input-field cursor-pointer py-2"
          >
            <option value="default">پیش‌فرض</option>
            <option value="price-asc">قیمت: کم به زیاد</option>
            <option value="price-desc">قیمت: زیاد به کم</option>
          </select>
        </div>
      </div>

      {/* فیلتر دسته‌بندی */}
      <div className="mb-8 flex flex-wrap gap-2">
        <FilterChip
          active={category === "all"}
          onClick={() => setCategory("all")}
          label="همه"
        />
        {categories.map((c) => (
          <FilterChip
            key={c.slug}
            active={category === c.slug}
            onClick={() => setCategory(c.slug)}
            label={`${c.icon} ${c.name}`}
          />
        ))}
      </div>

      {/* گرید محصولات */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="glass rounded-2xl py-20 text-center text-slate-400">
          <p className="text-4xl">🔎</p>
          <p className="mt-4">محصولی با این مشخصات یافت نشد.</p>
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl border px-4 py-2 text-sm transition-all ${
        active
          ? "border-accent/50 bg-accent/15 text-accent shadow-glow"
          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-accent/30 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}
