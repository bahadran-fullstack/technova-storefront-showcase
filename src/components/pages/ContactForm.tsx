"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useStore } from "@/lib/store";

const subjects = ["پیگیری سفارش", "شرایط خرید اقساطی", "گارانتی و مرجوعی", "پیشنهاد همکاری", "سایر"];

export function ContactForm() {
  const { pushToast } = useStore();
  const [form, setForm] = useState({ name: "", email: "", subject: subjects[0], message: "" });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || form.message.trim().length < 10) {
      pushToast("error", "اطلاعات کامل نیست", "نام، ایمیل معتبر و پیام (حداقل ۱۰ حرف) را وارد کنید.");
      return;
    }
    pushToast("success", "پیام شما ثبت شد", "این فرم نمایشی است؛ پیامی به سرور ارسال نمی‌شود.");
    setForm({ name: "", email: "", subject: subjects[0], message: "" });
  };

  return (
    <form onSubmit={submit} className="space-y-3.5">
      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-black text-ink">نام و نام خانوادگی</span>
          <input
            value={form.name}
            onChange={set("name")}
            className="h-11 w-full rounded-xl border border-line bg-page px-3.5 text-[13px] outline-none transition focus:border-primary-300 focus:bg-white"
            placeholder="مثال: علی رضایی"
            aria-label="نام و نام خانوادگی"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-black text-ink">ایمیل</span>
          <input
            value={form.email}
            onChange={set("email")}
            type="email"
            dir="ltr"
            className="h-11 w-full rounded-xl border border-line bg-page px-3.5 text-start text-[13px] outline-none transition focus:border-primary-300 focus:bg-white"
            placeholder="you@example.com"
            aria-label="ایمیل"
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-[12px] font-black text-ink">موضوع</span>
        <select
          value={form.subject}
          onChange={set("subject")}
          className="h-11 w-full rounded-xl border border-line bg-page px-3.5 text-[13px] outline-none transition focus:border-primary-300 focus:bg-white"
          aria-label="موضوع پیام"
        >
          {subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[12px] font-black text-ink">متن پیام</span>
        <textarea
          value={form.message}
          onChange={set("message")}
          rows={5}
          className="w-full rounded-xl border border-line bg-page px-3.5 py-3 text-[13px] leading-7 outline-none transition focus:border-primary-300 focus:bg-white"
          placeholder="پیام خود را بنویسید..."
          aria-label="متن پیام"
        />
      </label>
      <button
        type="submit"
        className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-600 px-7 text-[13px] font-black text-white transition hover:bg-primary-700"
      >
        <Send size={15} />
        ارسال پیام
      </button>
      <p className="text-[11px] leading-6 text-muted">
        این فرم بخشی از نمونه‌کار است؛ هیچ پیامی به سرور ارسال یا ذخیره نمی‌شود.
      </p>
    </form>
  );
}
