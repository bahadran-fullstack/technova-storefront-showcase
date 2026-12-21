import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ContentSection } from "@/components/pages/PageHeader";

export const metadata: Metadata = {
  title: "شرایط و قوانین خرید",
  description:
    "شرایط و قوانین خرید از تک‌نوا؛ ثبت سفارش، پرداخت، ارسال، مرجوعی، گارانتی و مسئولیت‌های طرفین.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="space-y-5 py-6">
      <PageHeader
        title="شرایط و قوانین خرید"
        subtitle="ثبت سفارش در تک‌نوا به معنای پذیرش این شرایط است؛ همه موارد زیر شفاف و بدون بند پنهان نوشته شده‌اند."
        crumbs={[{ label: "شرایط و قوانین خرید" }]}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <ContentSection title="ثبت سفارش و پرداخت">
          <ol className="list-decimal space-y-2 ps-5">
            <li>سفارش زمانی قطعی می‌شود که شماره پیگیری برای شما صادر شود.</li>
            <li>
              قیمت‌های نمایش‌داده‌شده به تومان و صرفاً جنبه نمایشی در این نمونه‌کار
              دارند؛ در یک فروشگاه واقعی، قیمت لحظه ثبت سفارش ملاک است.
            </li>
            <li>
              امکان پرداخت نقدی، اقساطی (طبق{" "}
              <Link href="/installments" className="font-bold text-primary-600 hover:underline">
                شرایط اقساط
              </Link>
              ) و پرداخت در محل برای سفارش‌های منتخب وجود دارد.
            </li>
          </ol>
        </ContentSection>

        <ContentSection title="ارسال و تحویل">
          <ul className="list-disc space-y-2 ps-5">
            <li>ارسال سفارش‌های بالای ۵ میلیون تومان رایگان است؛ هزینه سایر سفارش‌ها هنگام تکمیل خرید نمایش داده می‌شود.</li>
            <li>تحویل داخل تهران معمولاً ۱ تا ۲ روز کاری و شهرستان ۲ تا ۵ روز کاری است.</li>
            <li>هنگام تحویل، بسته را در حضور مأمور ارسال باز کنید و سلامت کالا را بررسی کنید.</li>
          </ul>
        </ContentSection>

        <ContentSection title="گارانتی و مرجوعی">
          <ul className="list-disc space-y-2 ps-5">
            <li>
              تمام کالاها دارای گارانتی اصالت و سلامت فیزیکی هستند؛ مدت گارانتی
              روی صفحه هر محصول درج شده است.
            </li>
            <li>
              تا ۷ روز پس از تحویل، در صورت وجود ایراد فنی یا مغایرت با سفارش،
              امکان مرجوعی با هماهنگی پشتیبانی وجود دارد.
            </li>
            <li>
              با باز شدن پلمب بهداشتی (مانند ایرپاد)، مرجوعی به دلایل سلیقه‌ای
              پذیرفته نمی‌شود؛ مگر ایراد فنی اثبات شود.
            </li>
          </ul>
        </ContentSection>

        <ContentSection title="مسئولیت‌ها و حقوق">
          <ul className="list-disc space-y-2 ps-5">
            <li>کاربر متعهد است اطلاعات صحیح هنگام سفارش ارائه دهد.</li>
            <li>محتوای سایت (مقاله، راهنما، قیمت نمونه) صرفاً جنبه اطلاع‌رسانی دارد.</li>
            <li>
              هرگونه سوءاستفاده از سامانه پیگیری و تقلب در سفارش، موجب لغو سفارش
              می‌شود.
            </li>
            <li>
              حقوق مالکیت فکری طراحی و برند تک‌نوا محفوظ است؛ جزئیات در{" "}
              <Link href="/privacy" className="font-bold text-primary-600 hover:underline">
                حریم خصوصی
              </Link>{" "}
              آمده است.
            </li>
          </ul>
        </ContentSection>
      </div>

      <section className="rounded-2xl border border-line bg-white p-5 text-[13px] leading-8 text-ink-soft md:p-6">
        <p>
          این سند آخرین بار در دی‌ماه ۱۴۰۵ بازبینی شده است. اگر پرسشی درباره قوانین
          دارید، از طریق{" "}
          <Link href="/contact" className="font-bold text-primary-600 hover:underline">
            تماس با ما
          </Link>{" "}
          یا{" "}
          <Link href="/guide" className="font-bold text-primary-600 hover:underline">
            راهنمای خرید
          </Link>{" "}
          پیگیری کنید.
        </p>
      </section>
    </div>
  );
}
