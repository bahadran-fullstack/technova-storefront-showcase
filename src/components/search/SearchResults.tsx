"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { Search, SearchX, TrendingUp } from "lucide-react";
import { products } from "@/data/products";
import { ProductListing } from "@/components/products/ProductListing";
import { toFa } from "@/lib/format";

const popular = [
  "گوشی",
  "لپ‌تاپ",
  "سامسونگ",
  "ایرپاد",
  "کنسول",
  "ساعت",
  "ایسوس",
];

export function SearchResults() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").trim();

  const results = useMemo(() => {
    if (!q) return [];
    const term = q.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.includes(term) ||
        p.description.toLowerCase().includes(term),
    );
  }, [q]);

  if (!q) {
    return (
      <div className="py-14">
        <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-6 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-primary-50 text-primary-600">
            <Search size={26} />
          </span>
          <h1 className="mt-4 text-base font-black">
            عبارت موردنظر خود را جست‌وجو کنید
          </h1>
          <p className="mt-2 text-xs leading-6 text-muted">
            نام محصول، برند یا دسته‌بندی موردنظرتان را بنویسید؛ مثلاً «آیفون» یا
            «لپ‌تاپ».
          </p>
          <div className="mt-5">
            <p className="mb-2.5 flex items-center justify-center gap-1.5 text-[12px] font-black text-ink-soft">
              <TrendingUp size={14} className="text-accent" />
              جست‌وجوهای پرطرفدار
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {popular.map((t) => (
                <Link
                  key={t}
                  href={`/search?q=${encodeURIComponent(t)}`}
                  className="rounded-full border border-line bg-page px-3.5 py-1.5 text-[12px] font-bold text-ink-soft transition hover:border-primary-300 hover:text-primary-600"
                >
                  {t}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="py-14">
        <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-6 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-red-50 text-danger">
            <SearchX size={26} />
          </span>
          <h1 className="mt-4 text-base font-black">
            نتیجه‌ای برای «{q}» پیدا نشد!
          </h1>
          <p className="mt-2 text-xs leading-6 text-muted">
            املای عبارت را بررسی کنید یا از عبارت‌های کلی‌تر استفاده کنید.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {popular.slice(0, 5).map((t) => (
              <Link
                key={t}
                href={`/search?q=${encodeURIComponent(t)}`}
                className="rounded-full border border-line bg-page px-3.5 py-1.5 text-[12px] font-bold text-ink-soft transition hover:border-primary-300 hover:text-primary-600"
              >
                {t}
              </Link>
            ))}
            <Link
              href="/products"
              className="rounded-full bg-primary-600 px-4 py-1.5 text-[12px] font-black text-white transition hover:bg-primary-700"
            >
              همه محصولات
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ProductListing
      items={results}
      title={`نتایج جست‌وجو برای «${q}»`}
      subtitle={`${toFa(results.length)} محصول یافت شد`}
      breadcrumb={[{ label: "جست‌وجو" }]}
    />
  );
}
