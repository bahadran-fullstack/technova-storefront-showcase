"use client";

import { useEffect, useState } from "react";
import { Timer } from "lucide-react";

function msToMidnight(): number {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return end.getTime() - now.getTime();
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

/**
 * کارت مستقل شمارش معکوس «پایان تخفیف‌های امروز» —
 * هماهنگ با کاور «حراج شگفت‌انگیز»؛ ترتیب استاندارد (چپ→راست): ساعت، دقیقه، ثانیه.
 */
export function OfferCountdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setLeft(msToMidnight());
    const raf = window.requestAnimationFrame(sync);
    const t = window.setInterval(sync, 1000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(t);
    };
  }, []);

  const total = left ?? 0;
  const h = Math.floor(total / 3_600_000);
  const m = Math.floor((total % 3_600_000) / 60_000);
  const s = Math.floor((total % 60_000) / 1000);

  const cells: Array<[string, string]> = [
    [pad(h), "ساعت"],
    [pad(m), "دقیقه"],
    [pad(s), "ثانیه"],
  ];

  return (
    <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-[#111c3f] to-[#1d4ed8] p-4 text-white shadow-card">
      <div className="flex items-center gap-2.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/15">
          <Timer size={17} className="text-amber-300" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-black">پایان تخفیف‌های امروز</p>
          <p className="truncate text-[10px] text-white/65">فرصت خرید تا پایان امروز</p>
        </div>
      </div>

      <div
        dir="ltr"
        className="mt-3.5 flex items-stretch gap-2"
        aria-label="زمان باقی‌مانده پیشنهادها"
      >
        {cells.map(([val, label], i) => (
          <div key={label} className="relative flex-1">
            {i > 0 && (
              <span
                aria-hidden
                className="absolute -start-2.5 top-1/2 -translate-y-1/2 text-lg font-black text-white/30"
              >
                :
              </span>
            )}
            <div className="rounded-xl bg-white/10 py-2 text-center backdrop-blur-sm ring-1 ring-white/10">
              <div className="text-xl font-black leading-6 tabular-nums md:text-2xl">
                {left === null ? "--" : val}
              </div>
              <div className="mt-0.5 text-[9px] font-bold text-white/60">{label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
