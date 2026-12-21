"use client";

import Link from "next/link";
import { Heart, Scale, ShoppingCart, Zap } from "lucide-react";
import type { Product } from "@/data/taxonomy";
import { useStore } from "@/lib/store";
import { discountPercent, formatNumber, toFa } from "@/lib/format";

type Props = {
  product: Product;
  rank?: number;
};

export function ProductCard({ product, rank }: Props) {
  const { addToCart, toggleWishlist, inWishlist, toggleCompare, inCompare } =
    useStore();
  const pct = discountPercent(product.price, product.oldPrice);
  const liked = inWishlist(product.slug);
  const compared = inCompare(product.slug);
  /* نمایش تصویر متناسب با ماهیت هر دسته (contain بدون کشیدگی) */
  const imgPad: Record<string, string> = {
    mobiles: "p-2",
    laptops: "p-2",
    tablets: "p-2",
    watches: "p-2",
    earbuds: "p-1.5",
    speakers: "p-2",
    consoles: "p-3",
    gaming: "p-3",
    cameras: "p-3",
    accessories: "p-3",
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-card-hover">
      {/* badges + actions */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between p-2.5">
        <div className="flex flex-col gap-1.5">
          {pct && (
            <span className="rounded-md bg-danger px-2 py-1 text-[11px] font-black text-white shadow-sm">
              {toFa(pct)}٪
            </span>
          )}
          {product.badge === "new" && (
            <span className="rounded-md bg-success px-2 py-1 text-[11px] font-black text-white shadow-sm">
              جدید
            </span>
          )}
          {product.badge === "hot" && (
            <span className="flex items-center gap-1 rounded-md bg-accent px-2 py-1 text-[11px] font-black text-white shadow-sm">
              <Zap size={11} fill="currentColor" />
              پرفروش
            </span>
          )}
          {rank !== undefined && (
            <span className="grid size-7 place-items-center rounded-full bg-ink/85 text-[13px] font-black text-white shadow">
              {toFa(rank)}
            </span>
          )}
        </div>
        <div className="pointer-events-auto flex flex-col gap-1.5">
          <button
            onClick={() => toggleWishlist(product.slug)}
            className={`grid size-8 place-items-center rounded-full border bg-white/95 shadow-sm transition ${
              liked
                ? "border-pink-200 text-pink-500"
                : "border-line text-muted hover:text-pink-500"
            }`}
            aria-label={
              liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"
            }
            aria-pressed={liked}
          >
            <Heart size={15} fill={liked ? "currentColor" : "none"} />
          </button>
          <button
            onClick={() => toggleCompare(product.slug)}
            className={`grid size-8 place-items-center rounded-full border bg-white/95 shadow-sm transition ${
              compared
                ? "border-amber-300 text-amber-500"
                : "border-line text-muted hover:text-amber-500"
            }`}
            aria-label={compared ? "حذف از مقایسه" : "افزودن به مقایسه"}
            aria-pressed={compared}
          >
            <Scale size={14} />
          </button>
        </div>
      </div>

      {/* image */}
      <Link
        href={`/product/${product.slug}`}
        className={`relative block aspect-square overflow-hidden bg-white ${
          imgPad[product.category] ?? "p-3"
        }`}
        tabIndex={-1}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.name}
          width={400}
          height={400}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        {!product.stock && (
          <span className="absolute inset-0 grid place-items-center bg-white/70">
            <span className="rounded-lg bg-ink/85 px-3 py-1.5 text-xs font-black text-white">
              ناموجود
            </span>
          </span>
        )}
      </Link>

      {/* body */}
      <div className="flex flex-1 flex-col px-3.5 pb-3.5">
        <span className="text-[11px] font-bold text-muted">
          {product.brand.toUpperCase()}
        </span>
        <h3 className="mt-1 min-h-[40px]">
          <Link
            href={`/product/${product.slug}`}
            className="line-clamp-2-fix text-[13px] font-bold leading-5 text-ink transition hover:text-primary-600"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-2.5 flex min-h-[46px] flex-col justify-end">
          {product.oldPrice ? (
            <p className="text-[11px] text-muted line-through">
              {formatNumber(product.oldPrice)}
            </p>
          ) : (
            <span aria-hidden />
          )}
          <p className="mt-0.5 text-[15px] font-black text-primary-700">
            {formatNumber(product.price)}
            <span className="text-[11px] font-bold text-muted"> تومان</span>
          </p>
        </div>

        {product.installment && (
          <p className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-md bg-accent/10 px-1.5 py-0.5 text-[10px] font-black text-accent-dark">
            خرید اقساطی
          </p>
        )}

        <div className="mt-auto pt-3">
          <button
            onClick={() =>
              product.stock &&
              addToCart(
                {
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  image: product.images[0],
                },
                1,
                {
                  color: product.colors?.[0]?.name,
                  capacity: product.capacities?.[0],
                },
              )
            }
            disabled={!product.stock}
            className="flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-primary-600 text-[12px] font-black text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <ShoppingCart size={14} />
            {product.stock ? "افزودن به سبد خرید" : "ناموجود"}
          </button>
        </div>
      </div>
    </article>
  );
}
