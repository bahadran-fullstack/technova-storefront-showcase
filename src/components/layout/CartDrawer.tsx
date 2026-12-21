"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatNumber } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    setQty,
    removeFromCart,
    cartTotal,
    cartCount,
    pushToast,
  } = useStore();
  const [checkout, setCheckout] = useState(false);

  if (!cartOpen) return null;

  const handleCheckout = () => {
    setCheckout(true);
    window.setTimeout(() => {
      setCheckout(false);
      setCartOpen(false);
      pushToast(
        "info",
        "سفارش نمایشی ثبت شد",
        "این فروشگاه نمونه‌کار است و سفارش واقعی ثبت نمی‌شود.",
      );
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-[80]"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید"
    >
      <div
        className="absolute inset-0 bg-slate-950/50"
        onClick={() => setCartOpen(false)}
      />
      <div className="slide-in-left absolute inset-y-0 end-0 flex w-[92%] max-w-md flex-col bg-white shadow-pop">
        <div className="flex h-14 items-center justify-between border-b border-line px-4">
          <span className="flex items-center gap-2 text-sm font-black">
            <ShoppingCart size={17} className="text-primary-600" />
            سبد خرید ({formatNumber(cartCount)} کالا)
          </span>
          <button
            onClick={() => setCartOpen(false)}
            className="grid size-9 place-items-center rounded-lg bg-page text-ink-soft transition hover:bg-danger hover:text-white"
            aria-label="بستن سبد خرید"
          >
            <X size={18} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <span className="grid size-20 place-items-center rounded-full bg-primary-50 text-primary-500">
              <ShoppingCart size={34} strokeWidth={1.5} />
            </span>
            <div>
              <p className="font-black">سبد خرید شما خالی است!</p>
              <p className="mt-1 text-sm text-muted">
                هنوز محصولی به سبد خرید اضافه نکرده‌اید.
              </p>
            </div>
            <Link
              href="/products"
              onClick={() => setCartOpen(false)}
              className="rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-700"
            >
              شروع خرید
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto p-4">
              {cart.map((line) => (
                <li
                  key={`${line.slug}-${line.color ?? ""}-${line.capacity ?? ""}`}
                  className="flex gap-3 rounded-xl border border-line p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={line.image}
                    alt={line.name}
                    className="size-16 shrink-0 rounded-lg border border-line object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2-fix text-xs font-bold leading-5">
                      {line.name}
                    </p>
                    {(line.color || line.capacity) && (
                      <p className="mt-0.5 text-[11px] text-muted">
                        {[line.color, line.capacity]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-center rounded-lg border border-line">
                        <button
                          onClick={() => setQty(line.slug, line.qty + 1)}
                          className="grid size-7 place-items-center text-ink-soft transition hover:text-primary-600"
                          aria-label="افزایش تعداد"
                        >
                          <Plus size={13} />
                        </button>
                        <span className="w-6 text-center text-xs font-black">
                          {formatNumber(line.qty)}
                        </span>
                        <button
                          onClick={() => setQty(line.slug, line.qty - 1)}
                          className="grid size-7 place-items-center text-ink-soft transition hover:text-primary-600"
                          aria-label="کاهش تعداد"
                        >
                          <Minus size={13} />
                        </button>
                      </div>
                      <span className="whitespace-nowrap text-[13px] font-black text-primary-700">
                        {formatNumber(line.price * line.qty)}
                        <span className="text-[10px]"> تومان</span>
                      </span>
                      <button
                        onClick={() => removeFromCart(line.slug)}
                        className="grid size-7 place-items-center rounded-lg text-muted transition hover:bg-red-50 hover:text-danger"
                        aria-label="حذف"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-3 border-t border-line bg-page p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">مجموع:</span>
                <span className="text-base font-black text-ink">
                  {formatNumber(cartTotal)} تومان
                </span>
              </div>
              <div className="flex gap-2">
                <Link
                  href="/cart"
                  onClick={() => setCartOpen(false)}
                  className="flex-1 rounded-xl border border-primary-200 bg-white py-2.5 text-center text-sm font-bold text-primary-700 transition hover:bg-primary-50"
                >
                  مشاهده سبد خرید
                </Link>
                <button
                  onClick={handleCheckout}
                  disabled={checkout}
                  className="flex-1 rounded-xl bg-primary-600 py-2.5 text-sm font-bold text-white transition hover:bg-primary-700 disabled:opacity-60"
                >
                  {checkout ? "در حال ثبت..." : "تسویه حساب"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
