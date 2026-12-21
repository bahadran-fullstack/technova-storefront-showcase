import { CreditCard, Headphones, ShieldCheck, Truck } from "lucide-react";
import { usps } from "@/data/site";

const icons = {
  truck: Truck,
  shield: ShieldCheck,
  creditCard: CreditCard,
  headphones: Headphones,
} as const;

export function FeatureStrip() {
  return (
    <section
      aria-label="مزایای خرید"
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {usps.map((u) => {
        const Icon = icons[u.icon];
        return (
          <div
            key={u.title}
            className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-3.5 transition hover:border-primary-200 hover:shadow-card md:gap-3.5 md:px-4"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600 md:size-11">
              <Icon size={20} strokeWidth={1.9} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-black text-ink md:text-[13px]">
                {u.title}
              </span>
              <span className="mt-0.5 block truncate text-[11px] text-muted">
                {u.desc}
              </span>
            </span>
          </div>
        );
      })}
    </section>
  );
}
