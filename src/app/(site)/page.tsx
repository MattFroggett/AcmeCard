import Link from "next/link";
import {
  ArrowRight,
  BadgePoundSterling,
  BarChart3,
  Clock,
  Globe,
  Headphones,
  ShieldCheck,
  Smartphone,
  Store,
  Utensils,
  Briefcase,
  Zap,
  Check,
} from "lucide-react";
import { HeroAsk } from "@/components/hero-ask";
import { Terminal } from "@/components/terminal";
import { ButtonLink, Eyebrow, QuoteCta, SectionHeading } from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan/30 blur-3xl" />
        <div className="absolute right-0 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-[#0077b6]/50 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
          <div className="animate-rise">
            <Eyebrow tone="light">Accepting payments</Eyebrow>
            <h1 className="font-display mt-5 text-[44px] leading-[0.98] sm:text-7xl font-extrabold text-white text-balance">
              Get paid faster. <span className="text-cyan">Pay less</span> to do it.
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-white/75 max-w-xl leading-relaxed">
              Card machines and online payments with next-day settlement, transparent pricing, and up to{" "}
              <strong className="text-white">£1,000 towards exit fees</strong> when you switch.
            </p>
            <div className="mt-8">
              <HeroAsk />
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-mint" /> No statement needed
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-mint" /> Quote in ~2 minutes
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-mint" /> No credit check to quote
              </span>
            </div>
          </div>

          <div className="relative h-[340px] sm:h-[440px]">
            <div className="absolute left-1/2 top-1/2 -translate-x-[85%] -translate-y-[45%] rotate-[-8deg]">
              <Terminal kind="portable" />
            </div>
            <div className="absolute left-1/2 top-1/2 translate-x-[5%] -translate-y-[60%] rotate-[6deg]">
              <Terminal kind="tap" />
            </div>
            <div className="absolute left-[6%] bottom-4 sm:bottom-10 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-xl">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Settled tomorrow</p>
              <p className="font-display text-2xl font-bold text-navy">£4,218.60</p>
            </div>
            <div className="absolute right-[4%] top-6 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-xl flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-mint/20 text-[#109e63]">
                <Zap className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Payment approved</p>
                <p className="text-sm font-semibold text-navy">in 1.2 seconds</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6">
          {[
            ["99.99%", "authorisation availability"],
            ["Next day", "settlement, 7 days a week"],
            ["400k+", "UK businesses trust us"],
            ["24/7", "UK-based support"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="font-display text-3xl sm:text-4xl font-bold text-navy">{k}</p>
              <p className="mt-1 text-sm text-muted">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="px-4 md:px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="One provider, every way to pay"
            title="Everything you need to take payments"
            body="In store, at the table, online or over the phone. One account, one dashboard, one bill."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <ProductCard
              href="/card-machines"
              icon={<Store className="h-5 w-5" />}
              title="Card machines"
              body="Portable, countertop and all-in-one POS. Ready to go out of the box."
              from="From £9/mo"
              visual={<Terminal kind="countertop" className="scale-[0.8]" />}
              tone="bg-cyan-50"
            />
            <ProductCard
              href="/online-payments"
              icon={<Globe className="h-5 w-5" />}
              title="Online payments"
              body="Checkout, pay by link and subscriptions with built-in fraud screening."
              from="From £20/mo"
              visual={<CheckoutMock />}
              tone="bg-sand"
            />
            <ProductCard
              href="/card-machines#tap"
              icon={<Smartphone className="h-5 w-5" />}
              title="Tap to Pay"
              body="Turn your phone into a card machine. No hardware, live in minutes."
              from="Free to set up"
              visual={<Terminal kind="tap" className="scale-[0.75]" />}
              tone="bg-[#eaf8f1]"
            />
          </div>
        </div>
      </section>

      {/* Benefits on dark */}
      <section className="px-4 md:px-6">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-navy-950 px-6 py-16 sm:px-14 sm:py-20">
          <SectionHeading
            tone="light"
            eyebrow="Why AcmeCard"
            title="Built for the way you actually run your business"
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [Clock, "Next-day settlement", "Money in your account the next day, including weekends."],
              [ShieldCheck, "Fraud fighting", "Fraud-to-sales ratio better than the market average, with 3DS built in."],
              [BarChart3, "Real-time insights", "See sales, refunds and busiest hours live in the app."],
              [BadgePoundSterling, "Fair, clear pricing", "One simple rate card. No hidden PCI or minimum monthly fees."],
              [Zap, "Seconds to pay", "Payments approved in around a second on connected readers."],
              [Headphones, "Real people, 24/7", "UK-based experts for chargebacks, set-up and everything else."],
            ].map(([Icon, t, b]) => {
              const I = Icon as typeof Clock;
              return (
                <div key={t as string} className="bg-navy-950 p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan/15 text-cyan">
                    <I className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">{t as string}</h3>
                  <p className="mt-2 text-white/60 leading-relaxed">{b as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="px-4 md:px-6 py-20">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <SectionHeading
              eyebrow="Pricing"
              title="See what you'd pay. Before you talk to anyone."
              body="Transaction fees from 0.42% on debit cards. Move the sliders on our pricing page or let our assistant build a plan around your numbers."
            />
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <ButtonLink href="/pricing">
                Calculate my costs <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/quote" variant="ghost">
                Ask the assistant
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-[28px] border border-line p-6 sm:p-8 shadow-sm">
            <p className="text-sm font-semibold text-muted">Example: £50 sale</p>
            <div className="mt-4 divide-y divide-line">
              {[
                ["In person, debit card", "0.69% + 3p", "£0.38"],
                ["In person, credit card", "1.39% + 3p", "£0.73"],
                ["Online, debit card", "0.94% + 3p", "£0.50"],
              ].map(([a, b, c]) => (
                <div key={a} className="flex items-center justify-between py-4">
                  <div>
                    <p className="font-medium text-ink">{a}</p>
                    <p className="text-sm text-muted">{b}</p>
                  </div>
                  <p className="font-display text-2xl font-bold text-navy">{c}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">Illustrative rates for businesses under £240k card turnover.</p>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-sand px-4 md:px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Industries" title="Made for businesses like yours" />
          <div className="mt-10 -mx-4 px-4 flex gap-4 overflow-x-auto no-scrollbar snap-x md:grid md:grid-cols-3 md:mx-0 md:px-0">
            {[
              ["hospitality", Utensils, "Hospitality", "Table service, split bills and tips that land with your team."],
              ["retail", Store, "Retail", "Fast countertop payments that plug into your till and stock."],
              ["professional-services", Briefcase, "Professional services", "Invoices, deposits and pay by link for appointments."],
            ].map(([slug, Icon, t, b]) => {
              const I = Icon as typeof Store;
              return (
                <Link
                  key={slug as string}
                  href={`/industries/${slug}`}
                  className="group snap-start shrink-0 w-[80%] md:w-auto rounded-[28px] bg-white p-7 transition-shadow hover:shadow-xl"
                >
                  <I className="h-7 w-7 text-cyan" />
                  <h3 className="mt-10 font-display text-2xl font-bold text-navy">{t as string}</h3>
                  <p className="mt-2 text-muted">{b as string}</p>
                  <span className="mt-6 inline-flex items-center gap-1 font-semibold text-navy">
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-4 md:px-6 py-20">
        <figure className="mx-auto max-w-4xl text-center">
          <blockquote className="font-display text-3xl sm:text-5xl font-semibold leading-tight text-navy text-balance">
            “We switched in a week, they covered our exit fee, and our card costs dropped by a third.”
          </blockquote>
          <figcaption className="mt-6 text-muted">
            <span className="font-semibold text-ink">Priya Shah</span> · Owner, Northern Grind Coffee (3 sites)
          </figcaption>
        </figure>
      </section>

      <QuoteCta />
    </>
  );
}

function ProductCard({
  href,
  icon,
  title,
  body,
  from,
  visual,
  tone,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  body: string;
  from: string;
  visual: React.ReactNode;
  tone: string;
}) {
  return (
    <Link href={href} className={`group relative overflow-hidden rounded-[28px] ${tone} p-7 flex flex-col`}>
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-navy">{icon}</span>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy">{from}</span>
      </div>
      <div className="h-56 flex items-center justify-center">{visual}</div>
      <h3 className="font-display text-2xl font-bold text-navy">{title}</h3>
      <p className="mt-2 text-muted">{body}</p>
      <span className="mt-5 inline-flex items-center gap-1 font-semibold text-navy">
        Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function CheckoutMock() {
  return (
    <div className="w-56 rounded-2xl bg-white p-4 shadow-xl shadow-navy/10 text-left">
      <p className="text-[11px] font-semibold text-muted">Checkout</p>
      <p className="font-display text-xl font-bold text-navy">£64.00</p>
      <div className="mt-3 space-y-2">
        <div className="h-9 rounded-lg bg-ink text-white text-xs font-semibold grid place-items-center">Pay with wallet</div>
        <div className="h-8 rounded-lg border border-line" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-8 rounded-lg border border-line" />
          <div className="h-8 rounded-lg border border-line" />
        </div>
        <div className="h-9 rounded-lg bg-cyan text-navy-950 text-xs font-semibold grid place-items-center">Pay £64.00</div>
      </div>
    </div>
  );
}
