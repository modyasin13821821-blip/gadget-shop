import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import StarRating from "@/components/StarRating";
import { formatToman } from "@/lib/format";
import {
  getProductById,
  getRelatedProducts,
  products,
} from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const product = getProductById(params.id);
  if (!product) return { title: "محصول یافت نشد" };
  return {
    title: product.name,
    description: product.description.slice(0, 150),
  };
}

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = getProductById(params.id);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <div className="container-app py-10">
      {/* مسیر راهنما */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-slate-400">
        <Link href="/" className="transition-colors hover:text-accent">
          خانه
        </Link>
        <span>/</span>
        <Link href="/products" className="transition-colors hover:text-accent">
          محصولات
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.categorySlug}`}
          className="transition-colors hover:text-accent"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-slate-200">{product.name}</span>
      </nav>

      {/* بخش اصلی محصول */}
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.gallery} alt={product.name} />

        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent">
                {product.category}
              </span>
              {product.badge && (
                <span className="rounded-full bg-accent-gradient px-3 py-1 text-xs font-medium text-white shadow-glow">
                  {product.badge}
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold leading-tight">{product.name}</h1>
            <StarRating rating={product.rating} size="md" />
          </div>

          <p className="leading-8 text-slate-400">{product.description}</p>

          <div className="glass-strong rounded-2xl p-5">
            <span className="text-sm text-slate-400">قیمت:</span>
            <div className="mt-1 text-3xl font-bold text-gradient">
              {formatToman(product.price)}
            </div>
          </div>

          <AddToCart product={product} />

          {/* مشخصات فنی */}
          <div className="space-y-3 pt-4">
            <h2 className="text-lg font-semibold">مشخصات فنی</h2>
            <div className="glass overflow-hidden rounded-2xl">
              <table className="w-full text-sm">
                <tbody>
                  {product.specs.map((spec, i) => (
                    <tr
                      key={spec.label}
                      className={i % 2 === 0 ? "bg-white/[0.02]" : ""}
                    >
                      <td className="w-1/3 px-5 py-3 text-slate-400">
                        {spec.label}
                      </td>
                      <td className="px-5 py-3 text-slate-100">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* محصولات مرتبط */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-2xl font-bold">محصولات مرتبط</h2>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
