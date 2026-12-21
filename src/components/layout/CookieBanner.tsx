"use client";

import { useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";

const KEY = "tn:cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(KEY)) {
        const t = window.setTimeout(() => setVisible(true), 1200);
        return () => window.clearTimeout(t);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const decide = (value: "all" | "necessary" | "dismissed") => {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4"
      role="dialog"
      aria-label="کوکی‌ها"
    >
      <div className="container-shop mx-auto max-w-4xl rounded-2xl border border-line bg-white/95 p-4 shadow-pop backdrop-blur sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-600">
            <Cookie size={22} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-black">ما از کوکی‌ها استفاده می‌کنیم</p>
            <p className="mt-1 text-xs leading-6 text-muted">
              این نمونه‌کار برای بهبود تجربه کاربری از ذخیره‌سازی محلی مرورگر
              (LocalStorage) استفاده می‌کند؛ مانند سبد خرید و علاقه‌مندی‌های
              شما. هیچ داده‌ای به سرور ارسال نمی‌شود.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              onClick={() => decide("all")}
              className="rounded-lg bg-primary-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-700"
            >
              پذیرش همه
            </button>
            <button
              onClick={() => decide("necessary")}
              className="rounded-lg border border-line bg-white px-4 py-2 text-xs font-bold text-ink-soft transition hover:bg-page"
            >
              فقط ضروری
            </button>
            <button
              onClick={() => decide("dismissed")}
              className="grid size-9 place-items-center rounded-lg text-muted transition hover:bg-page"
              aria-label="بستن"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
