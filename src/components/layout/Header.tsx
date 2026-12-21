"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  Scale,
} from "lucide-react";
import { Logo } from "./Logo";
import { useStore } from "@/lib/store";
import { products } from "@/data/products";
import { mainMenu, site, topbarNotes } from "@/data/site";
import { formatNumber, toFa } from "@/lib/format";

type MenuChild = { label: string; href: string; children?: MenuChild[] };

const dropdowns: Record<string, MenuChild[]> = {
  "گوشی موبایل": [
    { label: "همه گوشی‌ها", href: "/category/mobiles" },
    { label: "اپل", href: "/brand/apple" },
    { label: "سامسونگ", href: "/brand/samsung" },
    { label: "شیائومی", href: "/brand/xiaomi" },
    { label: "گوگل", href: "/brand/google" },
  ],
  لپ‌تاپ: [
    { label: "همه لپ‌تاپ‌ها", href: "/category/laptops" },
    { label: "لپ‌تاپ گیمینگ", href: "/category/gaming" },
    { label: "اپل", href: "/brand/apple" },
    { label: "ایسوس", href: "/brand/asus" },
    { label: "لنوو", href: "/brand/lenovo" },
    { label: "اچ‌پی", href: "/brand/hp" },
  ],
  "کنسول بازی": [
    { label: "همه کنسول‌ها", href: "/category/consoles" },
    { label: "پلی‌استیشن", href: "/brand/sony" },
    { label: "ایکس‌باکس", href: "/brand/microsoft" },
    { label: "نینتندو", href: "/brand/nintendo" },
  ],
  "ساعت هوشمند": [
    { label: "همه ساعت‌ها", href: "/category/watches" },
    { label: "اپل واچ", href: "/brand/apple" },
    { label: "گلکسی واچ", href: "/brand/samsung" },
  ],
  "لوازم جانبی": [
    { label: "همه لوازم جانبی", href: "/category/accessories" },
    { label: "هدفون و هندزفری", href: "/category/earbuds" },
    { label: "اسپیکر", href: "/category/speakers" },
    { label: "دوربین عکاسی", href: "/category/cameras" },
    { label: "تبلت", href: "/category/tablets" },
  ],
};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, compare, setMenuOpen, setCartOpen } = useStore();

  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const [topHidden, setTopHidden] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.brand.includes(term) ||
          p.category.includes(term),
      )
      .slice(0, 6);
  }, [q]);

  useEffect(() => {
    // فقط دسکتاپ (lg به بالا): نوار اطلاع‌رسانی هنگام اسکرول پایین جمع می‌شود
    const onScroll = () => {
      if (window.innerWidth < 1024) {
        setTopHidden(false);
        return;
      }
      const y = window.scrollY;
      setTopHidden((prev) => (prev ? y > 60 : y > 140));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node))
        setFocused(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const term = q.trim();
    if (!term) return;
    setFocused(false);
    setQ("");
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(230,234,243,1)]">
      {/* topbar — فقط از md به بالا؛ در اسکرول دسکتاپ جمع می‌شود */}
      <div
        className={`hidden overflow-hidden bg-primary-800 text-white transition-all duration-300 ease-out md:block ${
          topHidden ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="container-shop flex h-8 items-center justify-between overflow-x-auto text-[11px] font-medium md:text-xs">
          <ul className="flex items-center gap-5 whitespace-nowrap">
            {topbarNotes.map((n) => (
              <li key={n} className="flex items-center gap-1.5 opacity-90">
                <span className="inline-block size-1.5 rounded-full bg-accent" />
                {n}
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-4 whitespace-nowrap opacity-90 lg:flex">
            <a href={`tel:02191001234`} className="hover:text-primary-200">
              {site.phone}
            </a>
            <span className="size-3 rounded-full bg-success" aria-hidden />
            <span>پاسخ‌گویی آنلاین</span>
          </div>
        </div>
      </div>

      {/* main row */}
      <div className="container-shop flex h-14 items-center gap-2.5 md:h-[76px] md:gap-6">
        {/* mobile menu trigger */}
        <button
          onClick={() => setMenuOpen(true)}
          className="grid size-10 shrink-0 place-items-center rounded-lg text-ink transition hover:bg-primary-50 hover:text-primary-600 lg:hidden"
          aria-label="باز کردن منو"
        >
          <Menu size={22} />
        </button>

        <Logo />

        {/* search */}
        <div ref={boxRef} className="relative hidden flex-1 md:block">
          <form onSubmit={submit} role="search" className="relative">
            <input
              ref={inputRef}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setFocused(true)}
              placeholder="جست‌وجو در میان هزاران محصول..."
              className="search-input h-11 w-full rounded-xl border border-line bg-page ps-4 pe-28 text-sm outline-none transition placeholder:text-muted focus:border-primary-300 focus:bg-white"
              aria-label="جست‌وجوی محصولات"
            />
            <button
              type="submit"
              className="absolute inset-y-0 end-1.5 my-auto flex h-8 items-center gap-1.5 rounded-lg bg-primary-600 px-4 text-xs font-bold text-white transition hover:bg-primary-700"
            >
              <Search size={15} />
              جست‌وجو
            </button>
          </form>

          {focused && q.trim().length >= 2 && (
            <div className="absolute inset-x-0 top-[52px] overflow-hidden rounded-xl border border-line bg-white shadow-pop">
              {suggestions.length === 0 ? (
                <p className="px-4 py-5 text-center text-sm text-muted">
                  نتیجه‌ای برای «{q}» پیدا نشد
                </p>
              ) : (
                <ul>
                  {suggestions.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/product/${p.slug}`}
                        onClick={() => {
                          setFocused(false);
                          setQ("");
                        }}
                        className="flex items-center gap-3 px-3 py-2.5 transition hover:bg-primary-50"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="size-10 rounded-lg border border-line object-contain p-1"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="line-clamp-1-fix block text-xs font-bold leading-5">
                            {p.name}
                          </span>
                          <span className="text-[11px] font-semibold text-primary-600">
                            {formatNumber(p.price)} تومان
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <button
                      onClick={() => submit()}
                      className="w-full border-t border-line bg-page px-4 py-2.5 text-xs font-bold text-primary-600 transition hover:bg-primary-50"
                    >
                      مشاهده همه نتایج برای «{q}»
                    </button>
                  </li>
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-1 items-center justify-end gap-1 md:flex-none md:gap-2">
          {/* account (demo) */}
          <button
            onClick={() => router.push("/search")}
            className="hidden h-11 items-center gap-2 rounded-lg px-3 text-xs font-bold text-ink-soft transition hover:bg-primary-50 hover:text-primary-600 sm:flex"
            title="حساب کاربری (نمایشی)"
          >
            <User size={19} strokeWidth={1.8} />
            <span className="hidden leading-4 lg:block">
              <span className="block text-[10px] font-medium text-muted">
                حساب کاربری
              </span>
              ورود | ثبت‌نام
            </span>
          </button>

          <Link
            href="/wishlist"
            className="relative grid size-10 place-items-center rounded-lg text-ink-soft transition hover:bg-primary-50 hover:text-primary-600"
            aria-label={`علاقه‌مندی‌ها (${toFa(wishlist.length)})`}
          >
            <Heart size={20} strokeWidth={1.8} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -end-0.5 grid min-w-4 place-items-center rounded-full bg-pink-500 px-1 text-[10px] font-bold leading-4 text-white">
                {toFa(wishlist.length)}
              </span>
            )}
          </Link>

          <Link
            href="/compare"
            className="relative hidden size-10 place-items-center rounded-lg text-ink-soft transition hover:bg-primary-50 hover:text-primary-600 sm:grid"
            aria-label={`مقایسه (${toFa(compare.length)})`}
          >
            <Scale size={19} strokeWidth={1.8} />
            {compare.length > 0 && (
              <span className="absolute -top-0.5 -end-0.5 grid min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold leading-4 text-white">
                {toFa(compare.length)}
              </span>
            )}
          </Link>

          <button
            onClick={() => setCartOpen(true)}
            className="relative flex h-10 items-center gap-2 rounded-lg bg-primary-50 px-2.5 text-primary-700 transition hover:bg-primary-100 md:px-3"
            aria-label={`سبد خرید (${toFa(cartCount)})`}
          >
            <span className="relative">
              <ShoppingCart size={21} strokeWidth={1.9} />
              <span className="absolute -top-2 -end-2 grid min-w-4 place-items-center rounded-full bg-danger px-1 text-[10px] font-bold leading-4 text-white">
                {toFa(cartCount)}
              </span>
            </span>
            <span className="hidden text-xs font-black lg:block">سبد خرید</span>
          </button>
        </div>
      </div>

      {/* mobile search row */}
      <div className="container-shop pb-2.5 md:hidden">
        <form onSubmit={submit} className="relative">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جست‌وجوی محصول..."
            className="search-input h-10 w-full rounded-xl border border-line bg-page ps-3 pe-16 text-sm outline-none focus:border-primary-300 focus:bg-white"
            aria-label="جست‌وجوی محصولات"
          />
          <button
            type="submit"
            className="absolute inset-y-0 end-1 my-auto flex h-7 items-center rounded-lg bg-primary-600 px-3 text-[11px] font-bold text-white"
          >
            <Search size={14} />
          </button>
        </form>
      </div>

      {/* desktop nav */}
      <nav
        className="hidden border-t border-line lg:block"
        aria-label="منوی اصلی"
      >
        <div className="container-shop flex h-11 items-center gap-1">
          <span className="ms-1 me-3 flex items-center gap-1.5 rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-black text-white">
            <Menu size={14} />
            دسته‌بندی محصولات
            <ChevronDown size={13} className="rotate-180" />
          </span>
          <ul className="flex items-center">
            {mainMenu.map((item) => {
              const children = dropdowns[item.label];
              const active = pathname === item.href;
              return (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className={`flex h-11 items-center gap-1 px-3 text-[13px] font-bold transition ${
                      active || item.highlight
                        ? item.highlight
                          ? "text-accent-dark"
                          : "text-primary-600"
                        : "text-ink-soft hover:text-primary-600"
                    }`}
                  >
                    {item.label}
                    {children && (
                      <ChevronDown
                        size={13}
                        className="opacity-60 transition group-hover:rotate-180"
                      />
                    )}
                  </Link>
                  {children && (
                    <div className="invisible absolute inset-x-0 top-full z-40 translate-y-1 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="mx-2 min-w-52 rounded-b-xl border border-t-0 border-line bg-white p-2 shadow-pop">
                        {children.map((c) => (
                          <Link
                            key={c.label + c.href}
                            href={c.href}
                            className="flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-semibold text-ink-soft transition hover:bg-primary-50 hover:text-primary-600"
                          >
                            {c.label}
                            {c.children && c.children.length > 0 && (
                              <span className="text-muted">›</span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="ms-auto flex items-center gap-4 text-[12px] font-bold text-muted">
            <Link
              href="/products"
              className="transition hover:text-primary-600"
            >
              همه محصولات
            </Link>
            <Link href="/brands" className="transition hover:text-primary-600">
              برندها
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
