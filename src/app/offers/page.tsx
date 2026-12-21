import type { Metadata } from "next";
import { Gift } from "lucide-react";
import { ProductListing } from "@/components/products/ProductListing";
import { OfferCountdown } from "@/components/home/OfferCountdown";
import { discounted } from "@/data/products";

export const metadata: Metadata = {
  title: "پیشنهادهای ویژه",
  description: "محصولات تخفیف‌دار و پیشنهادهای ویژه امروز تک‌نوا؛ فرصت محدود.",
  alternates: { canonical: "/offers" },
};

export default function OffersPage() {
  const items = discounted();

  return (
    <div className="pb-6">
      <div className="mt-4 rounded-2xl border border-red-100 bg-gradient-to-l from-red-50 to-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-danger text-white shadow-sm">
              <Gift size={22} />
            </span>
            <div>
              <h1 className="text-lg font-black text-danger md:text-xl">
                پیشنهادهای ویژه و حراج امروز
              </h1>
              <p className="mt-1 text-xs text-muted">
                {items.length} محصول با تخفیف — شمارنده تا پایان فرصت:
              </p>
            </div>
          </div>
          <OfferCountdown />
        </div>
      </div>

      <ProductListing
        items={items}
        title="محصولات تخفیف‌دار"
        subtitle="قیمت‌های خط‌خورده، درصد تخفیف واقعی روی هر کارت نمایش داده شده است"
        breadcrumb={[{ label: "پیشنهادهای ویژه" }]}
      />
    </div>
  );
}
