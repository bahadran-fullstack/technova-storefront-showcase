import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductListing } from "@/components/products/ProductListing";
import { byCategory, products } from "@/data/products";
import { categories } from "@/data/taxonomy";
import { toFa } from "@/lib/format";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

// رندر blocking با params (توصیه Next 16 برای مسیرهای [slug])
export const instant = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: cat.title,
    description: cat.description,
    alternates: { canonical: `/category/${cat.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();

  const items = byCategory(slug);
  const relatedCats = categories.filter((c) => c.slug !== slug).slice(0, 5);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "خانه", item: site.url },
      { "@type": "ListItem", position: 2, name: "محصولات", item: `${site.url}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: cat.title,
        item: `${site.url}/category/${cat.slug}`,
      },
    ],
  };

  return (
    <div className="pb-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* category hero */}
      <div className="mt-4 flex items-center gap-4 overflow-hidden rounded-2xl border border-line bg-gradient-to-l from-primary-50 to-white p-4 md:p-5">
        <span className="hidden size-24 shrink-0 overflow-hidden rounded-2xl border border-line bg-white sm:block md:size-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cat.image}
            alt={cat.title}
            className="h-full w-full object-contain p-2"
          />
        </span>
        <div className="min-w-0">
          <h1 className="text-lg font-black md:text-xl">{cat.title}</h1>
          <p className="mt-1 text-xs leading-6 text-muted md:text-[13px]">
            {cat.description}
          </p>
          <p className="mt-1.5 text-[11px] font-bold text-primary-600">
            {toFa(items.length)} محصول در این دسته
          </p>
        </div>
      </div>

      <ProductListing
        items={items}
        title={`محصولات ${cat.title}`}
        breadcrumb={[
          { label: "دسته‌بندی‌ها", href: "/products" },
          { label: cat.title },
        ]}
      />

      {/* دسته‌های مرتبط */}
      <section className="mt-4 rounded-2xl border border-line bg-white p-4">
        <h2 className="mb-3 text-sm font-black">دسته‌بندی‌های دیگر</h2>
        <div className="flex flex-wrap gap-2">
          {relatedCats.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="rounded-lg border border-line bg-page px-3 py-2 text-[12px] font-bold text-ink-soft transition hover:border-primary-300 hover:text-primary-600"
            >
              {c.title}
            </Link>
          ))}
          <Link
            href="/products"
            className="rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-[12px] font-black text-primary-700 transition hover:bg-primary-100"
          >
            همه محصولات ({toFa(products.length)})
          </Link>
        </div>
      </section>
    </div>
  );
}
