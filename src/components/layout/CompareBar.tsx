"use client";

import Link from "next/link";
import { Scale, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { products } from "@/data/products";
import { toFa } from "@/lib/format";

/** نوار شناور لیست مقایسه — وقتی محصولی انتخاب شده باشد */
export function CompareBar() {
  const { compare, toggleCompare, clearCompare } = useStore();
  if (compare.length === 0) return null;

  const items = compare
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-primary-200 bg-primary-50/95 backdrop-blur">
      <div className="container-shop flex h-16 items-center gap-3">
        <span className="hidden items-center gap-2 text-xs font-black text-primary-800 sm:flex">
          <Scale size={16} />
          مقایسه ({toFa(compare.length)})
        </span>
        <ul className="flex flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
          {items.map(
            (p) =>
              p && (
                <li
                  key={p.slug}
                  className="flex shrink-0 items-center gap-1.5 rounded-lg border border-white bg-white px-2 py-1.5 shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.images[0]}
                    alt=""
                    className="size-7 object-contain"
                  />
                  <span className="max-w-28 truncate text-[11px] font-bold">
                    {p.name}
                  </span>
                  <button
                    onClick={() => toggleCompare(p.slug)}
                    className="text-muted transition hover:text-danger"
                    aria-label="حذف از مقایسه"
                  >
                    <X size={13} />
                  </button>
                </li>
              ),
          )}
        </ul>
        <button
          onClick={clearCompare}
          className="hidden rounded-lg px-3 py-2 text-[11px] font-bold text-muted transition hover:bg-white hover:text-danger sm:block"
        >
          پاک کردن
        </button>
        <Link
          href="/compare"
          className="shrink-0 rounded-lg bg-primary-600 px-4 py-2.5 text-xs font-black text-white transition hover:bg-primary-700"
        >
          مقایسه نهایی
        </Link>
      </div>
    </div>
  );
}
