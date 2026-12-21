"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, Phone, Send, ShoppingCart } from "lucide-react";
import { Logo } from "./Logo";
import { categories } from "@/data/taxonomy";
import { mainMenu, paymentPartners, site } from "@/data/site";
import { toFa } from "@/lib/format";
import { useStore } from "@/lib/store";

const serviceLinks = [
  { label: "راهنمای خرید", href: "/guide" },
  { label: "شرایط خرید اقساطی", href: "/installments" },
  { label: "شرایط و قوانین خرید", href: "/terms" },
  { label: "حریم خصوصی", href: "/privacy" },
  { label: "سیاست کوکی‌ها", href: "/cookies" },
];

const contactLinks = [
  { label: "درباره ما", href: "/about" },
  { label: "تماس با ما", href: "/contact" },
  { label: "مجله تک‌نوا", href: "/blog" },
  { label: "پیگیری سفارش (نمایشی)", href: "/cart" },
  { label: "برندها", href: "/brands" },
  { label: "مقایسه محصولات", href: "/compare" },
  { label: "علاقه‌مندی‌ها", href: "/wishlist" },
];

const YEAR = 2026;

export function Footer() {
  const { pushToast } = useStore();
  const [email, setEmail] = useState("");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      pushToast("error", "ایمیل معتبر نیست");
      return;
    }
    pushToast(
      "success",
      "عضویت در خبرنامه ثبت شد",
      "این عضویت نمایشی است و ایمیلی ارسال نمی‌شود.",
    );
    setEmail("");
  };

  return (
    <footer className="mt-10 bg-[#0f1b3d] text-slate-300">
      {/* newsletter strip */}
      <div className="border-b border-white/10 bg-primary-900/60">
        <div className="container-shop flex flex-col items-center gap-3.5 py-5 md:flex-row md:justify-between md:gap-4 md:py-6">
          <div className="text-center md:text-start">
            <p className="text-sm font-black text-white">خبرنامه تک‌نوا</p>
            <p className="mt-1 text-xs text-slate-400">
              از تخفیف‌های هفتگی و محصولات جدید باخبر شوید.
            </p>
          </div>
          <form onSubmit={subscribe} className="flex w-full max-w-md gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ایمیل خود را وارد کنید"
              className="h-11 flex-1 rounded-xl border border-white/15 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-primary-400"
              aria-label="ایمیل خبرنامه"
            />
            <button
              type="submit"
              className="flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-black text-white transition hover:bg-accent-dark"
            >
              <Send size={15} />
              عضویت
            </button>
          </form>
        </div>
      </div>

      <div className="container-shop grid grid-cols-2 gap-x-6 gap-y-7 py-7 md:grid-cols-5 md:gap-8 md:py-10">
        <div className="col-span-2">
          <div className="inline-flex rounded-lg bg-white/95 p-2">
            <Logo size="sm" />
          </div>
          <p className="mt-4 max-w-md text-xs leading-7 text-slate-400">
            تک‌نُوا فروشگاه تخصصی موبایل و تکنولوژی است؛ ارائه‌دهنده گوشی،
            لپ‌تاپ، کنسول بازی و تجهیزات دیجیتال با ضمانت اصالت کالا، ارسال سریع
            و امکان خرید اقساطی. این وب‌سایت یک نمونه‌کار نمایشی است و ارتباطی
            با هیچ فروشگاه واقعی ندارد.
          </p>
          <div className="mt-4 flex gap-2">
            {[
              { short: "IG", label: "اینستاگرام" },
              { short: "X", label: "ایکس" },
              { short: "in", label: "لینکدین" },
              { short: "YT", label: "یوتیوب" },
            ].map(({ short, label }) => (
              <button
                key={label}
                onClick={() =>
                  pushToast(
                    "info",
                    "شبکه اجتماعی نمایشی",
                    "لینک واقعی در نسخه نهایی قرار می‌گیرد.",
                  )
                }
                className="grid size-9 place-items-center rounded-lg bg-white/10 text-[11px] font-black text-slate-300 transition hover:bg-primary-600 hover:text-white"
                aria-label={label}
              >
                {short}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-black text-white">دسترسی سریع</p>
          <ul className="space-y-2 text-xs md:space-y-2.5">
            {mainMenu.map((m) => (
              <li key={m.label}>
                <Link
                  href={m.href}
                  className="transition hover:text-white hover:pe-1"
                >
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-black text-white">دسته‌بندی‌ها</p>
          <ul className="space-y-2 text-xs md:space-y-2.5">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/category/${c.slug}`}
                  className="transition hover:text-white"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-black text-white">خدمات مشتری</p>
          <ul className="space-y-2 text-xs md:space-y-2.5">
            {serviceLinks.map((s) => (
              <li key={s.label}>
                <Link href={s.href} className="transition hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
            {contactLinks.map((s) => (
              <li key={s.label}>
                <Link href={s.href} className="transition hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* contact bar */}
      <div className="border-t border-white/10">
        <div className="container-shop flex flex-col gap-3 py-3.5 text-[11px] md:flex-row md:items-center md:justify-between md:py-4">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-slate-400">
            <li className="flex items-center gap-1.5">
              <Phone size={13} className="text-primary-400" />
              {site.phone}
            </li>
            <li className="flex items-center gap-1.5">
              <Mail size={13} className="text-primary-400" />
              {site.email}
            </li>
            <li className="flex items-center gap-1.5">
              <MapPin size={13} className="text-primary-400" />
              {site.address}
            </li>
          </ul>
          <ul className="flex flex-wrap items-center gap-2">
            {paymentPartners.map((p) => (
              <li
                key={p}
                className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-bold text-slate-300"
              >
                {p}
              </li>
            ))}
            <li className="flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-bold text-slate-300">
              <ShoppingCart size={11} />
              خرید اقساطی
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-3">
        <div className="container-shop flex flex-col items-center gap-1 text-center text-[11px] text-slate-500 md:flex-row md:justify-between">
          <p>
            © {toFa(YEAR)} تک‌نُوا — نمونه‌کار نمایشی TechNova. تمامی حقوق محفوظ
            است.
          </p>
          <p className="order-3 md:order-2">
            طراحی و توسعه:{" "}
            <a
              href="https://cdanesh.ir"
              target="_blank"
              rel="noopener noreferrer"
              className="font-black text-primary-400 transition hover:text-white"
            >
              کافه دانش
            </a>
          </p>
          <p className="order-2 md:order-3">
            قیمت‌ها و موجودی‌ها صرفاً جنبه نمایشی دارند.
          </p>
        </div>
      </div>
    </footer>
  );
}
