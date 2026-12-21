"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ChevronDown,
  Filter,
  RotateCcw,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { Product } from "@/data/taxonomy";
import { ProductCard } from "./ProductCard";
import { formatNumber, toFa } from "@/lib/format";

type SortKey = "newest" | "priceAsc" | "priceDesc" | "bestseller" | "discount";

type Props = {
  items: Product[];
  title: string;
  subtitle?: string;
  breadcrumb?: Array<{ label: string; href?: string }>;
  showBrandFilter?: boolean;
};

const sortOptions: Array<{ key: SortKey; label: string }> = [
  { key: "newest", label: "جدیدترین" },
  { key: "bestseller", label: "پرفروش‌ترین" },
  { key: "priceAsc", label: "ارزان‌ترین" },
  { key: "priceDesc", label: "گران‌ترین" },
  { key: "discount", label: "بیشترین تخفیف" },
];

export function Breadcrumbs({
  items,
}: {
  items: Array<{ label: string; href?: string }>;
}) {
  return (
    <nav
      aria-label="مسیر صفحه"
      className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted"
    >
      <Link href="/" className="transition hover:text-primary-600">
        خانه
      </Link>
      {items.map((it, i) => (
        <span key={it.label + i} className="flex items-center gap-1.5">
          <span>/</span>
          {it.href ? (
            <Link href={it.href} className="transition hover:text-primary-600">
              {it.label}
            </Link>
          ) : (
            <span className="font-bold text-ink-soft">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function ProductListing({
  items,
  title,
  subtitle,
  breadcrumb,
  showBrandFilter = true,
}: Props) {
  const [sort, setSort] = useState<SortKey>("newest");
  const [brandSel, setBrandSel] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [onlyInstallment, setOnlyInstallment] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const priceCeiling = useMemo(
    () => Math.max(...items.map((p) => p.price), 1),
    [items],
  );
  const priceFloor = useMemo(
    () => Math.min(...items.map((p) => p.price), 0),
    [items],
  );
  const ceiling = maxPrice ?? priceCeiling;

  const availableBrands = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of items) map.set(p.brand, (map.get(p.brand) ?? 0) + 1);
    return [...map.entries()];
  }, [items]);

  const filtered = useMemo(() => {
    let list = items.filter((p) => {
      if (brandSel.length && !brandSel.includes(p.brand)) return false;
      if (p.price > ceiling) return false;
      if (onlyDiscount && !(p.oldPrice && p.oldPrice > p.price)) return false;
      if (onlyInstallment && !p.installment) return false;
      return true;
    });
    list = [...list];
    switch (sort) {
      case "priceAsc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "priceDesc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "bestseller":
        list.sort((a, b) => b.sold - a.sold);
        break;
      case "discount": {
        const pct = (p: Product) =>
          p.oldPrice
            ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
            : 0;
        list.sort((a, b) => pct(b) - pct(a));
        break;
      }
      default:
        break;
    }
    return list;
  }, [items, brandSel, ceiling, onlyDiscount, onlyInstallment, sort]);

  const resetFilters = () => {
    setBrandSel([]);
    setMaxPrice(null);
    setOnlyDiscount(false);
    setOnlyInstallment(false);
    setSort("newest");
  };

  const hasActive =
    brandSel.length > 0 ||
    maxPrice !== null ||
    onlyDiscount ||
    onlyInstallment ||
    sort !== "newest";

  const filterPanel = (
    <div className="space-y-5 rounded-2xl border border-line bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-black">
          <SlidersHorizontal size={16} className="text-primary-600" />
          فیلترها
        </span>
        {hasActive && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-[11px] font-bold text-danger transition hover:text-danger-dark"
          >
            <RotateCcw size={12} />
            حذف فیلترها
          </button>
        )}
      </div>

      {showBrandFilter && availableBrands.length > 1 && (
        <fieldset>
          <legend className="mb-2.5 text-[13px] font-black">برند</legend>
          <ul className="space-y-2">
            {availableBrands.map(([b, count]) => (
              <li key={b}>
                <label className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-1.5 py-1 text-[12px] text-ink-soft transition hover:bg-page">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={brandSel.includes(b)}
                      onChange={(e) =>
                        setBrandSel((s) =>
                          e.target.checked
                            ? [...s, b]
                            : s.filter((x) => x !== b),
                        )
                      }
                      className="size-4 rounded accent-primary-600"
                    />
                    <span className="font-bold capitalize">{b}</span>
                  </span>
                  <span className="text-[10px] text-muted">{toFa(count)}</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      <fieldset>
        <legend className="mb-2.5 text-[13px] font-black">حداکثر قیمت</legend>
        <input
          type="range"
          min={priceFloor}
          max={priceCeiling}
          step={100000}
          value={ceiling}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full"
          aria-label="حداکثر قیمت"
        />
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted">
          <span>{formatNumber(priceFloor)}</span>
          <span className="font-black text-primary-700">
            {formatNumber(ceiling)} تومان
          </span>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2.5 text-[13px] font-black">ویژگی‌ها</legend>
        <ul className="space-y-2 text-[12px] text-ink-soft">
          <li>
            <label className="flex cursor-pointer items-center gap-2 px-1.5 py-1">
              <input
                type="checkbox"
                checked={onlyDiscount}
                onChange={(e) => setOnlyDiscount(e.target.checked)}
                className="size-4 rounded accent-primary-600"
              />
              فقط محصولات تخفیف‌دار
            </label>
          </li>
          <li>
            <label className="flex cursor-pointer items-center gap-2 px-1.5 py-1">
              <input
                type="checkbox"
                checked={onlyInstallment}
                onChange={(e) => setOnlyInstallment(e.target.checked)}
                className="size-4 rounded accent-primary-600"
              />
              خرید اقساطی
            </label>
          </li>
        </ul>
      </fieldset>
    </div>
  );

  return (
    <div className="py-5">
      {breadcrumb && (
        <div className="mb-3">
          <Breadcrumbs items={breadcrumb} />
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-lg font-black md:text-xl">{title}</h1>
          {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
        </div>
        <p className="text-[12px] text-muted">
          نمایش {toFa(filtered.length)} محصول از {toFa(items.length)}
        </p>
      </div>

      <div className="flex items-start gap-4">
        {/* desktop sidebar */}
        <aside className="sticky top-44 hidden w-64 shrink-0 lg:block">
          {filterPanel}
        </aside>

        <div className="min-w-0 flex-1">
          {/* toolbar */}
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5">
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-1.5 rounded-lg bg-primary-50 px-3 py-1.5 text-[12px] font-black text-primary-700 lg:hidden"
            >
              <Filter size={14} />
              فیلترها
            </button>
            <div className="ms-auto flex items-center gap-2">
              <span className="hidden text-[11px] text-muted sm:block">
                مرتب‌سازی:
              </span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="appearance-none rounded-lg border border-line bg-white py-1.5 ps-3 pe-8 text-[12px] font-bold text-ink outline-none transition hover:border-primary-300"
                  aria-label="مرتب‌سازی"
                >
                  {sortOptions.map((o) => (
                    <option key={o.key} value={o.key}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute inset-y-0 my-auto end-2 text-muted"
                />
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-white py-16 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-page text-muted">
                <SearchX size={30} strokeWidth={1.6} />
              </span>
              <div>
                <p className="font-black">محصولی با این فیلترها پیدا نشد!</p>
                <p className="mt-1 text-xs text-muted">
                  فیلترها را تغییر دهید یا عبارت دیگری را جست‌وجو کنید.
                </p>
              </div>
              <button
                onClick={resetFilters}
                className="rounded-xl bg-primary-600 px-5 py-2.5 text-xs font-black text-white transition hover:bg-primary-700"
              >
                حذف همه فیلترها
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* mobile filter sheet */}
      {filtersOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-slate-950/50"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="slide-in-right absolute inset-y-0 start-0 flex w-[88%] max-w-sm flex-col bg-white">
            <div className="flex h-14 items-center justify-between border-b border-line px-4">
              <span className="text-sm font-black">فیلتر محصولات</span>
              <button
                onClick={() => setFiltersOpen(false)}
                className="grid size-9 place-items-center rounded-lg bg-page"
                aria-label="بستن"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{filterPanel}</div>
            <div className="border-t border-line p-4">
              <button
                onClick={() => setFiltersOpen(false)}
                className="w-full rounded-xl bg-primary-600 py-2.5 text-sm font-black text-white"
              >
                نمایش {toFa(filtered.length)} محصول
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
