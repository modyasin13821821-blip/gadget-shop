import { toPersianDigits } from "@/lib/format";

interface StarRatingProps {
  rating: number;
  showValue?: boolean;
  size?: "sm" | "md";
}

/** نمایش امتیاز به‌صورت ستاره (تا ۵) */
export default function StarRating({
  rating,
  showValue = true,
  size = "sm",
}: StarRatingProps) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  const starSize = size === "md" ? "text-lg" : "text-sm";

  return (
    <div className="flex items-center gap-1">
      <div className={`flex items-center ${starSize}`} aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < full;
          const half = i === full && hasHalf;
          return (
            <span
              key={i}
              className={
                filled || half ? "text-amber-400" : "text-slate-600"
              }
            >
              {half ? "⯪" : "★"}
            </span>
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs text-slate-400">
          {toPersianDigits(rating.toFixed(1))}
        </span>
      )}
    </div>
  );
}
