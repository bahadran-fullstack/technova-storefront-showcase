import type { Metadata } from "next";
import { ProductListing } from "@/components/products/ProductListing";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "همه محصولات",
  description:
    "فهرست کامل محصولات تک‌نوا؛ گوشی، لپ‌تاپ، کنسول و لوازم جانبی دیجیتال.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <ProductListing
      items={products}
      title="همه محصولات"
      subtitle="مرتب‌سازی و فیلتر میان تمام محصولات تک‌نوا"
      breadcrumb={[{ label: "محصولات" }]}
    />
  );
}
