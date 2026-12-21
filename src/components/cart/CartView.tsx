"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  BadgePercent,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatNumber, toFa } from "@/lib/format";

export function CartView() {
  const {
    cart,
    setQty,
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount,
    pushToast,
  } = useStore();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [checkout, setCheckout] = useState(false);

  const shipping = cartTotal >= 5000000 || cartTotal === 0 ? 0 : 390000;
  const payable = Math.max(cartTotal - discount, 0) + shipping;

  const applyCoupon = () => {
    if (coupon.trim().toLowerCase() === "technova") {
      setDiscount(Math.round(cartTotal * 0.05));
      pushToast(
        "success",
        "کد تخفیف اعمال شد",
        "۵٪ تخفیف روی مبلغ سبد خرید اعمال شد.",
      );
    } else {
      setDiscount(0);
      pushToast(
        "error",
        "کد تخفیف معتبر نیست",
        "برای نمایش، کد technova را امتحان کنید.",
      );
    }
  };

  const checkoutDemo = () => {
    setCheckout(true);
    window.setTimeout(() => {
      setCheckout(false);
      pushToast(
        "info",
        "سفارش نمایشی ثبت شد",
        "این فروشگاه نمونه‌کار است؛ سفارش واقعی ثبت نمی‌شود.",
      );
      clearCart();
      setDiscount(0);
      setCoupon("");
    }, 1100);
  };

  return (
    <div className="py-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-primary-50 text-primary-600">
          <ShoppingCart size={22} />
        </span>
        <div>
          <h1 className="text-lg font-black md:text-xl">سبد خرید شما</h1>
          <p className="mt-0.5 text-xs text-muted">
            {cartCount > 0
              ? `${toFa(cartCount)} کالا در سبد شما`
              : "سبد خرید خالی است"}
          </p>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-line bg-white py-16 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-page text-muted">
            <ShoppingCart size={34} strokeWidth={1.5} />
          </span>
          <div>
            <p className="font-black">هنوز محصولی اضافه نکرده‌اید!</p>
            <p className="mt-1.5 text-xs text-muted">
              از میان هزاران محصول تک‌نوا دست‌بزنید و به سبد اضافه کنید.
            </p>
          </div>
          <Link
            href="/products"
            className="rounded-xl bg-primary-600 px-7 py-3 text-sm font-black text-white transition hover:bg-primary-700"
          >
            شروع خرید
          </Link>
        </div>
      ) : (
        <div className="flex flex-col items-start gap-4 lg:flex-row">
          {/* lines */}
          <ul className="w-full flex-1 space-y-3">
            {cart.map((line) => (
              <li
                key={`${line.slug}-${line.color ?? ""}-${line.capacity ?? ""}`}
                className="flex gap-3 rounded-2xl border border-line bg-white p-3.5 sm:gap-4"
              >
                <Link
                  href={`/product/${line.slug}`}
                  className="size-20 shrink-0 overflow-hidden rounded-xl border border-line sm:size-24"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={line.image}
                    alt={line.name}
                    className="h-full w-full bg-white object-contain p-1.5"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <Link
                    href={`/product/${line.slug}`}
                    className="line-clamp-2-fix text-[13px] font-bold leading-6 transition hover:text-primary-600"
                  >
                    {line.name}
                  </Link>
                  {(line.color || line.capacity) && (
                    <p className="mt-1 text-[11px] text-muted">
                      {[line.color, line.capacity].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                    <div className="flex h-9 items-center rounded-lg border border-line">
                      <button
                        onClick={() => setQty(line.slug, line.qty + 1)}
                        className="grid h-full w-8 place-items-center text-ink-soft hover:text-primary-600"
                        aria-label="افزایش"
                      >
                        <Plus size={14} />
                      </button>
                      <span className="w-7 text-center text-[13px] font-black">
                        {toFa(line.qty)}
                      </span>
                      <button
                        onClick={() => setQty(line.slug, line.qty - 1)}
                        className="grid h-full w-8 place-items-center text-ink-soft hover:text-primary-600"
                        aria-label="کاهش"
                      >
                        <Minus size={14} />
                      </button>
                    </div>
                    <span className="text-sm font-black text-primary-700">
                      {formatNumber(line.price * line.qty)} تومان
                    </span>
                    <span className="text-[11px] text-muted">
                      هر واحد {formatNumber(line.price)}
                    </span>
                    <button
                      onClick={() => removeFromCart(line.slug)}
                      className="ms-auto flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold text-muted transition hover:bg-red-50 hover:text-danger"
                    >
                      <Trash2 size={13} />
                      حذف
                    </button>
                  </div>
                </div>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  clearCart();
                  setDiscount(0);
                  pushToast("info", "سبد خرید خالی شد");
                }}
                className="text-[12px] font-bold text-danger transition hover:text-danger-dark"
              >
                خالی کردن سبد خرید
              </button>
            </li>
          </ul>

          {/* summary */}
          <aside className="w-full shrink-0 rounded-2xl border border-line bg-white p-5 lg:sticky lg:top-44 lg:w-80">
            <h2 className="text-sm font-black">خلاصه سفارش</h2>

            <div className="mt-4 flex gap-2">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="کد تخفیف (technova)"
                className="h-10 flex-1 rounded-lg border border-line bg-page px-3 text-[12px] outline-none focus:border-primary-300 focus:bg-white"
                aria-label="کد تخفیف"
              />
              <button
                onClick={applyCoupon}
                className="flex h-10 items-center gap-1 rounded-lg bg-ink px-3.5 text-[12px] font-black text-white transition hover:bg-slate-700"
              >
                <BadgePercent size={14} />
                اعمال
              </button>
            </div>

            <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-muted">قیمت کالاها ({toFa(cartCount)})</dt>
                <dd className="font-bold">{formatNumber(cartTotal)} تومان</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <dt>تخفیف کد</dt>
                  <dd className="font-bold">
                    - {formatNumber(discount)} تومان
                  </dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-muted">هزینه ارسال</dt>
                <dd className="font-bold">
                  {shipping === 0
                    ? "رایگان"
                    : `${formatNumber(shipping)} تومان`}
                </dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base">
                <dt className="font-black">مبلغ قابل پرداخت</dt>
                <dd className="font-black text-primary-700">
                  {formatNumber(payable)} تومان
                </dd>
              </div>
            </dl>

            <button
              onClick={checkoutDemo}
              disabled={checkout}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-black text-white transition hover:bg-primary-700 disabled:opacity-60"
            >
              {checkout ? "در حال ثبت سفارش..." : "ثبت سفارش"}
              {!checkout && <ArrowLeft size={16} />}
            </button>

            <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-5 text-muted">
              <ShieldCheck
                size={14}
                className="mt-0.5 shrink-0 text-emerald-500"
              />
              خرید شما در این نمونه‌کار صرفاً نمایشی است و هیچ پرداختی انجام
              نمی‌شود.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
