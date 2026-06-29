import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, featuredProducts } from "@/data/products";

export default function HomePage() {
  return (
    <div>
      {/* بخش Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="container-app relative grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-up space-y-6 text-center lg:text-right">
            <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
              ✨ جدیدترین گجت‌های سال
            </span>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              دنیای <span className="text-gradient">تکنولوژی</span> را
              <br />
              در دستان خود بگیرید
            </h1>
            <p className="mx-auto max-w-lg text-base leading-8 text-slate-400 lg:mx-0">
              هدفون، اسمارت‌واچ، پاوربانک و گجت‌های خانه هوشمند با کیفیت بالا و
              قیمت مناسب. تجربه‌ای متفاوت از خرید آنلاین.
            </p>
            <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
              <Link href="/products" className="btn-primary">
                مشاهده محصولات
              </Link>
              <Link href="#categories" className="btn-ghost">
                دسته‌بندی‌ها
              </Link>
            </div>
            <div className="flex justify-center gap-8 pt-6 lg:justify-start">
              <Stat value="+۵۰۰" label="محصول متنوع" />
              <Stat value="+۱۰هزار" label="مشتری راضی" />
              <Stat value="۲۴/۷" label="پشتیبانی" />
            </div>
          </div>

          {/* تصویر تزئینی hero */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto aspect-square max-w-md animate-float">
              <div className="absolute inset-0 rounded-full bg-accent-gradient opacity-20 blur-3xl" />
              <div className="glass-strong relative grid h-full place-items-center rounded-[2.5rem] shadow-card">
                <span className="text-[10rem]">🎧</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* محصولات منتخب */}
      <section className="container-app py-16">
        <SectionHeader
          title="محصولات منتخب"
          subtitle="پرفروش‌ترین و جدیدترین گجت‌های فروشگاه"
          href="/products"
        />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* دسته‌بندی‌ها */}
      <section id="categories" className="container-app scroll-mt-20 py-16">
        <SectionHeader
          title="دسته‌بندی‌ها"
          subtitle="بر اساس نیاز خود جستجو کنید"
        />
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="group glass flex flex-col items-center gap-4 rounded-2xl p-8 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow"
            >
              <span className="text-5xl transition-transform duration-300 group-hover:scale-110">
                {category.icon}
              </span>
              <div className="space-y-1">
                <h3 className="font-semibold text-slate-100">{category.name}</h3>
                <p className="text-xs leading-6 text-slate-400">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* بخش CTA */}
      <section className="container-app py-16">
        <div className="glass-strong relative overflow-hidden rounded-3xl p-10 text-center shadow-card sm:p-16">
          <div className="absolute inset-0 bg-hero-glow" />
          <div className="relative space-y-5">
            <h2 className="text-2xl font-bold sm:text-3xl">
              آماده‌ی یک خرید هوشمندانه هستید؟
            </h2>
            <p className="mx-auto max-w-xl text-slate-400">
              همین حالا مجموعه کامل محصولات ما را ببینید و گجت مورد علاقه‌تان را
              با بهترین قیمت تهیه کنید.
            </p>
            <Link href="/products" className="btn-primary">
              شروع خرید
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center lg:text-right">
      <div className="text-2xl font-bold text-gradient">{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  );
}

function SectionHeader({
  title,
  subtitle,
  href,
}: {
  title: string;
  subtitle?: string;
  href?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="shrink-0 text-sm text-accent transition-colors hover:text-accent-cyan"
        >
          مشاهده همه ←
        </Link>
      )}
    </div>
  );
}
