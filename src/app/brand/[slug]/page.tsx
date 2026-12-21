import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductListing } from "@/components/products/ProductListing";
import { byBrand } from "@/data/products";
import { brands } from "@/data/taxonomy";

type Props = { params: Promise<{ slug: string }> };

// رندر blocking با params (توصیه Next 16 برای مسیرهای [slug])
export const instant = false;

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = brands.find((b) => b.slug === slug);
  if (!brand) return {};
  return {
    title: `محصولات برند ${brand.name}`,
    description: `خرید محصولات برند ${brand.name} (${brand.latin}) در تک‌نوا با گارانتی معتبر.`,
    alternates: { canonical: `/brand/${brand.slug}` },
  };
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const brand = brands.find((b) => b.slug === slug);
  if (!brand) notFound();

  const items = byBrand(slug);

  return (
    <div className="pb-6">
      <div className="mt-4 rounded-2xl border border-line bg-gradient-to-l from-slate-50 to-white p-6 text-center">
        <p className="text-3xl font-black tracking-tight text-slate-400 md:text-4xl">
          {brand.latin}
        </p>
        <h1 className="mt-2 text-lg font-black md:text-xl">
          محصولات برند {brand.name}
        </h1>
        <p className="mt-1 text-xs text-muted">
          {items.length > 0
            ? `${items.length} محصول موجود از ${brand.name}`
            : "در حال حاضر محصولی از این برند موجود نیست"}
        </p>
      </div>

      {items.length > 0 ? (
        <ProductListing
          items={items}
          title={`برند ${brand.name}`}
          breadcrumb={[
            { label: "برندها", href: "/brands" },
            { label: brand.name },
          ]}
          showBrandFilter={false}
        />
      ) : (
        <p className="py-16 text-center text-sm text-muted">
          برای این برند محصولی ثبت نشده است.{" "}
          <Link href="/products" className="font-black text-primary-600">
            مشاهده همه محصولات
          </Link>
        </p>
      )}
    </div>
  );
}
