import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ContentSection } from "@/components/pages/PageHeader";

export const metadata: Metadata = {
  title: "حریم خصوصی",
  description:
    "سیاست حریم خصوصی تک‌نوا؛ چه اطلاعاتی ذخیره نمی‌شود، داده‌های مرورگر شما چگونه استفاده می‌شود و حقوق کاربران چیست.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="space-y-5 py-6">
      <PageHeader
        title="حریم خصوصی"
        subtitle="تک‌نُوا یک نمونه‌کار نمایشی است؛ با این حال، این سند توضیح می‌دهد داده‌های شما چگونه مدیریت می‌شوند و چه چیزی هرگز جمع‌آوری نمی‌شود."
        crumbs={[{ label: "حریم خصوصی" }]}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <ContentSection title="چه چیزی ذخیره نمی‌شود">
          <ul className="list-disc space-y-2 ps-5">
            <li>هیچ اطلاعات هویتی، آدرس یا شماره تماس شما به سرور ارسال نمی‌شود.</li>
            <li>هیچ فرمی داده‌اش را ذخیره نمی‌کند؛ فرم‌های سایت (خرید، تماس، خبرنامه) نمایشی‌اند.</li>
            <li>هیچ ابزار تبلیغاتی یا ردیاب رفتار شخص ثالثی در سایت وجود ندارد.</li>
            <li>پرداختی انجام نمی‌شود و اطلاعات مالی‌ای در کار نیست.</li>
          </ul>
        </ContentSection>

        <ContentSection title="داده‌هایی که در مرورگر شما می‌مانند">
          <p>
            برای اینکه سبد خرید و علاقه‌مندی‌هایتان حین مرور حفظ شوند، چند کلید
            محلی در LocalStorage مرورگر ذخیره می‌شود:
          </p>
          <ul className="list-disc space-y-1.5 ps-5 text-[12px]" dir="ltr">
            <li className="font-mono">tn:cart — سبد خرید</li>
            <li className="font-mono">tn:wishlist — علاقه‌مندی‌ها</li>
            <li className="font-mono">tn:compare — لیست مقایسه</li>
            <li className="font-mono">tn:cookie-consent — وضعیت پذیرش کوکی</li>
          </ul>
          <p>
            این داده‌ها فقط داخل مرورگر شما هستند، با پاک‌کردن داده‌های مرورگر به
            کلی حذف می‌شوند و به هیچ سروری ارسال نمی‌شوند. جزئیات بیشتر در{" "}
            <Link href="/cookies" className="font-bold text-primary-600 hover:underline">
              سیاست کوکی‌ها
            </Link>
            .
          </p>
        </ContentSection>

        <ContentSection title="حقوق شما">
          <ul className="list-disc space-y-2 ps-5">
            <li>
              <b>حذف کامل داده:</b> با پاک‌کردن LocalStorage مرورگر، تمام داده‌های
              ذخیره‌شده شما یک‌جا حذف می‌شود.
            </li>
            <li>
              <b>بی‌اطلاعی:</b> می‌توانید بدون پذیرش کوکی‌ها از سایت استفاده کنید؛
              فقط بنر کوکی بسته می‌شود و هیچ امکانی از دست نمی‌رود.
            </li>
            <li>
              <b>پرسش:</b> هر سوالی درباره حریم خصوصی دارید از طریق{" "}
              <Link href="/contact" className="font-bold text-primary-600 hover:underline">
                تماس با ما
              </Link>{" "}
              بپرسید.
            </li>
          </ul>
        </ContentSection>

        <ContentSection title="تغییرات این سند">
          <p>
            اگر شیوه مدیریت داده‌ها تغییر کند، همین صفحه به‌روزرسانی می‌شود و تاریخ
            آخرین بازبینی در آن درج خواهد شد. ادامه استفاده از سایت به معنای پذیرش
            همین نسخه است.
          </p>
          <p>
            مرور{" "}
            <Link href="/terms" className="font-bold text-primary-600 hover:underline">
              شرایط و قوانین خرید
            </Link>{" "}
            نیز پیشنهاد می‌شود.
          </p>
        </ContentSection>
      </div>
    </div>
  );
}
