import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/pages/PageHeader";
import { articles } from "@/data/articles";
import { faDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "مجله تک‌نوا",
  description:
    "مجله تک‌نوا؛ راهنمای خرید گوشی، لپ‌تاپ، ساعت هوشمند و هدفون، مقایسه برندها و بررسی فناوری‌های جدید — محتوای کاربردی و بدون جانبداری.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = articles;

  return (
    <div className="space-y-5 py-6">
      <PageHeader
        title="مجله تک‌نوا"
        subtitle="راهنماها و مقایسه‌های کاربردی دنیای دیجیتال؛ نوشته‌شده برای اینکه پیش از خرید، درست تصمیم بگیرید."
        crumbs={[{ label: "مجله" }]}
      />

      {/* مقاله شاخص */}
      <Link
        href={`/blog/${featured.slug}`}
        className="group grid gap-5 overflow-hidden rounded-2xl border border-line bg-white p-4 transition hover:shadow-card-hover md:grid-cols-2 md:p-5"
      >
        <div className="relative aspect-video overflow-hidden rounded-xl bg-page md:aspect-auto md:min-h-[260px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={featured.image}
            alt={featured.imageAlt}
            width={1600}
            height={900}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 start-3 rounded-lg bg-primary-600 px-2.5 py-1 text-[11px] font-black text-white">
            ویژه
          </span>
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-2 text-[11px] font-bold text-muted">
            <span className="rounded-md bg-primary-50 px-2 py-0.5 text-primary-700">
              {featured.categoryLabel}
            </span>
            <span>{faDate(new Date(featured.date))}</span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {toFaNum(featured.readingMinutes)} دقیقه
            </span>
          </div>
          <h2 className="mt-3 text-base font-black leading-8 text-ink transition group-hover:text-primary-600 md:text-lg">
            {featured.title}
          </h2>
          <p className="mt-2.5 text-[13px] leading-7 text-muted">{featured.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-black text-primary-600">
            ادامه مطلب
            <ArrowLeft size={14} className="transition group-hover:-translate-x-1" />
          </span>
        </div>
      </Link>

      {/* سایر مقالات */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((a) => (
          <Link
            key={a.slug}
            href={`/blog/${a.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-card-hover"
          >
            <div className="relative aspect-video overflow-hidden bg-page">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a.image}
                alt={a.imageAlt}
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center gap-2 text-[11px] font-bold text-muted">
                <span className="rounded-md bg-primary-50 px-2 py-0.5 text-primary-700">
                  {a.categoryLabel}
                </span>
                <span>{faDate(new Date(a.date))}</span>
              </div>
              <h2 className="mt-2.5 line-clamp-2 text-[14px] font-black leading-7 text-ink transition group-hover:text-primary-600">
                {a.title}
              </h2>
              <p className="mt-2 line-clamp-3 flex-1 text-[12px] leading-6 text-muted">
                {a.excerpt}
              </p>
              <span className="mt-3 flex items-center gap-1 text-[11px] font-bold text-primary-600">
                <Clock size={12} />
                {toFaNum(a.readingMinutes)} دقیقه مطالعه
              </span>
            </div>
          </Link>
        ))}
      </div>

      <p className="rounded-2xl bg-page p-4 text-center text-[12px] leading-7 text-muted">
        برای انتخاب محصول مناسب، بخش‌های{" "}
        <Link href="/guide" className="font-bold text-primary-600 hover:underline">
          راهنمای خرید
        </Link>{" "}
        و{" "}
        <Link href="/products" className="font-bold text-primary-600 hover:underline">
          فروشگاه
        </Link>{" "}
        را هم ببینید.
      </p>
    </div>
  );
}

function toFaNum(n: number): string {
  return n.toLocaleString("fa-IR");
}
