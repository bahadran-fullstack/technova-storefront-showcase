import Link from "next/link";
import { Flame, Gift, Timer } from "lucide-react";

/** کارت عمودی کناری (side-ads) برای کنار کاروسل پیشنهادها */
export function SidePromo() {
  return (
    <aside className="sticky top-36 hidden h-full w-56 shrink-0 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-[#111c3f] to-[#1d4ed8] p-5 text-white lg:flex">
      <div>
        <span className="grid size-11 place-items-center rounded-xl bg-white/15">
          <Flame size={22} />
        </span>
        <p className="mt-4 text-lg font-black leading-7">
          حراج شگفت‌انگیز هفته
        </p>
        <p className="mt-2 text-[12px] leading-6 text-white/80">
          روی محصولات منتخب تا ۲۵٪ تخفیف ویژه؛ فقط تا پایان امروز.
        </p>
      </div>
      <ul className="mt-5 space-y-2.5 text-[12px] font-bold">
        <li className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2">
          <Timer size={14} className="text-amber-300" />
          زمان محدود
        </li>
        <li className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2">
          <Gift size={14} className="text-amber-300" />
          هدیه خرید بالای ۵۰ میلیون
        </li>
      </ul>
      <Link
        href="/offers"
        className="mt-5 block rounded-xl bg-white py-2.5 text-center text-[13px] font-black text-primary-700 transition hover:bg-primary-50"
      >
        مشاهده پیشنهادها
      </Link>
    </aside>
  );
}
