import type { Category, Product } from "@/types";

export const categories: Category[] = [
  {
    slug: "headphones",
    name: "هدفون",
    icon: "🎧",
    description: "هدفون و هندزفری بی‌سیم با کیفیت صدای استودیویی",
  },
  {
    slug: "smartwatch",
    name: "اسمارت‌واچ",
    icon: "⌚",
    description: "ساعت هوشمند برای سلامتی، ورزش و اعلان‌ها",
  },
  {
    slug: "powerbank",
    name: "پاوربانک",
    icon: "🔋",
    description: "شارژر همراه پرظرفیت با شارژ سریع",
  },
  {
    slug: "smart-home",
    name: "خانه هوشمند",
    icon: "🏠",
    description: "گجت‌های هوشمند برای کنترل و امنیت خانه",
  },
];

/** مسیر تصویر محلی هر محصول (داخل public/products) */
const img = (id: string) => `/products/${id}.jpg`;

export const products: Product[] = [
  {
    id: "hp-aurora-pro",
    name: "هدفون بی‌سیم آرورا پرو",
    price: 4850000,
    category: "هدفون",
    categorySlug: "headphones",
    rating: 4.8,
    description:
      "هدفون اورهد بی‌سیم با حذف نویز فعال (ANC) نسل جدید، درایور ۴۰ میلی‌متری و تا ۴۰ ساعت پخش موسیقی. تجربه‌ای غنی از صدا با بیس عمیق و وضوح بالا، مناسب برای کار، سفر و سرگرمی.",
    specs: [
      { label: "نوع اتصال", value: "بلوتوث ۵.۳" },
      { label: "حذف نویز", value: "فعال (ANC)" },
      { label: "عمر باتری", value: "تا ۴۰ ساعت" },
      { label: "اندازه درایور", value: "۴۰ میلی‌متر" },
      { label: "وزن", value: "۲۵۰ گرم" },
    ],
    image: img("hp-aurora-pro"),
    gallery: [img("hp-aurora-pro")],
    badge: "پرفروش",
  },
  {
    id: "hp-buds-air",
    name: "هندزفری بی‌سیم بادز ایر",
    price: 1750000,
    category: "هدفون",
    categorySlug: "headphones",
    rating: 4.5,
    description:
      "ایربادز فوق سبک با طراحی ارگونومیک و کیس شارژ کم‌حجم. کنترل لمسی هوشمند، مقاومت در برابر آب و عرق و کیفیت تماس شفاف با دو میکروفون.",
    specs: [
      { label: "نوع اتصال", value: "بلوتوث ۵.۲" },
      { label: "مقاومت", value: "IPX5 ضد آب و عرق" },
      { label: "عمر باتری", value: "۶ ساعت + ۲۴ ساعت با کیس" },
      { label: "کنترل", value: "لمسی" },
      { label: "وزن هر گوشی", value: "۴.۵ گرم" },
    ],
    image: img("hp-buds-air"),
    gallery: [img("hp-buds-air")],
    badge: "جدید",
  },
  {
    id: "hp-studio-max",
    name: "هدفون استودیو مکس",
    price: 6200000,
    category: "هدفون",
    categorySlug: "headphones",
    rating: 4.9,
    description:
      "هدفون مرجع استودیویی با پاسخ فرکانسی تخت و صدای دقیق برای میکس و مسترینگ. پدهای مخملی قابل تعویض و قاب فلزی مقاوم.",
    specs: [
      { label: "نوع", value: "اورهد سیمی/بی‌سیم" },
      { label: "پاسخ فرکانسی", value: "۵Hz تا ۴۰kHz" },
      { label: "امپدانس", value: "۳۲ اهم" },
      { label: "عمر باتری", value: "تا ۳۰ ساعت" },
      { label: "وزن", value: "۳۱۰ گرم" },
    ],
    image: img("hp-studio-max"),
    gallery: [img("hp-studio-max")],
  },
  {
    id: "sw-pulse-2",
    name: "اسمارت‌واچ پالس ۲",
    price: 3300000,
    category: "اسمارت‌واچ",
    categorySlug: "smartwatch",
    rating: 4.6,
    description:
      "ساعت هوشمند با نمایشگر AMOLED همیشه روشن، اندازه‌گیری ضربان قلب، اکسیژن خون و خواب. بیش از ۱۰۰ حالت ورزشی و مقاومت در برابر آب تا ۵۰ متر.",
    specs: [
      { label: "نمایشگر", value: "AMOLED ۱.۴ اینچ" },
      { label: "سنسورها", value: "ضربان قلب، SpO2، شتاب‌سنج" },
      { label: "عمر باتری", value: "تا ۱۴ روز" },
      { label: "مقاومت آب", value: "5ATM" },
      { label: "حالت‌های ورزشی", value: "بیش از ۱۰۰" },
    ],
    image: img("sw-pulse-2"),
    gallery: [img("sw-pulse-2")],
    badge: "پرفروش",
  },
  {
    id: "sw-active-lite",
    name: "اسمارت‌واچ اکتیو لایت",
    price: 1990000,
    category: "اسمارت‌واچ",
    categorySlug: "smartwatch",
    rating: 4.3,
    description:
      "ساعت هوشمند سبک و مقرون‌به‌صرفه با امکانات پایه سلامتی و اعلان‌های گوشی. طراحی باریک و بندهای قابل تعویض رنگارنگ.",
    specs: [
      { label: "نمایشگر", value: "TFT ۱.۳ اینچ" },
      { label: "سنسورها", value: "ضربان قلب، شمارش قدم" },
      { label: "عمر باتری", value: "تا ۷ روز" },
      { label: "مقاومت آب", value: "IP68" },
      { label: "وزن", value: "۳۲ گرم" },
    ],
    image: img("sw-active-lite"),
    gallery: [img("sw-active-lite")],
  },
  {
    id: "sw-titan-gps",
    name: "اسمارت‌واچ تایتان GPS",
    price: 5400000,
    category: "اسمارت‌واچ",
    categorySlug: "smartwatch",
    rating: 4.7,
    description:
      "ساعت هوشمند حرفه‌ای ورزشی با GPS داخلی، بدنه فولادی و شیشه یاقوتی. مناسب برای دونده‌ها و کوهنوردان با عمر باتری طولانی.",
    specs: [
      { label: "نمایشگر", value: "AMOLED ۱.۵ اینچ" },
      { label: "موقعیت‌یاب", value: "GPS داخلی" },
      { label: "بدنه", value: "فولاد ضدزنگ + شیشه یاقوتی" },
      { label: "عمر باتری", value: "تا ۲۰ روز" },
      { label: "مقاومت آب", value: "10ATM" },
    ],
    image: img("sw-titan-gps"),
    gallery: [img("sw-titan-gps")],
    badge: "جدید",
  },
  {
    id: "pb-volt-20k",
    name: "پاوربانک ولت ۲۰۰۰۰",
    price: 1450000,
    category: "پاوربانک",
    categorySlug: "powerbank",
    rating: 4.6,
    description:
      "شارژر همراه ۲۰۰۰۰ میلی‌آمپری با شارژ سریع ۲۲.۵ وات، دو پورت USB و یک پورت Type-C. نمایشگر دیجیتال درصد باتری.",
    specs: [
      { label: "ظرفیت", value: "۲۰۰۰۰ میلی‌آمپرساعت" },
      { label: "توان خروجی", value: "۲۲.۵ وات" },
      { label: "پورت‌ها", value: "۲× USB-A + ۱× USB-C" },
      { label: "نمایشگر", value: "دیجیتال LED" },
      { label: "وزن", value: "۳۴۰ گرم" },
    ],
    image: img("pb-volt-20k"),
    gallery: [img("pb-volt-20k")],
    badge: "پرفروش",
  },
  {
    id: "pb-slim-10k",
    name: "پاوربانک اسلیم ۱۰۰۰۰",
    price: 890000,
    category: "پاوربانک",
    categorySlug: "powerbank",
    rating: 4.4,
    description:
      "پاوربانک فوق باریک و جیبی ۱۰۰۰۰ میلی‌آمپری با بدنه آلومینیومی. مناسب حمل روزانه با شارژ سریع Type-C دوطرفه.",
    specs: [
      { label: "ظرفیت", value: "۱۰۰۰۰ میلی‌آمپرساعت" },
      { label: "توان خروجی", value: "۱۸ وات" },
      { label: "پورت‌ها", value: "۱× USB-A + ۱× USB-C" },
      { label: "ضخامت", value: "۱۴ میلی‌متر" },
      { label: "وزن", value: "۲۰۵ گرم" },
    ],
    image: img("pb-slim-10k"),
    gallery: [img("pb-slim-10k")],
  },
  {
    id: "pb-titan-30k",
    name: "پاوربانک تایتان ۳۰۰۰۰",
    price: 2350000,
    category: "پاوربانک",
    categorySlug: "powerbank",
    rating: 4.7,
    description:
      "پاوربانک پرظرفیت ۳۰۰۰۰ میلی‌آمپری با خروجی ۶۵ وات مناسب شارژ لپ‌تاپ. سه پورت همزمان و فناوری شارژ سریع PD.",
    specs: [
      { label: "ظرفیت", value: "۳۰۰۰۰ میلی‌آمپرساعت" },
      { label: "توان خروجی", value: "۶۵ وات (PD)" },
      { label: "پورت‌ها", value: "۲× USB-C + ۱× USB-A" },
      { label: "قابلیت", value: "شارژ لپ‌تاپ" },
      { label: "وزن", value: "۵۸۰ گرم" },
    ],
    image: img("pb-titan-30k"),
    gallery: [img("pb-titan-30k")],
  },
  {
    id: "sh-bulb-rgb",
    name: "لامپ هوشمند RGB",
    price: 540000,
    category: "خانه هوشمند",
    categorySlug: "smart-home",
    rating: 4.5,
    description:
      "لامپ هوشمند وای‌فای با ۱۶ میلیون رنگ، قابل کنترل از طریق اپلیکیشن و دستیار صوتی. زمان‌بندی و حالت‌های نوری متنوع.",
    specs: [
      { label: "اتصال", value: "وای‌فای ۲.۴GHz" },
      { label: "رنگ‌ها", value: "۱۶ میلیون رنگ RGB" },
      { label: "توان", value: "۹ وات (معادل ۶۰ وات)" },
      { label: "کنترل صوتی", value: "پشتیبانی دستیار صوتی" },
      { label: "پایه", value: "E27" },
    ],
    image: img("sh-bulb-rgb"),
    gallery: [img("sh-bulb-rgb")],
    badge: "جدید",
  },
  {
    id: "sh-cam-360",
    name: "دوربین امنیتی هوشمند ۳۶۰",
    price: 1680000,
    category: "خانه هوشمند",
    categorySlug: "smart-home",
    rating: 4.6,
    description:
      "دوربین نظارتی هوشمند با چرخش ۳۶۰ درجه، دید در شب، تشخیص حرکت و مکالمه دوطرفه. ضبط ابری و روی کارت حافظه.",
    specs: [
      { label: "کیفیت تصویر", value: "2K (۱۴۴۰p)" },
      { label: "زاویه دید", value: "چرخش ۳۶۰ درجه" },
      { label: "دید در شب", value: "مادون قرمز" },
      { label: "قابلیت", value: "تشخیص حرکت + صدا دوطرفه" },
      { label: "ذخیره‌سازی", value: "کارت microSD + ابری" },
    ],
    image: img("sh-cam-360"),
    gallery: [img("sh-cam-360")],
    badge: "پرفروش",
  },
  {
    id: "sh-plug-mini",
    name: "پریز هوشمند مینی",
    price: 390000,
    category: "خانه هوشمند",
    categorySlug: "smart-home",
    rating: 4.4,
    description:
      "پریز هوشمند وای‌فای برای روشن/خاموش کردن لوازم برقی از راه دور. پایش مصرف انرژی و زمان‌بندی هوشمند.",
    specs: [
      { label: "اتصال", value: "وای‌فای ۲.۴GHz" },
      { label: "حداکثر بار", value: "۱۶ آمپر / ۳۶۸۰ وات" },
      { label: "قابلیت", value: "پایش مصرف انرژی" },
      { label: "زمان‌بندی", value: "دارد" },
      { label: "کنترل صوتی", value: "پشتیبانی دستیار صوتی" },
    ],
    image: img("sh-plug-mini"),
    gallery: [img("sh-plug-mini")],
  },
];

/** محصولات منتخب برای صفحه اصلی */
export const featuredProducts = products.filter((p) => p.badge).slice(0, 6);

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
