import type { Metadata } from "next";
import { CompareView } from "@/components/compare/CompareView";

export const metadata: Metadata = {
  title: "مقایسه محصولات",
  description: "مقایسه مشخصات فنی و قیمت حداکثر ۴ محصول در کنار هم.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return <CompareView />;
}
