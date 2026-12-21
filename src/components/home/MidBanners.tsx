import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { midBanners, paymentPartners } from "@/data/site";

export function MidBanners() {
  return (
    <section
      aria-label="بنرهای تبلیغاتی"
      className="grid gap-3 md:grid-cols-2 lg:grid-cols-3"
    >
      {midBanners.map((b) => (
        <Link
          key={b.id}
          href={b.href}
          className="group relative block aspect-[16/8] overflow-hidden rounded-2xl border border-line md:aspect-[16/9]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={b.image}
            alt={b.title}
            width={900}
            height={420}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-l from-slate-950/55 via-slate-950/10 to-transparent"
            aria-hidden
          />
          <div className="absolute inset-0 flex flex-col items-start justify-center p-5 text-white">
            <p className="text-base font-black leading-7 md:text-lg">
              {b.title}
            </p>
            <p className="mt-1 text-[11px] text-white/85 md:text-xs">
              {b.subtitle}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 rounded-lg bg-white/95 px-3 py-1.5 text-[11px] font-black text-primary-700 transition group-hover:bg-white">
              {b.cta}
              <ChevronLeft size={13} />
            </span>
          </div>
        </Link>
      ))}

      {/* پرداخت اقساطی — کارت متنی */}
      <div className="hidden flex-col justify-between rounded-2xl border border-primary-100 bg-gradient-to-bl from-primary-600 to-primary-800 p-5 text-white lg:flex">
        <div>
          <span className="rounded-md bg-white/15 px-2 py-1 text-[10px] font-black">
            پرداخت هوشمند
          </span>
          <p className="mt-3 text-lg font-black leading-7">
            خرید اقساطی بدون واسطه
          </p>
          <p className="mt-1.5 text-[12px] leading-6 text-white/80">
            با درگاه‌های معتبر، تأیید آنی و بازپرداخت تا ۱۲ ماهه؛ بدون نیاز به
            ضامن.
          </p>
        </div>
        <ul className="mt-4 flex flex-wrap gap-2">
          {paymentPartners.map((p) => (
            <li
              key={p}
              className="rounded-lg bg-white/12 px-2.5 py-1.5 text-[11px] font-bold backdrop-blur"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
