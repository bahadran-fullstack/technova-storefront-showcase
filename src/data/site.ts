export const site = {
  name: "تک‌نُوا",
  latin: "TechNova",
  title: "تک‌نُوا | فروشگاه تخصصی موبایل و تکنولوژی",
  description:
    "تک‌نُوا؛ فروشگاه تخصصی موبایل، لپ‌تاپ، کنسول بازی و تجهیزات دیجیتال با ضمانت اصالت کالا، ارسال سریع و امکان خرید اقساطی.",
  url: "https://technova-storefront-showcase.vercel.app",
  phone: "۰۲۱-۹۱۰۰۱۲۳۴",
  address: "تهران، خیابان ولیعصر، پلاک ۱۲۰",
  email: "support@technova.example",
  hours: "شنبه تا پنجشنبه، ۹ صبح تا ۹ شب",
  established: "۱۴۰۰",
};

/** منوی اصلی دسکتاپ */
export const mainMenu = [
  { label: "خانه", href: "/" },
  { label: "گوشی موبایل", href: "/category/mobiles" },
  { label: "لپ‌تاپ", href: "/category/laptops" },
  { label: "کنسول بازی", href: "/category/consoles" },
  { label: "ساعت هوشمند", href: "/category/watches" },
  { label: "لوازم جانبی", href: "/category/accessories" },
  { label: "مجله", href: "/blog" },
  { label: "پیشنهادهای ویژه", href: "/offers", highlight: true },
  { label: "درباره ما", href: "/about" },
  { label: "تماس با ما", href: "/contact" },
];

/** نکات مهم بالای سایت */
export const topbarNotes = [
  "ارسال سریع به سراسر کشور",
  "ضمانت اصالت و سلامت کالا",
  "خرید اقساطی با شرایط متنوع",
  "پشتیبانی ۲۴ ساعته",
];

/** مزایای خرید (زیر اسلایدر) */
export const usps = [
  {
    title: "ارسال سریع و مطمئن",
    desc: "به سراسر کشور",
    icon: "truck",
  },
  {
    title: "تضمین اصالت کالا",
    desc: "۱۰۰٪ اورجینال",
    icon: "shield",
  },
  {
    title: "خرید اقساطی",
    desc: "شرایط متنوع بازپرداخت",
    icon: "creditCard",
  },
  {
    title: "پشتیبانی ۲۴ ساعته",
    desc: "در تمام روزهای هفته",
    icon: "headphones",
  },
] as const;

/** اسلایدهای اصلی */
export const heroSlides = [
  {
    id: "s1",
    image: "/images/banners/hero-1.webp",
    eyebrow: "پیشنهاد ویژه پاییز",
    title: "دنیای موبایل، همان‌جا که هستید",
    subtitle:
      "جدیدترین گوشی‌های اپل، سامسونگ و شیائومی با ضمانت اصالت و ارسال فوری",
    cta: "مشاهده گوشی‌ها",
    href: "/category/mobiles",
    tone: "light" as const,
  },
  {
    id: "s2",
    image: "/images/banners/hero-2.webp",
    eyebrow: "لپ‌تاپ‌های ۲۰۲۶",
    title: "قدرت در هر کاری که می‌کنید",
    subtitle: "مک‌بوک، ایسوس، لنوو و اچ‌پی؛ انتخاب حرفه‌ای‌ها با قیمت منصفانه",
    cta: "مشاهده لپ‌تاپ‌ها",
    href: "/category/laptops",
    tone: "light" as const,
  },
  {
    id: "s3",
    image: "/images/banners/hero-3.webp",
    eyebrow: "گیمینگ",
    title: "بازی را جدی بگیرید",
    subtitle:
      "پلی‌استیشن، ایکس‌باکس و لپ‌تاپ‌های گیمینگ با گارانتی معتبر شرکتی",
    cta: "ورود به دنیای بازی",
    href: "/category/consoles",
    tone: "light" as const,
  },
];

/** بنرهای میان‌صفحه‌ای */
export const midBanners = [
  {
    id: "m1",
    image: "/images/banners/mid-1.webp",
    title: "خرید اقساطی بدون دردسر",
    subtitle: "بازپرداخت تا ۱۲ ماهه با تأیید آنی",
    href: "/offers",
    cta: "شرایط اقساط",
  },
  {
    id: "m2",
    image: "/images/banners/mid-2.webp",
    title: "جشنواره گجت‌های پوشیدنی",
    subtitle: "ساعت و هدفون تا ۱۵٪ تخفیف",
    href: "/category/watches",
    cta: "مشاهده محصولات",
  },
];

/** درگاه‌های پرداخت نمایشی */
export const paymentPartners = ["دیجی‌پی", "اسنپ‌پی", "ازکی‌وام", "بلوکارت"];
