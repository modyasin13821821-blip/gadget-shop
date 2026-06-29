import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-app grid min-h-[60vh] place-items-center py-20 text-center">
      <div className="space-y-6">
        <h1 className="text-7xl font-extrabold text-gradient">۴۰۴</h1>
        <h2 className="text-2xl font-bold">صفحه مورد نظر یافت نشد</h2>
        <p className="text-slate-400">
          ممکن است آدرس اشتباه باشد یا صفحه حذف شده باشد.
        </p>
        <Link href="/" className="btn-primary">
          بازگشت به خانه
        </Link>
      </div>
    </div>
  );
}
