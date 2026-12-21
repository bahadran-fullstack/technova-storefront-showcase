"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Keyboard, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import type { Product } from "@/data/taxonomy";
import { ProductCard } from "./ProductCard";

type Props = {
  products: Product[];
  id: string;
  autoplay?: boolean;
};

const breakpoints = {
  0: { slidesPerView: 1.3, spaceBetween: 10 },
  480: { slidesPerView: 2.2, spaceBetween: 12 },
  640: { slidesPerView: 2.6, spaceBetween: 12 },
  768: { slidesPerView: 3.2, spaceBetween: 14 },
  1024: { slidesPerView: 4.2, spaceBetween: 14 },
  1280: { slidesPerView: 5.1, spaceBetween: 16 },
};

export function ProductCarousel({ products, id, autoplay = true }: Props) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [nav, setNav] = useState({ ready: false, start: true, end: false });

  if (products.length === 0) return null;

  const canLoop = products.length > 8;

  return (
    <div className="group/carousel relative">
      <Swiper
        modules={[Autoplay, Pagination, Keyboard, A11y]}
        breakpoints={breakpoints}
        dir="rtl"
        loop={canLoop}
        autoplay={
          autoplay
            ? {
                delay: 4200,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        keyboard={{ enabled: true }}
        a11y={{ enabled: true }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
          dynamicMainBullets: 5,
        }}
        onSwiper={(s: SwiperType) => {
          swiperRef.current = s;
          setNav({ ready: true, start: s.isBeginning, end: s.isEnd });
        }}
        onSlideChange={(s: SwiperType) =>
          setNav({ ready: true, start: s.isBeginning, end: s.isEnd })
        }
        className="!overflow-visible pb-8"
        id={id}
      >
        {products.map((p) => (
          <SwiperSlide key={p.slug} className="!h-auto">
            <ProductCard product={p} />
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        onClick={() => swiperRef.current?.slidePrev()}
        disabled={!nav.ready || nav.start}
        className="carousel-nav-btn absolute -top-12 start-0 z-20 hidden size-9 place-items-center rounded-full border border-line bg-white text-ink-soft shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40 md:grid"
        aria-label="اسلاید قبلی"
      >
        <ChevronRight size={17} />
      </button>
      <button
        onClick={() => swiperRef.current?.slideNext()}
        disabled={!nav.ready || nav.end}
        className="carousel-nav-btn absolute -top-12 end-0 z-20 hidden size-9 place-items-center rounded-full border border-line bg-white text-ink-soft shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40 md:grid"
        aria-label="اسلاید بعدی"
      >
        <ChevronLeft size={17} />
      </button>
    </div>
  );
}
