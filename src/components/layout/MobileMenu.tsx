"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  Heart,
  Home,
  LayoutGrid,
  Scale,
  Tag,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { categories } from "@/data/taxonomy";
import { mainMenu } from "@/data/site";

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useStore();
  const [openCat, setOpenCat] = useState(true);

  if (!menuOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="منو"
    >
      <div
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]"
        onClick={() => setMenuOpen(false)}
      />
      <div className="slide-in-right absolute top-0 bottom-auto start-0 flex max-h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-white shadow-pop">
        <div className="flex h-14 items-center justify-between border-b border-line px-4">
          <span className="text-sm font-black">منوی تک‌نوا</span>
          <button
            onClick={() => setMenuOpen(false)}
            className="grid size-9 place-items-center rounded-lg bg-page text-ink-soft transition hover:bg-danger hover:text-white"
            aria-label="بستن منو"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3">
          <ul className="space-y-1">
            <li>
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-ink transition hover:bg-primary-50 hover:text-primary-600"
              >
                <Home size={17} className="text-primary-600" />
                خانه
              </Link>
            </li>
            <li>
              <button
                onClick={() => setOpenCat((v) => !v)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-bold text-ink transition hover:bg-primary-50"
                aria-expanded={openCat}
              >
                <span className="flex items-center gap-3">
                  <LayoutGrid size={17} className="text-primary-600" />
                  دسته‌بندی محصولات
                </span>
                <ChevronDown
                  size={16}
                  className={`text-muted transition-transform ${openCat ? "rotate-180" : ""}`}
                />
              </button>
              {openCat && (
                <ul className="mt-1 space-y-0.5 border-s-2 border-line ps-3 me-2">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/category/${c.slug}`}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-semibold text-ink-soft transition hover:bg-primary-50 hover:text-primary-600"
                      >
                        {c.title}
                        <span className="text-xs text-muted">›</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            {mainMenu
              .filter((m) => m.href !== "/" && !m.href.startsWith("/category"))
              .map((m) => (
                <li key={m.label}>
                  <Link
                    href={m.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold transition hover:bg-primary-50 ${
                      m.highlight
                        ? "text-accent-dark"
                        : "text-ink hover:text-primary-600"
                    }`}
                  >
                    <Tag
                      size={17}
                      className={
                        m.highlight ? "text-accent" : "text-primary-600"
                      }
                    />
                    {m.label}
                  </Link>
                </li>
              ))}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4">
            <Link
              href="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-page py-2.5 text-xs font-bold text-ink-soft transition hover:bg-pink-50 hover:text-pink-600"
            >
              <Heart size={15} />
              علاقه‌مندی‌ها
            </Link>
            <Link
              href="/compare"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-page py-2.5 text-xs font-bold text-ink-soft transition hover:bg-amber-50 hover:text-amber-600"
            >
              <Scale size={15} />
              مقایسه
            </Link>
          </div>

          <div className="mt-4 rounded-xl bg-primary-50 p-3 text-[12px] leading-6 text-primary-800">
            <span className="flex items-center gap-2 font-black">
              <Truck size={15} />
              ارسال سریع به سراسر کشور
            </span>
            سفارش‌های بالای ۵ میلیون تومان رایگان ارسال می‌شوند.
          </div>
        </nav>
      </div>
    </div>
  );
}
