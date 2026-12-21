/* ------------------------------------------------------------------ types */

export type Category = {
  slug: string;
  title: string;
  image: string;
  description: string;
};

export type Brand = {
  slug: string;
  name: string;
  latin: string;
};

export type ProductColor = { name: string; hex: string };

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  images: string[];
  colors?: ProductColor[];
  capacities?: string[];
  sizes?: string[];
  rating: number;
  reviews: number;
  sold: number;
  stock: boolean;
  badge?: "new" | "hot" | "offer";
  installment?: boolean;
  specs: Array<[string, string]>;
  description: string;
};

/* -------------------------------------------------------------- categories */

export const categories: Category[] = [
  {
    slug: "mobiles",
    title: "گوشی موبایل",
    image: "/images/categories/mobiles.webp",
    description: "جدیدترین گوشی‌های هوشمند اپل، سامسونگ، شیائومی و گوگل",
  },
  {
    slug: "laptops",
    title: "لپ‌تاپ",
    image: "/images/categories/laptops.webp",
    description: "لپ‌تاپ‌های اداری، دانشجویی و حرفه‌ای از برندهای معتبر",
  },
  {
    slug: "gaming",
    title: "لپ‌تاپ گیمینگ",
    image: "/images/categories/gaming.webp",
    description: "لپ‌تاپ‌های گیمینگ با کارت گرافیک اختصاصی",
  },
  {
    slug: "consoles",
    title: "کنسول بازی",
    image: "/images/categories/consoles.webp",
    description: "پلی‌استیشن، ایکس‌باکس و نینتندو با گارانتی معتبر",
  },
  {
    slug: "watches",
    title: "ساعت هوشمند",
    image: "/images/categories/watches.webp",
    description: "ساعت‌های هوشمند اپل و سامسونگ برای سبک زندگی دیجیتال",
  },
  {
    slug: "tablets",
    title: "تبلت",
    image: "/images/categories/tablets.webp",
    description: "تبلت‌های خوش‌دست برای کار، تفریح و یادداشت",
  },
  {
    slug: "earbuds",
    title: "هدفون و هندزفری",
    image: "/images/categories/earbuds.webp",
    description: "هدفون‌های بی‌سیم و ایربادز با نویز کنسلینگ",
  },
  {
    slug: "speakers",
    title: "اسپیکر",
    image: "/images/categories/speakers.webp",
    description: "اسپیکرهای بلوتوثی قابل حمل با صدای قدرتمند",
  },
  {
    slug: "cameras",
    title: "دوربین عکاسی",
    image: "/images/categories/cameras.webp",
    description: "دوربین‌های بدون آینه و DSLR برای عکاسان حرفه‌ای",
  },
  {
    slug: "accessories",
    title: "لوازم جانبی",
    image: "/images/categories/accessories.webp",
    description: "شارژر، پاوربانک و لوازم ضروری دیجیتال",
  },
];

/* ------------------------------------------------------------------ brands */

export const brands: Brand[] = [
  { slug: "apple", name: "اپل", latin: "Apple" },
  { slug: "samsung", name: "سامسونگ", latin: "Samsung" },
  { slug: "xiaomi", name: "شیائومی", latin: "Xiaomi" },
  { slug: "google", name: "گوگل", latin: "Google" },
  { slug: "asus", name: "ایسوس", latin: "ASUS" },
  { slug: "lenovo", name: "لنوو", latin: "Lenovo" },
  { slug: "hp", name: "اچ‌پی", latin: "HP" },
  { slug: "sony", name: "سونی", latin: "Sony" },
  { slug: "microsoft", name: "مایکروسافت", latin: "Microsoft" },
  { slug: "nintendo", name: "نینتندو", latin: "Nintendo" },
  { slug: "jbl", name: "جی‌بی‌ال", latin: "JBL" },
  { slug: "canon", name: "کانن", latin: "Canon" },
  { slug: "anker", name: "آنکر", latin: "Anker" },
];
