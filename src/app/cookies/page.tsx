import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ContentSection } from "@/components/pages/PageHeader";

export const metadata: Metadata = {
  title: "سیاست کوکی‌ها",
  description:
    "سیاست کوکی‌های تک‌نوا؛ ما از کوکی‌ها استفاده می‌کنیم — انواع کوکی، کوکی‌های ضروری LocalStorage و راه مدیریت آن‌ها.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <div className="space-y-5 py-6">
      <PageHeader
        title="سیاست کوکی‌ها"
        subtitle="ما از کوکی‌ها استفاده می‌کنیم؛ اما فقط نوع ضروری آن برای به‌خاطر‌سپاری سبد خرید و تنظیمات شما — بدون ردیابی تبلیغاتی."
        crumbs={[{ label: "سیاست کوکی‌ها" }]}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <ContentSection title="کوکی چیست؟">
          <p>
            کوکی (Cookie) و ابزار مشابه آن، LocalStorage، فایل‌های کوچکی در مرورگر
            شما هستند که باعث می‌شوند تنظیمات و سبد خریدتان بین بازدیدهای مختلف
            حفظ شود. بدون آن‌ها، هر بار که صفحه را باز کنید سبد خریدتان خالی
            می‌شد.
          </p>
        </ContentSection>

        <ContentSection title="کوکی‌های مورد استفاده تک‌نوا">
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[480px] text-[12px]">
              <thead>
                <tr className="bg-page text-ink">
                  <th className="p-3 text-start font-black">کلید</th>
                  <th className="p-3 text-start font-black">نقش</th>
                  <th className="p-3 text-start font-black">مدت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 font-mono text-[11px]" dir="ltr">tn:cart</td>
                  <td className="p-3 text-ink-soft">حفظ اقلام سبد خرید</td>
                  <td className="p-3 text-muted">تا حذف دستی</td>
                </tr>
                <tr className="bg-page/50">
                  <td className="p-3 font-mono text-[11px]" dir="ltr">tn:wishlist</td>
                  <td className="p-3 text-ink-soft">لیست علاقه‌مندی‌ها</td>
                  <td className="p-3 text-muted">تا حذف دستی</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[11px]" dir="ltr">tn:compare</td>
                  <td className="p-3 text-ink-soft">مقایسه محصولات</td>
                  <td className="p-3 text-muted">تا حذف دستی</td>
                </tr>
                <tr className="bg-page/50">
                  <td className="p-3 font-mono text-[11px]" dir="ltr">tn:cookie-consent</td>
                  <td className="p-3 text-ink-soft">وضعیت پذیرش همین بنر</td>
                  <td className="p-3 text-muted">تا حذف دستی</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] leading-6 text-muted">
            هیچ کوکی تبلیغاتی، تحلیلی یا شخص‌ثالثی در سایت وجود ندارد.
          </p>
        </ContentSection>

        <ContentSection title="چطور مدیریت کنم؟">
          <p>
            می‌توانید در هر لحظه از تنظیمات مرورگر خود (Privacy → Cookies یا
            Clear Browsing Data) همه این مقادیر را پاک کنید؛ سایت بدون هیچ خطایی
            ادامه می‌یابد و فقط سبد خرید فعلی شما خالی می‌شود.
          </p>
          <p>
            بنر پایین صفحه هم امکان می‌دهد فقط کوکی‌های ضروری را نگه دارید؛ تفاوتی
            در امکانات سایت ایجاد نمی‌شود.
          </p>
        </ContentSection>

        <ContentSection title="ارتباط با حریم خصوصی">
          <p>
            جزئیات کامل نحوه مدیریت داده‌ها در{" "}
            <Link href="/privacy" className="font-bold text-primary-600 hover:underline">
              صفحه حریم خصوصی
            </Link>{" "}
            آمده است. اگر پرسشی دارید، از طریق{" "}
            <Link href="/contact" className="font-bold text-primary-600 hover:underline">
              تماس با ما
            </Link>{" "}
            بنویسید.
          </p>
        </ContentSection>
      </div>
    </div>
  );
}
