import { computeTotals } from "@/lib/cart";
import { formatToman, toPersianDigits } from "@/lib/format";

export default function OrderSummary({
  subtotal,
  itemCount,
}: {
  subtotal: number;
  itemCount: number;
}) {
  const { discount, total } = computeTotals(subtotal);

  return (
    <div className="space-y-4">
      <div className="space-y-3 text-sm">
        <Row
          label={`جمع کل (${toPersianDigits(itemCount)} کالا)`}
          value={formatToman(subtotal)}
        />
        <Row label="تخفیف نمونه (۱۰٪)" value={`− ${formatToman(discount)}`} accent />
        <Row label="هزینه ارسال" value="رایگان" />
      </div>

      <div className="border-t border-white/10 pt-4">
        <div className="flex items-center justify-between">
          <span className="font-semibold">مبلغ قابل پرداخت</span>
          <span className="text-xl font-bold text-gradient">
            {formatToman(total)}
          </span>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-400">{label}</span>
      <span className={accent ? "text-emerald-400" : "text-slate-200"}>
        {value}
      </span>
    </div>
  );
}
