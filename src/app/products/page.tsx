import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsView from "@/components/ProductsView";

export const metadata: Metadata = {
  title: "همه محصولات",
  description: "لیست کامل محصولات گجت‌شاپ با امکان فیلتر، جستجو و مرتب‌سازی.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container-app py-20 text-center text-slate-400">
          در حال بارگذاری…
        </div>
      }
    >
      <ProductsView />
    </Suspense>
  );
}
