import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/SearchResults";

export const metadata: Metadata = {
  title: "جست‌وجوی محصولات",
  description: "جست‌وجو در میان محصولات تک‌نوا با نام، برند یا دسته‌بندی.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-muted">
          در حال بارگذاری نتایج...
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
