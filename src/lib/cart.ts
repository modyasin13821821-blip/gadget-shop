/** نرخ تخفیف نمونه (۱۰٪) — صرفاً برای نمایش دمو */
export const DISCOUNT_RATE = 0.1;

export interface CartTotals {
  subtotal: number;
  discount: number;
  total: number;
}

export function computeTotals(subtotal: number): CartTotals {
  const discount = Math.round(subtotal * DISCOUNT_RATE);
  return {
    subtotal,
    discount,
    total: subtotal - discount,
  };
}
