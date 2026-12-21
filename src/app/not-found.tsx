import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-4 py-16 text-center">
      <span className="relative grid size-28 place-items-center rounded-full bg-primary-50 text-primary-500">
        <Compass size={48} strokeWidth={1.5} />
        <span className="absolute -top-2 -end-1 rounded-lg bg-danger px-2.5 py-1 text-sm font-black text-white shadow">
          ۴۰۴
        </span>
      </span>
      <div>
        <h1 className="text-xl font-black md:text-2xl">
          صفحه موردنظر پیدا نشد!
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
          آدرس واردشده اشتباه است یا صفحه حذف شده است. می‌توانید به صفحه اصلی
          برگردید یا محصولات را جست‌وجو کنید.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="flex items-center gap-1.5 rounded-xl bg-primary-600 px-6 py-3 text-sm font-black text-white transition hover:bg-primary-700"
        >
          <Home size={16} />
          صفحه اصلی
        </Link>
        <Link
          href="/products"
          className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-6 py-3 text-sm font-black text-ink-soft transition hover:border-primary-300 hover:text-primary-600"
        >
          <Search size={16} />
          مشاهده محصولات
        </Link>
      </div>
    </div>
  );
}
