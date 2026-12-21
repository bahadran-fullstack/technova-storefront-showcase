import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { categoryTitle } from "@/data/products";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import { Breadcrumbs } from "@/components/products/ProductListing";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

// رندر blocking با params (توصیه Next 16 برای مسیرهای [slug])
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: [{ url: product.images[0] }],
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 8);

  return (
    <div className="py-5">
      <div className="mb-4">
        <Breadcrumbs
          items={[
            { label: "محصولات", href: "/products" },
            {
              label: categoryTitle(product.category),
              href: `/category/${product.category}`,
            },
            { label: product.name },
          ]}
        />
      </div>

      <ProductDetailView product={product} related={related} />

      <p className="mt-6 rounded-xl border border-dashed border-line bg-white p-3 text-center text-[11px] text-muted">
        این محصول بخشی از نمونه‌کار {site.latin} است؛ قیمت و مشخصات صرفاً نمایشی
        هستند.
      </p>
    </div>
  );
}
