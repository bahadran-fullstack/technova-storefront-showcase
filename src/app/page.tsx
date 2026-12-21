import type { Metadata } from "next";
import Link from "next/link";
import {
  Gamepad2,
  Gift,
  Laptop,
  LayoutGrid,
  PackageCheck,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  Watch,
} from "lucide-react";
import { HeroSlider } from "@/components/ui/Carousels";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { CategoryCircles } from "@/components/home/CategoryCircles";
import { MidBanners } from "@/components/home/MidBanners";
import { BrandSection } from "@/components/home/BrandSection";
import { SidePromo } from "@/components/home/SidePromo";
import { OfferCountdown } from "@/components/home/OfferCountdown";
import { ProductCarousel } from "@/components/ui/Carousels";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { bestSellers, byCategory, discounted, products } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
};

const pick = (slugs: string[]) =>
  slugs.map((s) => products.find((p) => p.slug === s)!).filter(Boolean);

export default function HomePage() {
  const mobiles = byCategory("mobiles");
  const offers = discounted();
  const laptops = [...byCategory("laptops"), ...byCategory("tablets")];
  const gaming = [...byCategory("consoles"), ...byCategory("gaming")];
  const gadgets = pick([
    "apple-watch-series-10",
    "samsung-galaxy-watch-8",
    "apple-airpods-pro-2",
    "jbl-flip-6",
    "jbl-charge-5",
    "anker-powerbank-20k",
  ]);
  const top12 = bestSellers().slice(0, 12);

  return (
    <div className="space-y-8 py-4 md:space-y-10 md:py-6">
      <div className="space-y-4">
        <HeroSlider />
        <FeatureStrip />
      </div>

      <CategoryCircles />

      {/* گوشی‌های موبایل */}
      <section aria-label="گوشی‌های موبایل">
        <SectionHeader
          title="گوشی‌های موبایل"
          subtitle="خرید اقساطی گوشی‌های اپل، سامسونگ، شیائومی و گوگل"
          icon={Smartphone}
          href="/category/mobiles"
        />
        <ProductCarousel products={mobiles} id="carousel-mobiles" />
      </section>

      <MidBanners />

      {/* پیشنهادهای امروز */}
      <section aria-label="پیشنهادهای امروز" className="relative">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-danger/10 text-danger">
              <Gift size={19} strokeWidth={2.2} />
            </span>
            <div>
              <h2 className="section-title text-danger">
                پیشنهادهای شگفت‌انگیز امروز
              </h2>
              <p className="mt-0.5 text-[11px] text-muted">
                {offers.length} محصول با تخفیف ویژه — تا پایان امروز
              </p>
            </div>
          </div>
          <Link
            href="/offers"
            className="hidden rounded-lg border border-line bg-white px-3 py-1.5 text-[12px] font-bold text-ink-soft transition hover:border-danger hover:text-danger sm:block"
          >
            مشاهده همه
          </Link>
        </div>

        {/* کاور حراج: کارت شمارنده دقیقاً زیر کارت «حراج شگفت‌انگیز» */}
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="flex shrink-0 flex-col gap-4 lg:w-56">
            <SidePromo />
            <OfferCountdown />
          </div>
          <div className="min-w-0 flex-1">
            <ProductCarousel products={offers} id="carousel-offers" />
          </div>
        </div>
      </section>

      {/* لپ‌تاپ و تبلت */}
      <section aria-label="لپ‌تاپ و تبلت">
        <SectionHeader
          title="لپ‌تاپ و تبلت"
          subtitle="از مک‌بوک تا لپ‌تاپ‌های اقتصادی؛ برای هر بودجه‌ای"
          icon={Laptop}
          href="/category/laptops"
        />
        <ProductCarousel products={laptops} id="carousel-laptops" />
      </section>

      {/* کنسول و گیمینگ */}
      <section aria-label="کنسول و گیمینگ">
        <SectionHeader
          title="کنسول و دنیای گیمینگ"
          subtitle="پلی‌استیشن، ایکس‌باکس، نینتندو و لپ‌تاپ‌های گیمینگ"
          icon={Gamepad2}
          href="/category/consoles"
        />
        <ProductCarousel products={gaming} id="carousel-gaming" />
      </section>

      {/* ساعت، هدفون و لوازم جانبی */}
      <section aria-label="ساعت، هدفون و لوازم جانبی">
        <SectionHeader
          title="ساعت، هدفون و لوازم جانبی"
          subtitle="گجت‌های پوشیدنی و صوتی برای زندگی هوشمند"
          icon={Watch}
          href="/category/watches"
        />
        <ProductCarousel products={gadgets} id="carousel-gadgets" />
      </section>

      <BrandSection />

      {/* بنر تمام‌عرض طرح اقساطی */}
      <section
        aria-label="طرح خرید اقساطی"
        className="relative overflow-hidden rounded-2xl bg-[linear-gradient(100deg,#142c6e_0%,#1d4ed8_55%,#3563ff_100%)] px-6 py-8 text-white md:px-10 md:py-10"
      >
        <div
          className="absolute -start-16 -top-24 size-64 rounded-full bg-white/10"
          aria-hidden
        />
        <div
          className="absolute -bottom-24 end-10 size-56 rounded-full bg-accent/25"
          aria-hidden
        />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-black">
              <Sparkles size={13} className="text-amber-300" />
              طرح ویژه تک‌نوا
            </span>
            <h2 className="mt-3 text-xl font-black leading-9 md:text-2xl">
              همین حالا بخر، ماهانه پرداخت کن
            </h2>
            <p className="mt-1.5 max-w-xl text-[13px] leading-7 text-white/85">
              خرید اقساطی تا ۱۲ ماه بدون بهره روی محصولات منتخب، با تأیید آنی و
              بدون نیاز به مراجعه حضوری.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/offers"
              className="rounded-xl bg-white px-6 py-3 text-sm font-black text-primary-700 shadow-lg transition hover:bg-primary-50"
            >
              مشاهده محصولات اقساطی
            </Link>
            <Link
              href="/products"
              className="rounded-xl border border-white/40 px-6 py-3 text-sm font-black text-white transition hover:bg-white/10"
            >
              همه محصولات
            </Link>
          </div>
        </div>
      </section>

      {/* پرفروش‌ترین‌ها */}
      <section aria-label="پرفروش‌ترین محصولات">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-gold/15 text-gold">
              <TrendingUp size={19} strokeWidth={2.2} />
            </span>
            <div>
              <h2 className="section-title flex items-center gap-2">
                پرفروش‌ترین محصولات
                <span className="flex items-center gap-0.5 rounded-md bg-gold/15 px-1.5 py-0.5 text-[11px] font-black text-amber-600">
                  <Star size={11} fill="currentColor" />
                  محبوب کاربران
                </span>
              </h2>
              <p className="mt-0.5 text-[11px] text-muted">
                بر اساس بیشترین فروش نمایشی در ۳۰ روز گذشته
              </p>
            </div>
          </div>
          <Link
            href="/products"
            className="rounded-lg border border-line bg-white px-3 py-1.5 text-[12px] font-bold text-ink-soft transition hover:border-primary-300 hover:text-primary-600"
          >
            نمایش بیشتر
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {top12.map((p, i) => (
            <ProductCard key={p.slug} product={p} rank={i + 1} />
          ))}
        </div>
      </section>

      {/* نوار اعتماد */}
      <section
        aria-label="تعهدات تک‌نوا"
        className="grid gap-3 rounded-2xl border border-line bg-white p-4 sm:grid-cols-3"
      >
        {[
          {
            icon: PackageCheck,
            title: "۷ روز ضمانت بازگشت",
            desc: "در صورت وجود ایراد فنی، بازگشت بدون سؤال.",
          },
          {
            icon: LayoutGrid,
            title: "اصالت کالا",
            desc: "همه محصولات از واردکنندگان معتبر با گارانتی.",
          },
          {
            icon: Star,
            title: "پشتیبانی واقعی",
            desc: "کارشناسان ما در تمام روزهای هفته پاسخ‌گو هستند.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="flex items-start gap-3 rounded-xl bg-page p-3.5"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-primary-600 shadow-sm">
              <f.icon size={17} />
            </span>
            <span>
              <span className="block text-[13px] font-black">{f.title}</span>
              <span className="mt-1 block text-[11px] leading-5 text-muted">
                {f.desc}
              </span>
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}
