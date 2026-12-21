import Link from "next/link";
import { site } from "@/data/site";

type Crumb = { label: string; href?: string };

/** هدر مشترک صفحات محتوایی: مسیر (Breadcrumb) + عنوان H1 + توضیح */
export function PageHeader({
  title,
  subtitle,
  crumbs = [],
}: {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}) {
  const crumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${site.url}${c.href}` } : {}),
    })),
  };

  return (
    <div className="rounded-2xl border border-line bg-white p-5 md:p-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsJsonLd) }}
      />
      <nav
        aria-label="مسیر صفحه"
        className="mb-3 flex flex-wrap items-center gap-1.5 text-[11px] text-muted"
      >
        <Link href="/" className="transition hover:text-primary-600">
          خانه
        </Link>
        {crumbs.map((c) => (
          <span key={c.label} className="flex items-center gap-1.5">
            <span>/</span>
            {c.href ? (
              <Link href={c.href} className="transition hover:text-primary-600">
                {c.label}
              </Link>
            ) : (
              <span className="font-bold text-ink-soft">{c.label}</span>
            )}
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <span>/</span>
          <span className="font-bold text-ink-soft">{title}</span>
        </span>
      </nav>
      <h1 className="text-lg font-black md:text-xl">{title}</h1>
      {subtitle && (
        <p className="mt-2 max-w-3xl text-xs leading-7 text-muted md:text-[13px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** بلوک محتوایی ساده با H2 */
export function ContentSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 md:p-6">
      <h2 className="text-[15px] font-black text-ink md:text-base">{title}</h2>
      <div className="mt-3 space-y-3 text-[13px] leading-8 text-ink-soft">
        {children}
      </div>
    </section>
  );
}
