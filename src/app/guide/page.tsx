import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ContentSection } from "@/components/pages/PageHeader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "راهنمای خرید",
  description:
    "راهنمای جامع خرید گوشی موبایل، لپ‌تاپ، ساعت هوشمند و هدفون در تک‌نوا؛ نکات انتخاب، گارانتی، خرید اقساطی و نکات امنیتی خرید آنلاین.",
  alternates: { canonical: "/guide" },
};

export default function GuidePage() {
  return (
    <div className="space-y-5 py-6">
      <PageHeader
        title="راهنمای خرید"
        subtitle="هر آنچه برای انتخاب درست یک محصول دیجیتال — از گوشی و لپ‌تاپ تا ساعت هوشمند و هدفون — لازم دارید، در یک جا؛ نکات کاربردی بدون پیچیدگی."
        crumbs={[{ label: "راهنمای خرید" }]}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <ContentSection title="گوشی موبایل را بر اساس نیاز بخرید">
          <p>
            پیش از نگاه کردن به قیمت، اول کاربری خود را مشخص کنید: اگر بیشتر عکاسی،
            تماس و شبکه‌های اجتماعی می‌کنید، یک میان‌رده با باتری قوی کافی است؛ اگر
            بازی موبایل یا ویرایش ویدیو دارید، به پردازنده پرچم‌دار و حداقل ۸ گیگابایت
            رم توجه کنید.
          </p>
          <ul className="list-disc space-y-1.5 ps-5">
            <li>
              <b>نمایشگر:</b> پنل OLED یا AMOLED برای خوانایی بهتر و مصرف کمتر باتری؛
              نرخ نوسازی ۹۰ یا ۱۲۰ هرتز حرکت روان‌تری می‌سازد.
            </li>
            <li>
              <b>باتری:</b> ظرفیت بالای ۵۰۰۰ میلی‌آمپر ساعت برای یک روز کامل استفاده
              معمولی توصیه می‌شود.
            </li>
            <li>
              <b>نسخه نرم‌افزار:</b> مدت پشتیبانی به‌روزرسانی سیستم‌عامل را حتماً
              بررسی کنید؛ گوشی‌های اپل و سامسونگ معمولاً سال‌ها آپدیت دریافت
              می‌کنند.
            </li>
            <li>
              <b>گارانتی:</b> گارانتی رسمی شرکت ورودکننده یعنی پشتیبانی واقعی در
              ایران؛ در تک‌نوا فقط کالاهای دارای گارانتی معتبر پذیرفته می‌شوند.
            </li>
          </ul>
          <p>
            برای دیدن گزینه‌های موجود به{" "}
            <Link href="/category/mobiles" className="font-bold text-primary-600 hover:underline">
              دسته‌بندی گوشی موبایل
            </Link>{" "}
            سر بزنید یا{" "}
            <Link href="/products" className="font-bold text-primary-600 hover:underline">
              همه محصولات
            </Link>{" "}
            را با فیلتر برند و قیمت مقایسه کنید.
          </p>
        </ContentSection>

        <ContentSection title="لپ‌تاپ: اول بودجه، بعد کاربری">
          <p>
            بازار لپ‌تاپ به سه دسته تقسیم می‌شود: دانشجویی/اداری (تا ۳۰ میلیون)،
            حرفه‌ای/طراحی (۳۰ تا ۷۰ میلیون) و گیمینگ/ایستگاه کاری (بالای ۷۰ میلیون).
            انتخاب درست یعنی نیمی از بودجه را برای مواردی خرج کنید که واقعاً استفاده
            می‌کنید.
          </p>
          <ul className="list-disc space-y-1.5 ps-5">
            <li>
              <b>سازنده پردازنده:</b> نسل‌های جدید Core Ultra و Ryzen AI برای کار
              روزمره بیش از کافی‌اند؛ M4 مک‌بوک برای کارهای گرافیکی و ویرایش بی‌رقیب
              است.
            </li>
            <li>
              <b>رم و حافظه:</b> حداقل ۱۶ گیگابایت رم و SSD ۵۱۲ گیگابایت؛ از
              خرید لپ‌تاپ با هارد مکانیکی اجتناب کنید.
            </li>
            <li>
              <b>وزن و باتری:</b> اگر زیاد جابه‌جا می‌شوید، زیر ۱.۵ کیلوگرم و باتری
              ۶۰ وات‌ساعتی معیار خوبی است.
            </li>
          </ul>
          <p>
            مدل‌های روز را در{" "}
            <Link href="/category/laptops" className="font-bold text-primary-600 hover:underline">
              دسته لپ‌تاپ و تبلت
            </Link>{" "}
            ببینید؛ اگر بودجه محدود است، سراغ{" "}
            <Link href="/category/tablets" className="font-bold text-primary-600 hover:underline">
              تبلت‌ها
            </Link>{" "}
            بروید.
          </p>
        </ContentSection>

        <ContentSection title="ساعت هوشمند و هدفون: نکات ریز اما مهم">
          <p>
            ساعت هوشمند را بر اساس سازگاری با گوشی‌تان انتخاب کنید: اپل واچ فقط با
            آیفون کار می‌کند و گلکسی واچ با اندروید؛ اگر بین دو اکوسیستم هستید،
            برندهای مستقل مثل شیائومی گزینه بی‌طرفی است. دقت به سلامت ضربان قلب،
            مقاومت در برابر آب و عمر باتری داشته باشید.
          </p>
          <p>
            برای هدفون اول نوع کاربری را مشخص کنید: هدفون روگوشی برای خانه و
            استودیو، هدفون بی‌سیم TWS برای ورزش و تردد روزانه. به نسخه بلوتوث (۵.۳
            به بالا)، پشتیبانی از کدک‌های صوتی و نویزکنسلینگ فعال توجه کنید.
          </p>
          <ul className="list-disc space-y-1.5 ps-5">
            <li>
              <Link href="/category/watches" className="font-bold text-primary-600 hover:underline">
                ساعت‌های هوشمند
              </Link>{" "}
              — مقایسه اپل واچ، گلکسی واچ و شیائومی
            </li>
            <li>
              <Link href="/category/earbuds" className="font-bold text-primary-600 hover:underline">
                هدفون و ایرپاد
              </Link>{" "}
              — از ایرپاد پرو تا گزینه‌های اقتصادی
            </li>
          </ul>
        </ContentSection>

        <ContentSection title="خرید اقساطی و نکات امنیتی">
          <p>
            در تک‌نوا می‌توانید تا ۱۲ ماه بدون بهره و با بازپرداخت ماهانه شفاف خرید
            کنید. پیش از ثبت سفارش اقساطی، جدول بازپرداخت را با دقت بخوانید و هزینه
            نهایی را با قیمت نقدی مقایسه کنید؛ شرایط کامل در{" "}
            <Link href="/installments" className="font-bold text-primary-600 hover:underline">
              صفحه شرایط خرید اقساطی
            </Link>{" "}
            آمده است.
          </p>
          <p>
            برای امنیت خرید آنلاین: هرگز رمز عبور یا کد OTP را با کسی به اشتراک
            نگذارید، از پرداخت در محل برای سفارش‌های پرارزش استفاده کنید و فاکتور
            رسمی را از{" "}
            <Link href="/terms" className="font-bold text-primary-600 hover:underline">
              شرایط و قوانین خرید
            </Link>{" "}
            مطالبه کنید. در صورت هرگونه ابهام، از طریق{" "}
            <Link href="/contact" className="font-bold text-primary-600 hover:underline">
              تماس با ما
            </Link>{" "}
            پیگیری کنید.
          </p>
        </ContentSection>
      </div>

      <section className="rounded-2xl bg-gradient-to-l from-primary-700 to-primary-600 p-6 text-white md:p-8">
        <h2 className="text-base font-black md:text-lg">هنوز مردد هستید؟</h2>
        <p className="mt-2 max-w-2xl text-[13px] leading-7 text-white/85">
          کارشناسان تک‌نوا در ساعات {site.hours} پاسخ‌گوی سوالات شما هستند؛
          می‌توانید از راهنمای مستقیم هم استفاده کنید.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="rounded-xl bg-white px-5 py-2.5 text-[13px] font-black text-primary-700 transition hover:bg-primary-50"
          >
            ارتباط با ما
          </Link>
          <Link
            href="/products"
            className="rounded-xl border border-white/40 px-5 py-2.5 text-[13px] font-black text-white transition hover:bg-white/10"
          >
            مشاهده محصولات
          </Link>
        </div>
      </section>
    </div>
  );
}
