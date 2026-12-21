# تک‌نُوا | TechNova — نمایشگاه فروشگاه اینترنتی فارسی (RTL)

[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000?logo=vercel&logoColor=white)](https://technova-storefront-showcase.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**تک‌نُوا** یک نمایشگاه (showcase) کامل و مستقل از یک فروشگاه اینترنتی فارسی با چیدمان راست‌به‌چپ است که ساختار، ترتیب بخش‌ها، اسلایدرها، کاروسل‌ها و رفتارهای موبایل سایت مرجعِ بازار (الگوبرداری ساختاری از loanto.ir) را با **برندینگ کاملاً مستقل TechNova** بازتولید می‌کند.

> این پروژه صرفاً یک نمونه‌کار فرانت‌اند است؛ بدون بک‌اند، بدون دیتابیس و بدون پنل مدیریت. همه داده‌ها نمونه‌ای‌اند و قیمت‌ها واقعی/زنده نیستند.

---

## فهرست

- [امکانات](#امکانات)
- [پشته فناوری](#پشته-فناوری)
- [ساختار پروژه](#ساختار-پروژه)
- [مدل داده و localStorage](#مدل-داده-و-localstorage)
- [اجرای محلی](#اجرای-محلی)
- [کیفیت کد](#کیفیت-کد)
- [انتشار و استقرار](#انتشار-و-استقرار)
- [سئو و عملکرد](#سئو-و-عملکرد)
- [منابع و اصالت طراحی](#منابع-و-اصالت-طراحی)
- [سلب مسئولیت](#سلب-مسئولیت)

---

## امکانات

### صفحه اصلی (ترتیب دقیقاً مطابق الگوی سایت مرجع)

1. هدر چندلایه: نوار اعلان متنی متحرک، هدر اصلی با لوگو، جست‌وجوی زنده با پیشنهادها (با دیباونس)، منوی کشویی دسته‌بندی/برندها، علاقه‌مندی، مقایسه، سبد خرید با تعداد و مبلغ
2. اسلایدر بنر اصلی (سوئیپر، افکت fade، پیجینیشن، فلش‌های دستی)
3. نوار USP (ارسال سریع، پرداخت در محل، گارانتی، اقساط)
4. دایره‌های دسته‌بندی با حلقه رنگی و hover
5. کاروسل «گوشی‌های موبایل» با دکمه‌های دستی
6. بنرهای میانی سه‌گانه
7. «پیشنهادهای شگفت‌انگیز» با شمارنده معکوس روز/ساعت/دقیقه/ثانیه و کارت‌های ساعت‌شماری
8. کاروسل «لپ‌تاپ و تبلت»
9. کاروسل «کنسول و گیمینگ»
10. کاروسل «ساعت، هدفون و لوازم جانبی»
11. گرید برندها (۱۳ برند با تعداد محصول)
12. نوار پرداخت/اسنپ‌پی (اسلاید مارکی)
13. «پرفروش‌ترین محصولات» گرید ۱۲تایی رتبه‌بندی‌شده
14. CTA اقساط + نوار اعتماد
15. فوتر چهارستونه + خبرنامه

### صفحات داخلی

| مسیر               | توضیح                                                                                                                |
| ------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `/products`        | گرید محصولات با فیلتر برند/موجودی/تخفیف، مرتب‌سازی، فیلتر کشویی موبایل                                               |
| `/category/[slug]` | ۱۰ دسته‌بندی با بنر هدر + لیست محصولات + چیپ‌های مرتبط                                                               |
| `/brand/[slug]`    | ۱۳ برند با معرفی + لیست محصولات                                                                                      |
| `/brands`          | گرید همه برندها با شمارش محصول                                                                                       |
| `/product/[slug]`  | ۲۳ محصول: گالری با زوم، انتخاب رنگ/ظرفیت، تعداد، جعبه قیمت و اقساط، اشتراک‌گذاری، تب‌های مشخصات/نظرات، محصولات مرتبط |
| `/offers`          | شمارنده + همه محصولات تخفیف‌دار                                                                                      |
| `/search?q=`       | جست‌وجوی زنده، جست‌وجوهای پرطرفدار، حالت خالی/بدون نتیجه                                                             |
| `/cart`            | خطوط سبد، تغییر تعداد، حذف، کد تخفیف (`technova`)، خلاصه مالی، ثبت سفارش نمایشی                                      |
| `/wishlist`        | علاقه‌مندی‌ها با حالت خالی و پیشنهاد                                                                                 |
| `/compare`         | جدول مقایسه تا ۴ محصول (اتحاد ویژگی‌های فنی)                                                                         |
| `/404`             | صفحه ۴۰۴ اختصاصی                                                                                                     |
| `/guide`           | راهنمای خرید با چک‌لیست عملی و لینک‌سازی داخلی به دسته‌ها و محصولات                                                   |
| `/installments`    | شرایط خرید اقساطی + جدول نمونه بازپرداخت با «کوچک»                                                                    |
| `/about`           | درباره ما با طراحی اختصاصی: داستان برند، ارزش‌ها، خدمات، مزیت رقابتی و CTA                                            |
| `/contact`         | تماس با ما: راه‌های ارتباطی + فرم با اعتبارسنجی و toast                                                                 |
| `/terms`           | شرایط و قوانین خرید (اصالت، مرجوعی، گارانتی)                                                                            |
| `/privacy`         | حریم خصوصی و حقوق کاربر داده                                                                                           |
| `/cookies`         | سیاست کوکی‌ها و ابزارهای کنترل                                                                                         |
| `/blog`            | مجله تک‌نوا؛ فهرست مقالات با کارت شاخص و شبکه مقالات                                                                     |
| `/blog/[slug]`     | ۶ مقاله اختصاصی (راهنمای خرید گوشی/لپ‌تاپ/ساعت/هدفون، اپل و سامسونگ، فناوری نوین، روش مقایسه) با ساختار H2/H3، لینک داخلی و JSON-LD |

### تعاملات واقعی (localStorage)

- `tn:cart` — سبد خرید (با اسکپ‌شات نام/قیمت/تصویر برای مقاومت در برابر تغییر داده‌ها)
- `tn:wishlist` — علاقه‌مندی‌ها
- `tn:compare` — لیست مقایسه (حداکثر ۴)
- `tn:cookies` — پذیرش بنر کوکی
- Toast برای افزودن به سبد، حذف، تغییر تعداد، علاقه‌مندی، مقایسه، خبرنامه و کد تخفیف
- کشوی سبد خرید و منوی موبایل با بسته‌شدن خودکار هنگام تغییر مسیر
- فیلتر/مرتب‌سازی لیست محصولات، فیلتر کشویی موبایل با اسکریم

---

## پشته فناوری

| لایه     | فناوری                                                  |
| -------- | ------------------------------------------------------- |
| فریم‌ورک | Next.js 16 (App Router) + React 19                      |
| زبان     | TypeScript (strict)                                     |
| استایل   | Tailwind CSS 4 (توکن‌های سفارشی در `globals.css`)       |
| انیمیشن  | Framer Motion + CSS keyframes                           |
| کاروسل   | Swiper (کلاینت‌محور با `ssr: false` — دلیل در نکات فنی) |
| آیکون    | Lucide React                                            |
| فونت     | Vazirmatn Variable (لوکال، `next/font/local`)           |
| کیفیت کد | ESLint (next/core-web-vitals + typescript) + Prettier   |

## ساختار پروژه

```
technova-storefront-showcase/
├── public/
│   ├── fonts/            # Vazirmatn-Variable.woff2 (+ latin)
│   └── images/
│       ├── banners/      # بنرهای اصلی و میانی (WebP)
│       ├── categories/   # آیکون دسته‌بندی‌ها (WebP)
│       └── products/     # محصولات (WebP 1000×1000)
├── src/
│   ├── app/
│   │   ├── layout.tsx        # rtl/lang=fa، متادیتا، کروم سراسری
│   │   ├── page.tsx          # صفحه اصلی
│   │   ├── sitemap.ts / robots.ts / not-found.tsx / icon.svg
│   │   ├── products/ category/[slug]/ brand/[slug]/ brand[s]/ brand(s)/
│   │   ├── product/[slug]/ offers/ search/ cart/ wishlist/ compare/
│   ├── components/
│   │   ├── layout/     # Header, MobileMenu, CartDrawer, Footer, CookieBanner, CompareBar, Logo
│   │   ├── home/       # HeroSlider, FeatureStrip, CategoryCircles, MidBanners, OfferCountdown, BrandSection, SidePromo
│   │   ├── products/   # ProductCard, ProductCarousel, ProductListing (+Breadcrumbs)
│   │   ├── product/    # ProductDetailView (گالری/تب‌ها/گزینه‌ها)
│   │   ├── cart/ wishlist/ compare/ search/ ui/ (SectionHeader, Carousels)
│   ├── data/           # taxonomy.ts, products.ts, site.ts (داده‌های نمونه)
│   └── lib/            # format.ts (اعداد/قیمت فارسی), store.tsx (Context + localStorage)
└── next.config.ts
```

## مدل داده و localStorage

- `src/data/taxonomy.ts` — ۱۰ دسته، ۱۳ برند، انواع محصول
- `src/data/products.ts` — ۲۳ محصول نمونه با فیلدهای `specs/colors/capacity/tags/images` + سلکتورها (`getProduct`, `byCategory`, `byBrand`, `discounted`, `bestSellers`)
- `src/data/site.ts` — منو، بنرهای اصلی، USP، بنرهای میانی، متن‌های سایت
- همه قیمت‌ها «تومان» و صرفاً نمونه‌ای‌اند

## اجرای محلی

```bash
# پیش‌نیاز: Node.js 20.19+ (توصیه: نسخه 22)
npm install

# توسعه
npm run dev        # http://localhost:3000

# کیفیت کد
npm run lint
npx prettier --write .
npm run build      # بیلد پروداکشن (۶۳ صفحه استاتیک)
npm start
```

## کیفیت کد

- **ESLint:** بدون خطا و بدون هشدار (`npm run lint`)
- **Prettier:** قالب‌بندی یکدست
- **Build:** بیلد استاتیک کامل با `generateStaticParams` برای همه اسلگ‌ها
- **پترن‌های React 19:** Client Components فقط در جاهایی که تعامل لازم است؛ بقیه Server Components

### نکات فنی مهم

1. **سوئیپر و `new Date()`:** ماژول Autoplay سوئیپر داخل رندر سرور از `new Date()` استفاده می‌کند که با prerender استاتیک Next ناسازگار است؛ بنابراین کاروسل‌ها از طریق `src/components/ui/Carousels.tsx` با `dynamic(..., { ssr: false })` لود می‌شوند و اسکلتون نشان می‌دهند.
2. **مسیرهای `[slug]`:** با `export const instant = false` طبق راهنمای Next 16 رندر blocking دارند.
3. **لوگو:** SVG برداری اختصاصی Nova Star داخل `src/app/icon.svg` و `Logo.tsx` — بدون هیچ دارایی برند مرجع.

## انتشار و استقرار

**اولویت: Vercel**

1. مخزن گیت‌هاب: [`bahadran-fullstack/technova-storefront-showcase`](https://github.com/bahadran-fullstack/technova-storefront-showcase)
2. در Vercel: Import Project → انتخاب مخزن → Framework: Next.js → Deploy
3. دامنه پیش‌فرض: `https://technova-storefront-showcase.vercel.app/`

گزینه‌های بعدی در صورت نیاز: Cloudflare Workers (OpenNext) → Netlify → GitHub Pages (خروجی `output: "export"`).

> هیچ توکن/کلید محرمانه‌ای در مخزن یا فایل‌های پروژه وجود ندارد.

## سئو و عملکرد

- متادیتای کامل هر صفحه با `title` (الگوی «عنوان | تک‌نُوا»)، `description`، Open Graph، `canonical`
- `sitemap.xml` (۶۶ URL: صفحات ثابت + مجله + دسته‌ها + برندها + محصولات) و `robots.txt` (مسیرهای داخلی کاربر در disallow)
- اسکیمای ساخت‌یافته: `Organization` (layout)، `Product` + `Offer` (صفحه محصول)، `Article` + `BreadcrumbList` (مجله)، `BreadcrumbList` (دسته‌ها و صفحات محتوایی)
- فونت لوکال بدون FOIT قابل‌توجه (`next/font/local` + `display: swap`)
- تصاویر WebP بهینه‌شده (~۲.۲ مگابایت کل ۸۳ تصویر)، `loading="lazy"` به‌جز بنرهای above-the-fold
- `prefetch` لینک‌های ناوبری، بدون کتابخانه UI سنگین

## منابع و اصالت طراحی

- چیدمان و ترتیب بخش‌ها از بازبینی زنده صفحه اصلی loanto.ir (با fetch_page) و بررسی فایل‌های CSS تم مرجع استخراج شده است.
- **هیچ تصویر، لوگو یا متن تجاری از سایت مرجع کپی نشده است**؛ تمام تصاویر تولید/گردآوری مستقل، لوگو و برند TechNova هستند.
- این پروژه وابستگی تجاری با loanto.ir ندارد.

## سلب مسئولیت

داده‌ها، قیمت‌ها، نظرات و سفارش‌ها همگی **نمایشی**‌اند. پرداخت یا ثبت سفارش واقعی وجود ندارد. نام‌های تجاری محصولات (اپل، سامسونگ و…) صرفاً جنبه نمایشی دارند.

---

MIT © 2026 TechNova Showcase
