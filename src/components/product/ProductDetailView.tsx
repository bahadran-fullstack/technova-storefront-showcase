"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Heart,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  Scale,
  Share2,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import type { Product } from "@/data/taxonomy";
import { useStore } from "@/lib/store";
import { discountPercent, formatNumber, toFa } from "@/lib/format";
import { ProductCarousel } from "@/components/ui/Carousels";

type Props = { product: Product; related: Product[] };

const tabs = [
  { id: "desc", label: "توضیحات" },
  { id: "specs", label: "مشخصات فنی" },
  { id: "reviews", label: "نظرات کاربران" },
] as const;

const demoReviews = [
  {
    name: "کاربر نمونه",
    date: "۳ روز پیش",
    rating: 5,
    text: "بسته‌بندی عالی بود و محصول دقیقاً مطابق توضیحات سایت بود. ارسال هم سریع انجام شد.",
  },
  {
    name: "خریدار قبلی",
    date: "۲ هفته پیش",
    rating: 4,
    text: "کیفیت محصول خوب بود؛ فقط انتظار داشتم راهنمای فارسی هم داشته باشد.",
  },
];

export function ProductDetailView({ product, related }: Props) {
  const {
    addToCart,
    toggleWishlist,
    inWishlist,
    toggleCompare,
    inCompare,
    pushToast,
  } = useStore();

  const [imgIdx, setImgIdx] = useState(0);
  const [color, setColor] = useState(product.colors?.[0]?.name);
  const [capacity, setCapacity] = useState(
    product.capacities?.[0] ?? product.sizes?.[0],
  );
  const [qty, setQtyState] = useState(1);
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("desc");

  const pct = discountPercent(product.price, product.oldPrice);
  const liked = inWishlist(product.slug);
  const compared = inCompare(product.slug);

  const specRows = useMemo(() => product.specs, [product]);

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        pushToast("success", "لینک محصول کپی شد");
      }
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      {/* ---------------------------------------------- gallery */}
      <div className="rounded-2xl border border-line bg-white p-4">
        <div className="group relative aspect-square overflow-hidden rounded-xl bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={imgIdx}
            src={product.images[imgIdx]}
            alt={`${product.name} — تصویر ${toFa(imgIdx + 1)}`}
            width={800}
            height={800}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 start-3 flex flex-col gap-1.5">
            {pct && (
              <span className="rounded-lg bg-danger px-2.5 py-1 text-[12px] font-black text-white">
                {toFa(pct)}٪ تخفیف
              </span>
            )}
            {product.badge === "new" && (
              <span className="rounded-lg bg-success px-2.5 py-1 text-[11px] font-black text-white">
                جدید
              </span>
            )}
            {product.badge === "hot" && (
              <span className="flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1 text-[11px] font-black text-white">
                <Zap size={12} fill="currentColor" />
                پرفروش
              </span>
            )}
          </div>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {product.images.map((src, i) => (
            <button
              key={src}
              onClick={() => setImgIdx(i)}
              className={`size-16 shrink-0 rounded-lg border-2 p-1 transition ${
                i === imgIdx
                  ? "border-primary-600 bg-primary-50"
                  : "border-line bg-white hover:border-primary-300"
              }`}
              aria-label={`تصویر ${toFa(i + 1)}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={product.name} className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      </div>

      {/* ---------------------------------------------- info */}
      <div className="rounded-2xl border border-line bg-white p-4 md:p-5">
        <div className="flex items-center gap-2 text-[11px] font-bold text-muted">
          <Link
            href={`/brand/${product.brand}`}
            className="text-primary-600 hover:underline"
          >
            {product.brand}
          </Link>
          <span>/</span>
          <Link
            href={`/category/${product.category}`}
            className="hover:text-primary-600"
          >
            {product.category === "mobiles"
              ? "گوشی موبایل"
              : product.category === "laptops"
                ? "لپ‌تاپ"
                : product.category}
          </Link>
        </div>

        <h1 className="mt-2 text-base font-black leading-8 md:text-lg md:leading-9">
          {product.name}
        </h1>

        <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[12px]">
          <span className="flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 font-black text-amber-600">
            <Star size={13} fill="currentColor" />
            {product.rating.toFixed(1)}
          </span>
          <span className="text-muted">{toFa(product.reviews)} دیدگاه</span>
          <span className="text-muted">|</span>
          <span className="text-muted">{toFa(product.sold)} فروش</span>
          <span
            className={`rounded-lg px-2 py-1 font-black ${
              product.stock
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-500"
            }`}
          >
            {product.stock ? "موجود در انبار" : "ناموجود"}
          </span>
        </div>

        {/* price box */}
        <div className="mt-4 rounded-xl bg-primary-50 p-4">
          <div className="flex flex-wrap items-end gap-3">
            <span className="text-2xl font-black text-primary-700 md:text-3xl">
              {formatNumber(product.price)}
              <span className="text-sm"> تومان</span>
            </span>
            {product.oldPrice && (
              <span className="pb-1 text-sm text-muted line-through">
                {formatNumber(product.oldPrice)}
              </span>
            )}
            {pct && (
              <span className="mb-1 rounded-md bg-danger px-2 py-0.5 text-[11px] font-black text-white">
                شما {formatNumber(product.oldPrice! - product.price)} تومان سود
                می‌کنید
              </span>
            )}
          </div>
          {product.installment && (
            <p className="mt-2 text-[12px] font-bold text-accent-dark">
              یا {toFa(12)} قسط ماهانه{" "}
              {formatNumber(Math.round(product.price / 12))} تومان بدون بهره
            </p>
          )}
        </div>

        {/* options */}
        {product.colors && (
          <div className="mt-4">
            <p className="mb-2 text-[13px] font-black">
              رنگ: <span className="font-bold text-muted">{color}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                    color === c.name
                      ? "border-primary-600 bg-primary-50 text-primary-700"
                      : "border-line text-ink-soft hover:border-primary-300"
                  }`}
                  aria-pressed={color === c.name}
                >
                  <span
                    className="size-4 rounded-full border border-black/10"
                    style={{ background: c.hex }}
                  />
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {(product.capacities || product.sizes) && (
          <div className="mt-4">
            <p className="mb-2 text-[13px] font-black">
              {product.capacities ? "ظرفیت" : "سایز"}:{" "}
              <span className="font-bold text-muted">{capacity}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {(product.capacities ?? product.sizes ?? []).map((c) => (
                <button
                  key={c}
                  onClick={() => setCapacity(c)}
                  className={`rounded-lg border px-3 py-1.5 text-[11px] font-bold transition ${
                    capacity === c
                      ? "border-primary-600 bg-primary-50 text-primary-700"
                      : "border-line text-ink-soft hover:border-primary-300"
                  }`}
                  aria-pressed={capacity === c}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* actions */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="flex h-12 items-center rounded-xl border border-line">
            <button
              onClick={() => setQtyState((q) => Math.min(q + 1, 10))}
              className="grid h-full w-10 place-items-center text-ink-soft transition hover:text-primary-600"
              aria-label="افزایش تعداد"
            >
              <Plus size={16} />
            </button>
            <span className="w-8 text-center text-sm font-black">
              {toFa(qty)}
            </span>
            <button
              onClick={() => setQtyState((q) => Math.max(q - 1, 1))}
              className="grid h-full w-10 place-items-center text-ink-soft transition hover:text-primary-600"
              aria-label="کاهش تعداد"
            >
              <Minus size={16} />
            </button>
          </div>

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
                qty,
                { color, capacity },
              )
            }
            disabled={!product.stock}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 text-sm font-black text-white transition hover:bg-primary-700 disabled:bg-slate-300"
          >
            <ShoppingCart size={18} />
            {product.stock ? "افزودن به سبد خرید" : "ناموجود"}
          </button>

          <button
            onClick={() => toggleWishlist(product.slug)}
            className={`grid size-12 place-items-center rounded-xl border transition ${
              liked
                ? "border-pink-200 bg-pink-50 text-pink-500"
                : "border-line text-muted hover:text-pink-500"
            }`}
            aria-label="علاقه‌مندی"
            aria-pressed={liked}
          >
            <Heart size={19} fill={liked ? "currentColor" : "none"} />
          </button>
          <button
            onClick={() => toggleCompare(product.slug)}
            className={`grid size-12 place-items-center rounded-xl border transition ${
              compared
                ? "border-amber-300 bg-amber-50 text-amber-500"
                : "border-line text-muted hover:text-amber-500"
            }`}
            aria-label="مقایسه"
            aria-pressed={compared}
          >
            <Scale size={18} />
          </button>
          <button
            onClick={share}
            className="grid size-12 place-items-center rounded-xl border border-line text-muted transition hover:text-primary-600"
            aria-label="اشتراک‌گذاری"
          >
            <Share2 size={18} />
          </button>
        </div>

        {/* services */}
        <ul className="mt-4 grid gap-2 rounded-xl border border-line p-3 text-[11px] font-bold text-ink-soft sm:grid-cols-3">
          <li className="flex items-center gap-1.5">
            <Truck size={15} className="text-primary-600" />
            ارسال سریع (۱ تا ۳ روز کاری)
          </li>
          <li className="flex items-center gap-1.5">
            <PackageCheck size={15} className="text-primary-600" />
            گارانتی اصالت کالا
          </li>
          <li className="flex items-center gap-1.5">
            <RotateCcw size={15} className="text-primary-600" />۷ روز ضمانت
            بازگشت
          </li>
        </ul>
      </div>

      {/* ---------------------------------------------- tabs */}
      <div className="lg:col-span-2">
        <div className="rounded-2xl border border-line bg-white">
          <div
            className="flex gap-1 overflow-x-auto border-b border-line px-3 no-scrollbar"
            role="tablist"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`relative shrink-0 px-4 py-3.5 text-[13px] font-black transition ${
                  tab === t.id
                    ? "text-primary-600"
                    : "text-muted hover:text-ink"
                }`}
              >
                {t.label}
                {tab === t.id && (
                  <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary-600" />
                )}
              </button>
            ))}
          </div>

          <div className="p-4 md:p-5">
            {tab === "desc" && (
              <div className="space-y-3 text-[13px] leading-8 text-ink-soft">
                <p>{product.description}</p>
                <p>
                  تمام محصولات تک‌نوا پیش از ارسال از نظر سلامت فیزیکی و اصالت
                  بررسی می‌شوند و همراه با فاکتور رسمی و گارانتی شرکتی به دست
                  شما می‌رسند. این صفحه بخشی از یک نمونه‌کار نمایشی است و
                  قیمت‌ها صرفاً جنبه نمایشی دارند.
                </p>
              </div>
            )}

            {tab === "specs" && (
              <table className="w-full text-[13px]">
                <tbody>
                  {specRows.map(([k, v], i) => (
                    <tr key={k} className={i % 2 ? "bg-page" : ""}>
                      <th className="w-44 border border-line px-3 py-2.5 text-start font-black text-ink">
                        {k}
                      </th>
                      <td className="border border-line px-3 py-2.5 text-ink-soft">
                        {v}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === "reviews" && (
              <div className="space-y-3">
                {demoReviews.map((r) => (
                  <div
                    key={r.name}
                    className="rounded-xl border border-line p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-black">{r.name}</span>
                      <span className="text-[11px] text-muted">{r.date}</span>
                    </div>
                    <div className="mt-1 flex gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={13}
                          fill={i < r.rating ? "currentColor" : "none"}
                          className={i < r.rating ? "" : "text-slate-300"}
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-[12px] leading-7 text-ink-soft">
                      {r.text}
                    </p>
                  </div>
                ))}
                <p className="text-[11px] text-muted">
                  نظرات بالا نمونه‌ای و صرفاً برای نمایش بخش دیدگاه‌ها هستند.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ---------------------------------------------- related */}
      {related.length > 0 && (
        <section className="lg:col-span-2" aria-label="محصولات مرتبط">
          <h2 className="section-title mb-4">محصولات مرتبط</h2>
          <ProductCarousel
            products={related}
            id={`related-${product.slug}`}
            autoplay={false}
          />
        </section>
      )}
    </div>
  );
}
