const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** تبدیل ارقام لاتین به فارسی */
export function toPersianDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

/**
 * قیمت را با جداکننده هزارگان فارسی (٬) و ارقام فارسی نمایش می‌دهد.
 * مثال: ۱۲۵۰۰۰۰ → «۱٬۲۵۰٬۰۰۰»
 */
export function formatPrice(price: number): string {
  const grouped = price.toLocaleString("en-US").replace(/,/g, "٬");
  return toPersianDigits(grouped);
}

/** قیمت همراه با واحد «تومان» */
export function formatToman(price: number): string {
  return `${formatPrice(price)} تومان`;
}
