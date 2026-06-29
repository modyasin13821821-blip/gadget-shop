export type CategorySlug =
  | "headphones"
  | "smartwatch"
  | "powerbank"
  | "smart-home";

export interface Category {
  slug: CategorySlug;
  name: string;
  icon: string; // ایموجی برای نمایش ساده
  description: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  price: number; // به تومان
  category: string; // نام فارسی دسته‌بندی
  categorySlug: CategorySlug;
  rating: number; // ۰ تا ۵
  description: string;
  specs: Spec[];
  image: string;
  gallery: string[];
  badge?: string; // مثلاً «جدید» یا «پرفروش»
}

export interface CartLine {
  product: Product;
  quantity: number;
}
