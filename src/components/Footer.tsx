import Link from "next/link";
import { categories } from "@/data/products";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-base-800/50">
      <div className="container-app grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* درباره */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-gradient text-lg shadow-glow">
              ⚡
            </span>
            <span className="text-lg font-bold">
              گجت<span className="text-gradient">شاپ</span>
            </span>
          </Link>
          <p className="text-sm leading-7 text-slate-400">
            فروشگاه آنلاین گجت و محصولات دیجیتال. جدیدترین هدفون‌ها،
            اسمارت‌واچ‌ها و گجت‌های هوشمند با ضمانت اصالت و بهترین قیمت.
          </p>
        </div>

        {/* دسترسی سریع */}
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-100">دسترسی سریع</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <Link href="/" className="transition-colors hover:text-accent">
                صفحه اصلی
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition-colors hover:text-accent">
                همه محصولات
              </Link>
            </li>
            <li>
              <Link href="/cart" className="transition-colors hover:text-accent">
                سبد خرید
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="transition-colors hover:text-accent">
                تسویه‌حساب
              </Link>
            </li>
          </ul>
        </div>

        {/* دسته‌بندی‌ها */}
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-100">دسته‌بندی‌ها</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/products?category=${c.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {c.icon} {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* تماس */}
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-100">تماس با ما</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>📍 تهران، خیابان نمونه، پلاک ۱۲۳</li>
            <li>📞 ۰۲۱-۱۲۳۴۵۶۷۸</li>
            <li>✉️ info@gadgetshop.example</li>
          </ul>
          <div className="flex gap-3 pt-2">
            {["اینستاگرام", "تلگرام", "توییتر"].map((s) => (
              <span
                key={s}
                className="cursor-pointer rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-400 transition-colors hover:border-accent/50 hover:text-accent"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="container-app text-center text-xs text-slate-500">
          © تمامی حقوق برای گجت‌شاپ محفوظ است. این یک پروژه نمونه‌کار (دمو) است.
        </p>
      </div>
    </footer>
  );
}
