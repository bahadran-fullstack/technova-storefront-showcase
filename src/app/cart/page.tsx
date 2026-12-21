import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "مدیریت سبد خرید تک‌نوا؛ افزایش تعداد، حذف کالا و مشاهده مجموع.",
  alternates: { canonical: "/cart" },
};

export default function CartPage() {
  return <CartView />;
}
