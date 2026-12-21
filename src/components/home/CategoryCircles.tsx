import Link from "next/link";
import { categories } from "@/data/taxonomy";

/** دسته‌بندی‌های تصویری دایره‌ای (شبیه استوری) */
export function CategoryCircles() {
  return (
    <section aria-label="دسته‌بندی‌های محبوب">
      <div className="flex gap-1 overflow-x-auto pb-2 no-scrollbar sm:grid sm:grid-cols-5 sm:overflow-visible lg:grid-cols-10">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className="group flex w-20 shrink-0 flex-col items-center gap-2 sm:w-auto"
          >
            <span className="story-ring grid size-[76px] place-items-center rounded-full bg-white sm:size-[88px]">
              <span className="grid size-full place-items-center overflow-hidden rounded-full bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.title}
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="size-[66px] object-contain p-1.5 transition-transform duration-300 group-hover:scale-110 sm:size-[76px]"
                />
              </span>
            </span>
            <span className="text-center text-[11px] font-bold leading-4 text-ink transition group-hover:text-primary-600 sm:text-xs">
              {c.title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
