"use client";

import { useState } from "react";
import { ArrowRight, Lock } from "lucide-react";

type Output = {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  bestTime?: string;
  cancelled?: boolean;
  note?: string;
};

const TIMES = ["As soon as possible", "This afternoon", "Tomorrow morning", "Tomorrow afternoon"];

export function ContactForm({
  headline,
  purpose,
  prefill,
  onSubmit,
}: {
  headline: string;
  purpose: "callback" | "apply" | "corporate";
  prefill?: { name?: string; businessName?: string; email?: string; phone?: string };
  onSubmit: (o: Output) => void;
}) {
  const [v, setV] = useState({
    name: prefill?.name ?? "",
    businessName: prefill?.businessName ?? "",
    phone: prefill?.phone ?? "",
    email: prefill?.email ?? "",
  });
  const [bestTime, setBestTime] = useState(TIMES[0]);
  const [err, setErr] = useState<string>();

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  return (
    <form
      className="ml-10 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-cyan/30 animate-rise"
      onSubmit={(e) => {
        e.preventDefault();
        if (!v.name.trim()) return setErr("Please add your name.");
        if (!v.phone.trim() && !v.email.trim()) return setErr("Add a phone number or email so we can reach you.");
        if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) return setErr("That email doesn’t look right.");
        onSubmit({ ...v, bestTime: purpose === "apply" ? undefined : bestTime });
      }}
    >
      <p className="font-display text-xl font-bold text-navy">{headline}</p>
      <p className="mt-1 text-sm text-muted">
        {purpose === "corporate"
          ? "A relationship manager will be in touch."
          : purpose === "apply"
            ? "We'll send you a link to finish your application."
            : "A payments specialist will call you."}
      </p>
      <div className="mt-4 grid gap-2.5">
        <Field label="Your name" value={v.name} onChange={set("name")} autoComplete="name" />
        <Field label="Business name" value={v.businessName} onChange={set("businessName")} autoComplete="organization" />
        <Field label="Mobile" value={v.phone} onChange={set("phone")} type="tel" autoComplete="tel" inputMode="tel" />
        <Field label="Email" value={v.email} onChange={set("email")} type="email" autoComplete="email" inputMode="email" />
      </div>
      {purpose !== "apply" && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Best time to call</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {TIMES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setBestTime(t)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                  bestTime === t ? "bg-navy text-white" : "bg-sand text-ink"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}
      {err && <p className="mt-3 text-sm text-red-700">{err}</p>}
      <button
        type="submit"
        className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy py-3.5 font-semibold text-white"
      >
        {purpose === "apply" ? "Send my application link" : "Request my callback"} <ArrowRight className="h-4 w-4" />
      </button>
      <div className="mt-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-xs text-muted">
          <Lock className="h-3 w-3" /> We’ll only use this about your quote
        </span>
        <button type="button" onClick={() => onSubmit({ cancelled: true })} className="text-sm font-medium text-muted">
          Not now
        </button>
      </div>
    </form>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <input
        {...props}
        placeholder={label}
        className="w-full rounded-2xl bg-[#f1f3f5] px-4 py-3 text-[16px] outline-none focus:ring-2 focus:ring-cyan/40"
      />
    </label>
  );
}
