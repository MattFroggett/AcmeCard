import type { Metadata } from "next";
import { ArrowRight, Link2, Repeat, ShieldCheck, ShoppingCart, Phone, Plug } from "lucide-react";
import { ButtonLink, Eyebrow, QuoteCta, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Online payments" };

export default function OnlinePayments() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 px-4 md:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-cyan/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Eyebrow tone="light">Online payments</Eyebrow>
            <h1 className="font-display mt-5 text-[44px] leading-[0.98] sm:text-7xl font-extrabold text-white text-balance">
              Checkout that converts. Fraud that doesn’t.
            </h1>
            <p className="mt-5 text-lg text-white/70 max-w-lg">
              A hosted checkout, pay by link and recurring billing, with fraud screening built in and one view of
              online and in-store sales.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <ButtonLink href="/quote?q=I%20want%20to%20take%20payments%20online" variant="cyan">
                Get a quote <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="#features" variant="outline-light">
                See features
              </ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="rounded-[28px] bg-white p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-bold text-navy">Order #48213</p>
                <span className="rounded-full bg-mint/20 px-2.5 py-1 text-xs font-semibold text-[#0d7f50]">Low risk</span>
              </div>
              <div className="mt-5 space-y-3">
                <div className="h-12 rounded-xl bg-ink text-white text-sm font-semibold grid place-items-center">
                  Pay with wallet
                </div>
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="h-px flex-1 bg-line" /> or pay by card <span className="h-px flex-1 bg-line" />
                </div>
                <div className="h-12 rounded-xl border border-line px-4 flex items-center text-sm text-muted">
                  4242 4242 4242 4242
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-12 rounded-xl border border-line px-4 flex items-center text-sm text-muted">12 / 28</div>
                  <div className="h-12 rounded-xl border border-line px-4 flex items-center text-sm text-muted">•••</div>
                </div>
                <div className="h-12 rounded-xl bg-cyan text-navy-950 font-semibold grid place-items-center">Pay £129.00</div>
              </div>
            </div>
            <div className="absolute -left-4 -bottom-6 rounded-2xl bg-white px-4 py-3 shadow-xl text-sm">
              <p className="text-muted text-xs">Conversion this week</p>
              <p className="font-display text-xl font-bold text-navy">
                +4.2% <span className="text-mint text-sm">▲</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="px-4 md:px-6 py-20 scroll-mt-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Every way to get paid when you're not face to face" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [ShoppingCart, "Hosted checkout", "Drop-in, mobile-first checkout with wallets and saved cards."],
              [Link2, "Pay by link", "Send a secure link by text, email or WhatsApp. Paid in seconds."],
              [Phone, "Virtual terminal", "Take card payments over the phone from any browser."],
              [Repeat, "Subscriptions", "Recurring billing and card-on-file for memberships and retainers."],
              [ShieldCheck, "Fraud screening", "Machine-learning risk scoring and 3DS2 on every transaction."],
              [Plug, "Plugins and APIs", "Shopify, WooCommerce, Magento, or build with our REST API."],
            ].map(([Icon, t, b]) => {
              const I = Icon as typeof Link2;
              return (
                <div key={t as string} className="rounded-[28px] bg-sand p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-navy">
                    <I className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy">{t as string}</h3>
                  <p className="mt-2 text-muted">{b as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-6 pb-4">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-line p-8 sm:p-12 grid md:grid-cols-3 gap-8">
          {[
            ["0.94%", "online debit card rate, from"],
            ["£20/mo", "gateway, all features included"],
            ["< 1 day", "to go live with a plugin"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="font-display text-5xl font-bold text-navy">{k}</p>
              <p className="mt-1 text-muted">{v}</p>
            </div>
          ))}
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
