import type { Metadata } from "next";
import Link from "next/link";
import { Award } from "lucide-react";
import { brands } from "@/data/taxonomy";
import { byBrand } from "@/data/products";
import { toFa } from "@/lib/format";
import { Breadcrumbs } from "@/components/products/ProductListing";

export const metadata: Metadata = {
  title: "برندها",
  description:
    "فهرست برندهای موجود در فروشگاه تک‌نوا؛ اپل، سامسونگ، شیائومی، ایسوس و دیگران.",
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return (
    <div className="py-6">
      <Breadcrumbs items={[{ label: "برندها" }]} />
      <div className="mt-3 mb-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-primary-50 text-primary-600">
          <Award size={20} />
        </span>
        <div>
          <h1 className="text-lg font-black md:text-xl">
            برندهای محبوب تک‌نوا
          </h1>
          <p className="mt-0.5 text-xs text-muted">
            {toFa(brands.length)} برند معتبر در حوزه موبایل و تکنولوژی
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {brands.map((b) => {
          const count = byBrand(b.slug).length;
          return (
            <Link
              key={b.slug}
              href={`/brand/${b.slug}`}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-line bg-white p-5 text-center transition hover:-translate-y-1 hover:border-primary-300 hover:shadow-card-hover"
            >
              <span className="grid size-14 place-items-center rounded-full bg-page text-xl font-black tracking-tight text-slate-400 transition group-hover:bg-primary-50 group-hover:text-primary-600">
                {b.latin.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-base font-black text-slate-500 transition group-hover:text-primary-600">
                {b.latin}
              </span>
              <span className="text-[12px] font-bold text-ink">{b.name}</span>
              <span className="rounded-full bg-primary-50 px-2.5 py-1 text-[10px] font-black text-primary-600">
                {toFa(count)} محصول
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
