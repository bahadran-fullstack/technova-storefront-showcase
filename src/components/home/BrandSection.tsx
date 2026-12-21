import Link from "next/link";
import { brands } from "@/data/taxonomy";
import { byBrand } from "@/data/products";
import { toFa } from "@/lib/format";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Award } from "lucide-react";

export function BrandSection() {
  return (
    <section aria-label="برندهای محبوب">
      <SectionHeader
        title="برندهای محبوب"
        subtitle="خرید مستقیم از معتبرترین برندهای دنیای تکنولوژی"
        icon={Award}
        href="/brands"
        hrefLabel="همه برندها"
      />
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
        {brands.map((b) => {
          const count = byBrand(b.slug).length;
          return (
            <Link
              key={b.slug}
              href={`/brand/${b.slug}`}
              className="group flex flex-col items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-2 py-4 text-center transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-card"
            >
              <span className="text-lg font-black tracking-tight text-slate-400 transition group-hover:text-primary-600 md:text-xl">
                {b.latin}
              </span>
              <span className="text-[11px] font-bold text-ink-soft">
                {b.name}
              </span>
              <span className="text-[10px] text-muted">
                {toFa(count)} محصول
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
