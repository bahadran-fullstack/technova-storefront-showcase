import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, CalendarDays, ArrowRight, ArrowLeft, Tag } from "lucide-react";
import { articles, getArticle, relatedArticles, type ArticleBlock } from "@/data/articles";
import { getProduct } from "@/data/products";
import { site } from "@/data/site";
import { faDate } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

// رندر blocking با params (توصیه Next 16 برای مسیرهای [slug])
export const instant = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.seoTitle,
    description: article.seoDescription,
    keywords: article.tags,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      type: "article",
      publishedTime: article.date,
      images: [{ url: article.image, width: 1600, height: 900, alt: article.imageAlt }],
    },
  };
}

/** رندر متن با لینک‌های داخلی به صورت [متن](/مسیر) */
function renderText(text: string) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    if (m) {
      return (
        <Link key={i} href={m[2]} className="font-bold text-primary-600 hover:underline">
          {m[1]}
        </Link>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.t) {
    case "h2":
      return <h2 className="mt-8 text-base font-black text-ink md:text-lg">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-5 text-[15px] font-black text-ink md:text-[15.5px]">{block.text}</h3>;
    case "p":
      return <p className="mt-3 text-[13.5px] leading-9 text-ink-soft">{renderText(block.text)}</p>;
    case "ul":
      return (
        <ul className="mt-3 list-disc space-y-2 ps-6 text-[13.5px] leading-8 text-ink-soft">
          {block.items.map((it, i) => (
            <li key={i}>{renderText(it)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-3 list-decimal space-y-2 ps-6 text-[13.5px] leading-8 text-ink-soft">
          {block.items.map((it, i) => (
            <li key={i}>{renderText(it)}</li>
          ))}
        </ol>
      );
    case "note":
      return (
        <aside className="mt-5 rounded-xl border-s-4 border-primary-500 bg-primary-50 p-4 text-[13px] leading-8 text-primary-900">
          {renderText(block.text)}
        </aside>
      );
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = relatedArticles(article.slug, 2);
  const relatedProducts = article.relatedProducts
    .map((s) => getProduct(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.seoDescription,
        datePublished: article.date,
        dateModified: article.date,
        inLanguage: "fa",
        image: `${site.url}${article.image}`,
        mainEntityOfPage: `${site.url}/blog/${article.slug}`,
        author: { "@type": "Organization", name: "تک‌نوا" },
        publisher: {
          "@type": "Organization",
          name: "تک‌نوا",
          logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "خانه", item: site.url },
          { "@type": "ListItem", position: 2, name: "مجله", item: `${site.url}/blog` },
          { "@type": "ListItem", position: 3, name: article.title, item: `${site.url}/blog/${article.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* مسیر */}
      <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
        <Link href="/" className="transition hover:text-primary-600">
          خانه
        </Link>
        <span>/</span>
        <Link href="/blog" className="transition hover:text-primary-600">
          مجله
        </Link>
        <span>/</span>
        <span className="font-bold text-ink-soft">{article.categoryLabel}</span>
      </nav>

      <article className="mx-auto mt-4 max-w-3xl">
        {/* هدر مقاله */}
        <header>
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-bold text-muted">
            <span className="rounded-md bg-primary-50 px-2.5 py-1 text-primary-700">
              {article.categoryLabel}
            </span>
            <span className="flex items-center gap-1">
              <CalendarDays size={13} />
              {faDate(new Date(article.date))}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {article.readingMinutes.toLocaleString("fa-IR")} دقیقه مطالعه
            </span>
          </div>
          <h1 className="mt-3 text-lg font-black leading-9 text-ink md:text-2xl md:leading-10">
            {article.title}
          </h1>
          <p className="mt-3 border-s-4 border-accent ps-3.5 text-[13.5px] leading-8 text-muted">
            {article.excerpt}
          </p>
        </header>

        {/* تصویر شاخص */}
        <div className="mt-5 aspect-video overflow-hidden rounded-2xl bg-page">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.image}
            alt={article.imageAlt}
            width={1600}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>

        {/* بدنه */}
        <div className="mt-2">
          {article.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>

        {/* برچسب‌ها */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 text-[12px] font-black text-ink">
            <Tag size={14} className="text-accent" />
            برچسب‌ها:
          </span>
          {article.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-page px-3 py-1.5 text-[11px] font-bold text-ink-soft"
            >
              {t}
            </span>
          ))}
        </div>

        {/* محصولات مرتبط */}
        {relatedProducts.length > 0 && (
          <section className="mt-7 rounded-2xl border border-line bg-white p-5">
            <h2 className="text-[14px] font-black text-ink">محصولات مرتبط این مقاله</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {relatedProducts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/product/${p.slug}`}
                    className="flex items-center gap-3 rounded-xl border border-line p-2.5 transition hover:border-primary-300 hover:bg-primary-50/40"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      width={64}
                      height={64}
                      loading="lazy"
                      className="size-12 shrink-0 object-contain"
                    />
                    <span className="line-clamp-2 text-[12px] font-bold leading-5 text-ink">
                      {p.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* دسته‌های مرتبط */}
        <div className="mt-5 flex flex-wrap gap-2">
          {article.relatedCategories.map((c) => (
            <Link
              key={c}
              href={`/category/${c}`}
              className="rounded-lg bg-primary-600 px-3.5 py-2 text-[12px] font-black text-white transition hover:bg-primary-700"
            >
              مشاهده دسته‌بندی مرتبط
            </Link>
          ))}
        </div>

        {/* مقالات مرتبط */}
        {related.length > 0 && (
          <section className="mt-8">
            <h2 className="text-[15px] font-black text-ink">مقاله‌های مرتبط</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="group overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-card"
                >
                  <div className="aspect-video overflow-hidden bg-page">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={a.image}
                      alt={a.imageAlt}
                      width={800}
                      height={450}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="line-clamp-2 text-[13px] font-black leading-6 text-ink transition group-hover:text-primary-600">
                      {a.title}
                    </p>
                    <span className="mt-2 block text-[11px] text-muted">
                      {faDate(new Date(a.date))}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ناوبری */}
        <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
          <Link
            href="/blog"
            className="flex items-center gap-1.5 text-[12px] font-black text-primary-600 transition hover:underline"
          >
            <ArrowRight size={15} />
            بازگشت به مجله
          </Link>
          <Link
            href="/products"
            className="flex items-center gap-1.5 text-[12px] font-black text-ink-soft transition hover:text-primary-600"
          >
            مشاهده محصولات
            <ArrowLeft size={15} />
          </Link>
        </div>
      </article>
    </div>
  );
}
