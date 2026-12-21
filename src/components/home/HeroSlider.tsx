"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { heroSlides } from "@/data/site";

export function HeroSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [nav, setNav] = useState({ ready: false, start: true, end: false });

  return (
    <section aria-label="بنرهای اصلی" className="relative">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade, Keyboard]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        dir="rtl"
        loop
        speed={750}
        autoplay={{
          delay: 5200,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        onSwiper={(s: SwiperType) => {
          swiperRef.current = s;
          setNav({ ready: true, start: s.isBeginning, end: s.isEnd });
        }}
        onSlideChange={(s: SwiperType) =>
          setNav({ ready: true, start: s.isBeginning, end: s.isEnd })
        }
        className="hero-swiper h-[230px] overflow-hidden rounded-2xl sm:h-[300px] md:h-[380px] lg:h-[440px]"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.title}
                width={1600}
                height={600}
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-l from-slate-950/70 via-slate-950/25 to-transparent"
                aria-hidden
              />
              <div className="absolute inset-0 flex items-center">
                <div className="container-shop">
                  <div className="max-w-lg">
                    <span className="inline-block rounded-full bg-accent px-3 py-1 text-[11px] font-black text-white shadow md:text-xs">
                      {slide.eyebrow}
                    </span>
                    <h1 className="mt-3 text-lg font-black leading-tight text-white drop-shadow-sm sm:text-2xl md:text-3xl lg:text-[2.4rem]">
                      {slide.title}
                    </h1>
                    <p className="mt-2 line-clamp-2 max-w-md text-[12px] leading-6 text-white/85 sm:text-sm md:text-[15px]">
                      {slide.subtitle}
                    </p>
                    <Link
                      href={slide.href}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs font-black text-primary-700 shadow-lg transition hover:bg-primary-50 md:text-sm"
                    >
                      {slide.cta}
                      <ChevronLeft size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* custom arrows */}
      <button
        onClick={() => swiperRef.current?.slidePrev()}
        disabled={!nav.ready || nav.start}
        className="absolute start-3 top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40 disabled:cursor-not-allowed disabled:opacity-30 md:grid"
        aria-label="اسلاید قبلی"
      >
        <ChevronRight size={20} />
      </button>
      <button
        onClick={() => swiperRef.current?.slideNext()}
        disabled={!nav.ready || nav.end}
        className="absolute end-3 top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40 disabled:cursor-not-allowed disabled:opacity-30 md:grid"
        aria-label="اسلاید بعدی"
      >
        <ChevronLeft size={20} />
      </button>
    </section>
  );
}
