"use client";

import dynamic from "next/dynamic";

/**
 * کاروسل‌های مبتنی بر Swiper فقط در سمت کلاینت رندر می‌شوند.
 * ماژول Autoplay سوئیپر در حین SSR از `new Date()` استفاده می‌کند که
 * با prerender استاتیک Next.js ناسازگار است؛ بنابراین ssr: false.
 */

function HeroSkeleton() {
  return (
    <div
      className="h-[230px] animate-pulse rounded-2xl bg-slate-200 sm:h-[300px] md:h-[380px] lg:h-[440px]"
      aria-hidden
    />
  );
}

function CarouselSkeleton() {
  return (
    <div
      className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-5"
      aria-hidden
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-72 animate-pulse rounded-2xl bg-slate-200" />
      ))}
    </div>
  );
}

export const HeroSlider = dynamic(
  () => import("../home/HeroSlider").then((m) => m.HeroSlider),
  { ssr: false, loading: HeroSkeleton },
);

export const ProductCarousel = dynamic(
  () => import("../products/ProductCarousel").then((m) => m.ProductCarousel),
  { ssr: false, loading: CarouselSkeleton },
);
