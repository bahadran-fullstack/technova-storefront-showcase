"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/lib/store";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { toFa } from "@/lib/format";

export function WishlistView() {
  const { wishlist } = useStore();
  const items = wishlist
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="py-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-pink-50 text-pink-500">
          <Heart size={22} />
        </span>
        <div>
          <h1 className="text-lg font-black md:text-xl">علاقه‌مندی‌های شما</h1>
          <p className="mt-0.5 text-xs text-muted">
            {items.length > 0
              ? `${toFa(items.length)} محصول ذخیره‌شده`
              : "لیست شما خالی است"}
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-line bg-white py-16 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-pink-50 text-pink-400">
            <Heart size={32} strokeWidth={1.5} />
          </span>
          <div>
            <p className="font-black">هنوز محصولی ذخیره نکرده‌اید!</p>
            <p className="mt-1.5 text-xs text-muted">
              با زدن روی آیکن قلب محصولات، آن‌ها را اینجا نگه دارید.
            </p>
          </div>
          <Link
            href="/products"
            className="rounded-xl bg-primary-600 px-7 py-3 text-sm font-black text-white transition hover:bg-primary-700"
          >
            مشاهده محصولات
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
