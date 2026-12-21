import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ContentSection } from "@/components/pages/PageHeader";
import { ContactForm } from "@/components/pages/ContactForm";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "راه‌های ارتباطی تک‌نوا؛ تلفن، ایمیل، آدرس و فرم تماس برای پیگیری سفارش، شرایط اقساط و سوالات فنی.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: Phone, label: "تلفن پشتیبانی", value: site.phone, href: `tel:${site.phone.replace(/[^0-9]/g, "")}` },
  { icon: Mail, label: "ایمیل", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "آدرس دفتر", value: site.address },
  { icon: Clock, label: "ساعات پاسخ‌گویی", value: site.hours },
];

export default function ContactPage() {
  return (
    <div className="space-y-5 py-6">
      <PageHeader
        title="تماس با ما"
        subtitle="برای پیگیری سفارش، پرسش درباره اقساط گارانتی یا پیشنهاد همکاری، یکی از راه‌های زیر را انتخاب کنید؛ کارشناسان ما در ساعات اعلام‌شده پاسخ می‌دهند."
        crumbs={[{ label: "تماس با ما" }]}
      />

      <div className="grid gap-5 lg:grid-cols-5">
        {/* کانال‌های ارتباطی */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
          {channels.map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold text-muted">{label}</span>
                  <span className="mt-0.5 block truncate text-[13px] font-black text-ink">
                    {value}
                  </span>
                </span>
              </>
            );
            return href ? (
              <a
                key={label}
                href={href}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition hover:border-primary-200 hover:shadow-card"
              >
                {inner}
              </a>
            ) : (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
                {inner}
              </div>
            );
          })}
        </div>

        {/* فرم */}
        <div className="rounded-2xl border border-line bg-white p-5 lg:col-span-3 md:p-6">
          <h2 className="text-[15px] font-black text-ink md:text-base">فرم تماس</h2>
          <p className="mt-1.5 text-[12px] text-muted">
            فیلدهای زیر را کامل کنید؛ پاسخ معمولاً حداکثر یک روز کاری ارسال می‌شود.
          </p>
          <div className="mt-4">
            <ContactForm />
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ContentSection title="سوالات پرتکرار">
          <p>
            <b>زمان ارسال سفارش چقدر است؟</b> تهران ۱ تا ۲ روز کاری، شهرستان ۲ تا
            ۵ روز کاری؛ جزئیات در{" "}
            <Link href="/terms" className="font-bold text-primary-600 hover:underline">
              شرایط خرید
            </Link>
            .
          </p>
          <p>
            <b>شرایط اقساط را از کجا ببینم؟</b> جدول کامل در{" "}
            <Link href="/installments" className="font-bold text-primary-600 hover:underline">
              صفحه خرید اقساطی
            </Link>{" "}
            آمده است.
          </p>
          <p>
            <b>راهنمای انتخاب محصول دارید؟</b> بله؛{" "}
            <Link href="/guide" className="font-bold text-primary-600 hover:underline">
              راهنمای خرید
            </Link>{" "}
            تک‌نوا برای گوشی، لپ‌تاپ، ساعت و هدفون نوشته شده است.
          </p>
        </ContentSection>
        <ContentSection title="درباره تک‌نوا">
          <p>
            تک‌نوا فروشگاه تخصصی موبایل و تکنولوژی با تمرکز بر شفافیت، اصالت
            کالا و تجربه خرید ساده است. برای آشنایی بیشتر به{" "}
            <Link href="/about" className="font-bold text-primary-600 hover:underline">
              صفحه درباره ما
            </Link>{" "}
            سر بزنید یا آخرین راهنماها را در{" "}
            <Link href="/blog" className="font-bold text-primary-600 hover:underline">
              مجله تک‌نوا
            </Link>{" "}
            بخوانید.
          </p>
        </ContentSection>
      </div>
    </div>
  );
}
