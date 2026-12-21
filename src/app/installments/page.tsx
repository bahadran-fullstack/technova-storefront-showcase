import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ContentSection } from "@/components/pages/PageHeader";
import { BadgePercent, CalendarRange, ClipboardCheck, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "شرایط خرید اقساطی",
  description:
    "شرایط خرید اقساطی تک‌نوا؛ بازپرداخت تا ۱۲ ماه بدون بهره، سقف تسهیلات، مدارک لازم و جدول نمونه اقساط ماهانه.",
  alternates: { canonical: "/installments" },
};

const plans = [
  { months: "۳ ماه", fee: "کارمزد صفر", monthly: "۳ قسط مساوی", note: "مناسب خریدهای زیر ۲۰ میلیون" },
  { months: "۶ ماه", fee: "کارمزد صفر", monthly: "۶ قسط مساوی", note: "محبوب‌ترین طرح تک‌نوا" },
  { months: "۹ ماه", fee: "کارمزد ۲٪", monthly: "۹ قسط مساوی", note: "برای لپ‌تاپ و تبلت" },
  { months: "۱۲ ماه", fee: "کارمزد ۴٪", monthly: "۱۲ قسط مساوی", note: "پرداخت ماهانه سبک‌ترین حالت" },
];

export default function InstallmentsPage() {
  return (
    <div className="space-y-5 py-6">
      <PageHeader
        title="شرایط خرید اقساطی"
        subtitle="در تک‌نوا می‌توانید محصولات منتخب را بدون پیش‌پرداخت سنگین و در اقساط ماهانه شفاف خریداری کنید؛ همه اعداد زیر نمونه‌اند و در هنگام سفارش، جدول نهایی به شما نمایش داده می‌شود."
        crumbs={[{ label: "شرایط خرید اقساطی" }]}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: CalendarRange, title: "تا ۱۲ ماه", desc: "بازپرداخت بلندمدت برای خریدهای بزرگ" },
          { icon: BadgePercent, title: "کارمزد منصفانه", desc: "طرح‌های ۳ و ۶ ماهه بدون بهره" },
          { icon: ClipboardCheck, title: "مدارک ساده", desc: "کارت ملی و شماره شبا برای تأیید" },
          { icon: ShieldCheck, title: "تأیید سریع", desc: "بررسی پیش‌پرداخت حداکثر ۲ ساعت کاری" },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl border border-line bg-white p-4">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-50 text-primary-600">
              <Icon size={19} />
            </span>
            <p className="mt-3 text-[13px] font-black text-ink">{title}</p>
            <p className="mt-1 text-[11px] leading-6 text-muted">{desc}</p>
          </div>
        ))}
      </div>

      <ContentSection title="طرح‌های بازپرداخت (نمونه)">
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[560px] text-[12px]">
            <thead>
              <tr className="bg-page text-ink">
                <th className="p-3 text-start font-black">مدت</th>
                <th className="p-3 text-start font-black">کارمزد</th>
                <th className="p-3 text-start font-black">نحوه بازپرداخت</th>
                <th className="p-3 text-start font-black">مناسب برای</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p, i) => (
                <tr key={p.months} className={i % 2 ? "bg-page/50" : "bg-white"}>
                  <td className="p-3 font-black text-primary-700">{p.months}</td>
                  <td className="p-3 text-ink-soft">{p.fee}</td>
                  <td className="p-3 text-ink-soft">{p.monthly}</td>
                  <td className="p-3 text-muted">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] leading-6 text-muted">
          * اعداد جدول بالا صرفاً نمونه‌اند؛ مبلغ نهایی هر قسط در صفحه محصول و پیش
          از ثبت سفارش محاسبه و نمایش داده می‌شود.
        </p>
      </ContentSection>

      <div className="grid gap-5 lg:grid-cols-2">
        <ContentSection title="مراحل خرید اقساطی">
          <ol className="list-decimal space-y-2 ps-5">
            <li>محصول موردنظر را انتخاب و گزینه «خرید اقساطی» را در صفحه محصول بزنید.</li>
            <li>مدت بازپرداخت (۳ تا ۱۲ ماه) را مشخص کنید تا جدول اقساط به‌روز شود.</li>
            <li>نام، کدملی و شماره شبا را وارد کنید؛ هویت شما به‌صورت خودکار بررسی می‌شود.</li>
            <li>پس از تأیید، پیش‌پرداخت (در صورت وجود) را پرداخت و سفارش را نهایی کنید.</li>
            <li>یادآوری پرداخت هر قسط، ۳ روز قبل از سررسید از طریق پیامک ارسال می‌شود.</li>
          </ol>
        </ContentSection>
        <ContentSection title="شرایط کلی و پرسش‌های متداول">
          <p>
            <b>آیا پیش‌پرداخت لازم است؟</b> خیر؛ برای سفارش‌های زیر ۳۰ میلیون تومان
            بدون پیش‌پرداخت هم می‌توانید اقساطی بخرید.
          </p>
          <p>
            <b>پیش از موعد ببندم؟</b> بله، تسویه پیش از موعد بدون جریمه مجاز است و
            مابقی سود محاسبه‌نشده بخشیده می‌شود.
          </p>
          <p>
            <b>کالا چه گارانتی دارد؟</b> تمام کالاهای اقساطی همان گارانتی نقدی را
            دارند؛ شرایط مرجوعی در{" "}
            <Link href="/terms" className="font-bold text-primary-600 hover:underline">
              شرایط و قوانین خرید
            </Link>{" "}
            آمده است.
          </p>
          <p>
            برای پرسش‌های بیشتر به{" "}
            <Link href="/guide" className="font-bold text-primary-600 hover:underline">
              راهنمای خرید
            </Link>{" "}
            یا{" "}
            <Link href="/contact" className="font-bold text-primary-600 hover:underline">
              تماس با ما
            </Link>{" "}
            مراجعه کنید.
          </p>
        </ContentSection>
      </div>
    </div>
  );
}
