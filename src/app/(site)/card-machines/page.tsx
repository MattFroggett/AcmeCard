import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { DEVICES, type DeviceId } from "@/lib/pricing";
import { Terminal } from "@/components/terminal";
import { ButtonLink, Eyebrow, QuoteCta, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Card machines" };

const ORDER: DeviceId[] = ["portable", "countertop", "pos", "pocket", "tap"];

export default function CardMachines() {
  return (
    <>
      <section className="bg-cyan-50 px-4 md:px-6 pt-12 pb-16 sm:pt-20">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <Eyebrow>Card machines</Eyebrow>
            <h1 className="font-display mt-5 text-[44px] leading-[0.98] sm:text-7xl font-extrabold text-navy text-balance">
              A card machine for every counter, table and van.
            </h1>
            <p className="mt-5 text-lg text-muted max-w-lg">
              Delivered next working day, pre-configured and ready to take payments the moment you switch it on.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <ButtonLink href="/quote?q=Help%20me%20choose%20a%20card%20machine">
                Help me choose <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/pricing" variant="ghost">
                See pricing
              </ButtonLink>
            </div>
          </div>
          <div className="flex items-end justify-center gap-4 sm:gap-8 h-[300px] sm:h-[380px]">
            <Terminal kind="pocket" className="scale-90 hidden sm:block" />
            <Terminal kind="portable" />
            <Terminal kind="countertop" className="scale-90" />
          </div>
        </div>
      </section>

      <section className="px-4 md:px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Compare the range" body="All machines include contactless, Apple Pay, Google Pay and chip & PIN." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ORDER.map((id) => {
              const d = DEVICES[id];
              return (
                <article
                  key={id}
                  id={id}
                  className="scroll-mt-24 rounded-[28px] border border-line p-6 flex flex-col hover:shadow-xl transition-shadow"
                >
                  <div className="h-60 rounded-2xl bg-sand flex items-center justify-center overflow-hidden">
                    <Terminal kind={id} className="scale-[0.8]" />
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-navy">{d.name}</h3>
                      <p className="text-muted">{d.tagline}</p>
                    </div>
                    <p className="text-right">
                      <span className="font-display text-2xl font-bold text-navy">
                        {d.monthly === 0 ? "Free" : `£${d.monthly}`}
                      </span>
                      {d.monthly > 0 && <span className="block text-xs text-muted">per month + VAT</span>}
                    </p>
                  </div>
                  <p className="mt-4 text-sm font-medium text-ink">Best for: {d.bestFor}</p>
                  <ul className="mt-3 space-y-2 text-sm text-muted flex-1">
                    {d.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <Check className="h-4 w-4 mt-0.5 text-cyan shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={`/quote?q=${encodeURIComponent(`I'm interested in the ${d.name}`)}`}
                    variant="ghost"
                    className="mt-6"
                  >
                    Get a quote
                  </ButtonLink>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-6 pb-8">
        <div className="mx-auto max-w-7xl grid gap-4 md:grid-cols-3">
          {[
            ["Next-day delivery", "Order by 5pm, taking payments tomorrow."],
            ["30-day rolling contracts", "On Pocket and Tap to Pay. Cancel any time."],
            ["Free replacements", "Faulty machine? We swap it next working day."],
          ].map(([t, b]) => (
            <div key={t} className="rounded-3xl bg-navy p-7 text-white">
              <h3 className="font-display text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-white/65">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <QuoteCta title="Not sure which machine you need?" body="Tell our assistant how you trade and it'll recommend the right setup, with a price." />
    </>
  );
}
