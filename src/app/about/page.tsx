import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/pages/PageHeader";
import {
  BadgeCheck,
  Compass,
  HeartHandshake,
  Lightbulb,
  PackageCheck,
  Rocket,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "درباره ما",
  description:
    "آشنایی با تک‌نوا؛ داستان برند، ارزش‌ها، خدمات و مزیت‌های رقابتی فروشگاه تخصصی موبایل و تکنولوژی تک‌نُوا.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: ShieldCheck, title: "شفافیت", desc: "قیمت، شرایط اقساط و گارانتی بدون ریزنویس؛ آنچه می‌بینید همان چیزی است که می‌خرید." },
  { icon: BadgeCheck, title: "اصالت کالا", desc: "فقط کالای اورجینال با گارانتی معتبر؛ هر محصول پیش از انتشار از نظر سلامت و مدارک بررسی می‌شود." },
  { icon: HeartHandshake, title: "پشتیبانی واقعی", desc: "پاسخ‌گویی انسانی در ساعات اعلام‌شده، نه ربات؛ تا قبل و بعد از خرید کنار شما هستیم." },
  { icon: Lightbulb, title: "سادگی تجربه", desc: "خرید در چند کلیک، جست‌وجوی سریع و چیدمان خوانا؛ فناوری باید کار را ساده کند نه پیچیده." },
];

const services = [
  { icon: Truck, title: "ارسال سریع", desc: "ارسال رایگان بالای ۵ میلیون تومان و تحویل سریع در تهران و شهرستان‌ها." },
  { icon: PackageCheck, title: "خرید اقساطی", desc: "بازپرداخت تا ۱۲ ماه با جدول شفاف و بدون شرط پنهان." },
  { icon: Sparkles, title: "گارانتی معتبر", desc: "پشتیبانی رسمی برندها و تعویض سریع در صورت ایراد فنی." },
  { icon: Rocket, title: "به‌روز بودن", desc: "جدیدترین محصولات اپل، سامسونگ، ایسوس و سایر برندها همزمان با عرضه جهانی." },
];

export default function AboutPage() {
  return (
    <div className="space-y-5 py-6">
      <PageHeader
        title="درباره تک‌نُوا"
        subtitle="فروشگاه تخصصی موبایل و تکنولوژی که خرید دیجیتال را از سردرگمی درمی‌آورد؛ تجربه‌ای شفاف، سریع و قابل اعتماد برای همه."
        crumbs={[{ label: "درباره ما" }]}
      />

      {/* داستان برند */}
      <section className="overflow-hidden rounded-2xl bg-gradient-to-l from-[#111c3f] to-primary-700 p-6 text-white md:p-8">
        <div className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-xl bg-white/15">
            <Compass size={20} />
          </span>
          <h2 className="text-base font-black md:text-lg">داستان تک‌نوا</h2>
        </div>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <p className="text-[13px] leading-8 text-white/85">
            «تک‌نُوا» از یک دیدگاه ساده شروع شد: خرید گجت‌های دیجیتال نباید به
            معنای جست‌وجو در ده‌ها سایت، مقایسه قیمت‌های مبهم و نگرانی از اصالت
            کالا باشد. ما فروشگاهی ساختیم که همه چیز — از مشخصات فنی تا شرایط
            اقساط — در یک نگاه شفاف باشد.
          </p>
          <p className="text-[13px] leading-8 text-white/85">
            نام «تک‌نوا» یعنی صدای واحد تکنولوژی: محتوای کاربردی، پیشنهادهای
            منصفانه و پشتیبانی که واقعاً پاسخ می‌دهد. امروز مجموعه‌ای از گوشی،
            لپ‌تاپ، کنسول، ساعت هوشمند و لوازم جانبی را با گارانتی معتبر و ارسال
            سریع عرضه می‌کنیم — در حالی که این نسخه از سایت، یک نمونه‌کار نمایشی
            است.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {["شفافیت قیمت", "ضمانت اصالت", "ارسال سریع", "اقساط منصفانه", "محتوای کاربردی"].map((t) => (
            <span key={t} className="rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold">
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* ارزش‌ها */}
      <section>
        <h2 className="section-title mb-4">ارزش‌های ما</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-line bg-white p-5 transition hover:shadow-card">
              <span className="grid size-11 place-items-center rounded-xl bg-primary-50 text-primary-600">
                <Icon size={21} />
              </span>
              <h3 className="mt-3.5 text-[14px] font-black text-ink">{title}</h3>
              <p className="mt-1.5 text-[12px] leading-7 text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* خدمات */}
      <section>
        <h2 className="section-title mb-4">خدمات تک‌نوا</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl bg-page p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-white text-accent shadow-sm">
                <Icon size={19} />
              </span>
              <h3 className="mt-3 text-[13px] font-black text-ink">{title}</h3>
              <p className="mt-1.5 text-[12px] leading-7 text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* مزیت رقابتی */}
      <section className="rounded-2xl border border-line bg-white p-5 md:p-6">
        <h2 className="text-[15px] font-black text-ink md:text-base">
          چرا تک‌نوا را انتخاب کنیم؟
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            "بررسی تخصصی هر محصول پیش از انتشار در فروشگاه",
            "جدول مشخصات کامل و مقایسه تا ۴ محصول کنار هم",
            "پیشنهادهای روزانه با شمارنده شفاف تا پایان امروز",
            "مجله تک‌نوا با راهنماهای خرید بدون جانبداری",
            "پشتیبانی چندکاناله؛ تلفن، ایمیل و فرم تماس",
            "بازگشت کالا تا ۷ روز در صورت ایراد فنی",
          ].map((t) => (
            <li key={t} className="flex items-start gap-2.5 text-[13px] leading-7 text-ink-soft">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary-500" />
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-xl bg-primary-600 px-5 py-2.5 text-[13px] font-black text-white transition hover:bg-primary-700"
          >
            شروع خرید
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-line bg-white px-5 py-2.5 text-[13px] font-black text-ink-soft transition hover:border-primary-300 hover:text-primary-600"
          >
            تماس با ما
          </Link>
        </div>
      </section>
    </div>
  );
}
