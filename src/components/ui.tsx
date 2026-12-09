import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
        tone === "dark" ? "bg-cyan-50 text-navy" : "bg-white/10 text-sky"
      }`}
    >
      {children}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "cyan" | "ghost" | "white" | "outline-light";
  className?: string;
}) {
  const styles = {
    primary: "bg-navy text-white hover:bg-navy-900",
    cyan: "bg-cyan text-navy-950 hover:bg-sky",
    ghost: "bg-transparent text-navy ring-1 ring-inset ring-navy/20 hover:bg-cyan-50",
    white: "bg-white text-navy hover:bg-cyan-50",
    "outline-light": "bg-white/5 text-white ring-1 ring-inset ring-white/25 hover:bg-white/10",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  tone = "dark",
  center,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  tone?: "dark" | "light";
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={`font-display mt-4 text-[34px] leading-[1.05] sm:text-5xl font-bold text-balance ${
          tone === "dark" ? "text-navy" : "text-white"
        }`}
      >
        {title}
      </h2>
      {body && (
        <p className={`mt-4 text-lg leading-relaxed ${tone === "dark" ? "text-muted" : "text-white/70"}`}>{body}</p>
      )}
    </div>
  );
}

export function QuoteCta({ title, body }: { title?: string; body?: string }) {
  return (
    <section className="px-4 md:px-6 py-16">
      <div className="mx-auto max-w-7xl relative overflow-hidden rounded-[32px] bg-navy px-6 py-14 sm:px-14 sm:py-20">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan/40 blur-3xl" />
        <div className="relative max-w-2xl">
          <Eyebrow tone="light">
            <Sparkles className="h-3.5 w-3.5" /> New · AI quote assistant
          </Eyebrow>
          <h2 className="font-display mt-5 text-4xl sm:text-6xl font-bold text-white leading-[1.02] text-balance">
            {title ?? "Your quote in two minutes. Not two weeks."}
          </h2>
          <p className="mt-5 text-lg text-white/70 max-w-xl">
            {body ??
              "Tell us about your business in your own words, or snap a photo of your current statement. We'll do the maths."}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <ButtonLink href="/quote" variant="cyan">
              Start my quote <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="tel:08001234567" variant="outline-light">
              Call 0800 123 4567
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MobileQuoteBar() {
  return (
    <div className="sm:hidden fixed inset-x-0 bottom-0 z-30 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-white via-white/95 to-white/0">
      <Link
        href="/quote"
        className="flex items-center justify-between rounded-full bg-navy pl-5 pr-2 py-2 text-white shadow-xl shadow-navy/30"
      >
        <span className="flex items-center gap-2 text-[15px] font-semibold">
          <Sparkles className="h-4 w-4 text-cyan" /> Get a quote in 2 minutes
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-cyan text-navy-950">
          <ArrowRight className="h-5 w-5" />
        </span>
      </Link>
    </div>
  );
}
