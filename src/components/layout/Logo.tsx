import Link from "next/link";

/**
 * لوگوی اختصاصی تک‌نوا — ترکیب نوشتاری TechNova با نماد مینیمال نوا (ستاره/دنباله‌دار)
 */
export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const mark = size === "lg" ? 46 : size === "sm" ? 30 : 38;
  const latin =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-xl";
  const fa = size === "lg" ? "text-xs" : "text-[10px]";

  return (
    <Link
      href="/"
      className="group flex shrink-0 items-center gap-2"
      aria-label="تک‌نوا — صفحه اصلی"
    >
      <svg
        width={mark}
        height={mark}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:rotate-[-8deg]"
      >
        <defs>
          <linearGradient id="tn-grad" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stopColor="#3563ff" />
            <stop offset="100%" stopColor="#142c6e" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#tn-grad)" />
        <path
          d="M24 9l3.9 9.4L38 17l-7.4 6.6L33 34l-9-5.6L15 34l2.4-10.4L10 17l10.1 1.4L24 9z"
          fill="#fff"
          opacity="0.95"
        />
        <circle cx="35.5" cy="34.5" r="3.2" fill="#f97316" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`${latin} font-extrabold tracking-tight`}>
          <span className="text-primary-600">Tech</span>
          <span className="text-ink">Nova</span>
        </span>
        <span className={`${fa} mt-1 font-bold text-muted`}>تک‌نُوا</span>
      </span>
    </Link>
  );
}
