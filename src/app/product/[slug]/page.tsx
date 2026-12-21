import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { categoryTitle } from "@/data/products";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import { Breadcrumbs } from "@/components/products/ProductListing";
import { site } from "@/data/site";
import { brands } from "@/data/taxonomy";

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

  const brandName = brands.find((b) => b.slug === product.brand)?.name ?? "تک‌نوا";
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((i) => `${site.url}${i}`),
    description: product.description,
    sku: product.slug,
    brand: { "@type": "Brand", name: brandName },
    offers: {
      "@type": "Offer",
      price: product.price * 10, // تومان → ریال (واحد IRR)
      priceCurrency: "IRR",
      availability: product.stock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${site.url}/product/${product.slug}`,
    },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "خانه", item: site.url },
      { "@type": "ListItem", position: 2, name: "محصولات", item: `${site.url}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: categoryTitle(product.category),
        item: `${site.url}/category/${product.category}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: `${site.url}/product/${product.slug}`,
      },
    ],
  };

  return (
    <div className="py-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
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
