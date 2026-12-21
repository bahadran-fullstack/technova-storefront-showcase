"use client";

import { useEffect, useState } from "react";

function msToMidnight(): number {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return end.getTime() - now.getTime();
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

/** شمارنده معکوس تا پایان امروز (ساعت، دقیقه، ثانیه) */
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
    <div
      className="flex items-center gap-1.5"
      aria-label="زمان باقی‌مانده پیشنهادها"
    >
      {cells.map(([val, label]) => (
        <div key={label} className="flip-cell">
          <div className="text-lg font-black leading-6 tabular-nums md:text-xl">
            {left === null ? "--" : val}
          </div>
          <div className="text-[9px] font-bold text-slate-400">{label}</div>
        </div>
      ))}
    </div>
  );
}
