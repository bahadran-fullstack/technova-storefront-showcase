import Link from "next/link";
import { ChevronLeft, type LucideIcon } from "lucide-react";

type Props = {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  href?: string;
  hrefLabel?: string;
  accent?: boolean;
};

export function SectionHeader({
  title,
  subtitle,
  icon: Icon,
  href,
  hrefLabel = "مشاهده همه",
  accent = false,
}: Props) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <h2
          className={`section-title flex items-center gap-2 ${accent ? "text-accent-dark" : "text-ink"}`}
        >
          {Icon && (
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-lg ${
                accent
                  ? "bg-accent/15 text-accent-dark"
                  : "bg-primary-50 text-primary-600"
              }`}
            >
              <Icon size={17} strokeWidth={2.2} />
            </span>
          )}
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="group flex shrink-0 items-center gap-1 rounded-lg border border-line bg-white px-3 py-1.5 text-[12px] font-bold text-ink-soft transition hover:border-primary-300 hover:text-primary-600"
        >
          {hrefLabel}
          <ChevronLeft
            size={14}
            className="transition-transform group-hover:-translate-x-0.5"
          />
        </Link>
      )}
    </div>
  );
}
