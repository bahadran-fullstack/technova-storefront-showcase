"use client";

import Link from "next/link";
import { Scale, Trash2, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { products } from "@/data/products";
import { categoryTitle } from "@/data/products";
import { discountPercent, formatNumber, toFa } from "@/lib/format";
import { ProductCard } from "@/components/products/ProductCard";

export function CompareView() {
  const { compare, toggleCompare, clearCompare } = useStore();
  const items = compare
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (items.length === 0) {
    const suggestions = products.slice(0, 4);
    return (
      <div className="py-6">
        <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-line bg-white py-16 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-amber-50 text-amber-400">
            <Scale size={32} strokeWidth={1.5} />
          </span>
          <div>
            <p className="font-black">لیست مقایسه خالی است!</p>
            <p className="mt-1.5 text-xs leading-6 text-muted">
              با انتخاب آیکن مقایسه روی کارت محصولات (حداکثر ۴ مورد)، محصولات را
              کنار هم ببینید.
            </p>
          </div>
          <Link
            href="/products"
            className="rounded-xl bg-primary-600 px-7 py-3 text-sm font-black text-white transition hover:bg-primary-700"
          >
            انتخاب محصول برای مقایسه
          </Link>
        </div>

        <section className="mt-8">
          <h2 className="mb-4 text-sm font-black">پیشنهاد ما برای مقایسه</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {suggestions.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  /* union of spec keys across selected products */
  const specKeys: string[] = [];
  for (const p of items)
    for (const [k] of p.specs) if (!specKeys.includes(k)) specKeys.push(k);

  const rows: Array<{
    label: string;
    render: (p: (typeof items)[number]) => React.ReactNode;
  }> = [
    {
      label: "قیمت",
      render: (p) => (
        <span className="font-black text-primary-700">
          {formatNumber(p.price)} تومان
        </span>
      ),
    },
    {
      label: "تخفیف",
      render: (p) => {
        const pct = discountPercent(p.price, p.oldPrice);
        return pct ? (
          <span className="rounded-md bg-danger px-2 py-0.5 text-[11px] font-black text-white">
            {toFa(pct)}٪
          </span>
        ) : (
          <span className="text-muted">—</span>
        );
      },
    },
    {
      label: "برند",
      render: (p) => <span className="font-bold capitalize">{p.brand}</span>,
    },
    {
      label: "دسته‌بندی",
      render: (p) => <span>{categoryTitle(p.category)}</span>,
    },
    {
      label: "امتیاز",
      render: (p) => (
        <span className="font-bold text-amber-600">
          {p.rating.toFixed(1)} از ۵
        </span>
      ),
    },
    { label: "موجودی", render: (p) => (p.stock ? "موجود" : "ناموجود") },
    ...specKeys.map((key) => ({
      label: key,
      render: (p: (typeof items)[number]) => {
        const found = p.specs.find(([k]) => k === key);
        return found ? found[1] : <span className="text-muted">—</span>;
      },
    })),
    {
      label: "عملیات",
      render: (p) => (
        <Link
          href={`/product/${p.slug}`}
          className="rounded-lg bg-primary-600 px-3 py-2 text-[11px] font-black text-white transition hover:bg-primary-700"
        >
          مشاهده
        </Link>
      ),
    },
  ];

  return (
    <div className="py-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-amber-50 text-amber-500">
            <Scale size={22} />
          </span>
          <div>
            <h1 className="text-lg font-black md:text-xl">مقایسه محصولات</h1>
            <p className="mt-0.5 text-xs text-muted">
              {toFa(items.length)} محصول در حال مقایسه (حداکثر ۴)
            </p>
          </div>
        </div>
        <button
          onClick={clearCompare}
          className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-3.5 py-2 text-[12px] font-bold text-danger transition hover:bg-red-50"
        >
          <Trash2 size={14} />
          پاک کردن لیست
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-[13px]">
          <thead>
            <tr className="border-b border-line">
              <th className="w-32 p-3 text-start text-[12px] font-black text-muted">
                ویژگی
              </th>
              {items.map((p) => (
                <th key={p.slug} className="min-w-52 p-3 align-top">
                  <div className="relative">
                    <button
                      onClick={() => toggleCompare(p.slug)}
                      className="absolute -top-1 -end-1 grid size-7 place-items-center rounded-full bg-page text-muted transition hover:bg-red-50 hover:text-danger"
                      aria-label="حذف از مقایسه"
                    >
                      <X size={14} />
                    </button>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="mx-auto size-24 object-contain"
                    />
                    <p className="line-clamp-2-fix mt-2 text-[12px] font-bold leading-5">
                      {p.name}
                    </p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} className={i % 2 ? "bg-page/60" : ""}>
                <th className="border-t border-line p-3 text-start text-[12px] font-black text-ink-soft">
                  {row.label}
                </th>
                {items.map((p) => (
                  <td
                    key={p.slug}
                    className="border-t border-line p-3 text-ink-soft"
                  >
                    {row.render(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
