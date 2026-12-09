import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Terminal } from "@/components/terminal";
import { ButtonLink, Eyebrow, QuoteCta } from "@/components/ui";
import type { DeviceId } from "@/lib/pricing";

const INDUSTRIES: Record<
  string,
  { name: string; title: string; body: string; device: DeviceId; points: string[]; stat: [string, string]; prompt: string }
> = {
  hospitality: {
    name: "Hospitality",
    title: "Turn tables faster. Keep every tip.",
    body: "Pay-at-table, split bills and tipping that goes straight to your team. Built for restaurants, pubs, cafés and hotels.",
    device: "portable",
    points: ["Split bills by item or amount", "Tips reported per staff member", "Pre-auth for tabs and rooms", "Works with leading EPOS"],
    stat: ["32%", "faster table turns with pay-at-table"],
    prompt: "I run a hospitality business",
  },
  retail: {
    name: "Retail",
    title: "Shorter queues. Smarter tills.",
    body: "Countertop and all-in-one POS that keep up on your busiest Saturday, with stock and sales in one place.",
    device: "countertop",
    points: ["Integrates with your till", "Stock and barcode scanning on POS", "Click & collect and online in one view", "Next-day settlement"],
    stat: ["1.2s", "average approval time in store"],
    prompt: "I run a retail shop",
  },
  "professional-services": {
    name: "Professional services",
    title: "Get paid on time, without chasing.",
    body: "Deposits, invoices and pay by link for clinics, salons, agencies and trades.",
    device: "pocket",
    points: ["Pay by link over text or email", "Card-on-file for repeat clients", "Take deposits for bookings", "Invoices with a pay button"],
    stat: ["3x", "faster payment with pay by link vs invoice"],
    prompt: "I run a professional services business",
  },
};

export function generateStaticParams() {
  return Object.keys(INDUSTRIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: INDUSTRIES[slug]?.name ?? "Industries" };
}

export default async function Industry({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = INDUSTRIES[slug];
  if (!ind) notFound();

  return (
    <>
      <div className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 md:px-6 flex gap-2 overflow-x-auto no-scrollbar py-3">
          {Object.entries(INDUSTRIES).map(([s, i]) => (
            <Link
              key={s}
              href={`/industries/${s}`}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium ${
                s === slug ? "bg-navy text-white" : "bg-sand text-ink hover:bg-cyan-50"
              }`}
            >
              {i.name}
            </Link>
          ))}
        </div>
      </div>
      <section className="px-4 md:px-6 pt-12 pb-16 sm:pt-20">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Eyebrow>{ind.name}</Eyebrow>
            <h1 className="font-display mt-5 text-[44px] leading-[0.98] sm:text-7xl font-extrabold text-navy text-balance">
              {ind.title}
            </h1>
            <p className="mt-5 text-lg text-muted max-w-lg">{ind.body}</p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {ind.points.map((p) => (
                <li key={p} className="flex gap-2 text-ink">
                  <Check className="h-5 w-5 text-cyan shrink-0" /> {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <ButtonLink href={`/quote?q=${encodeURIComponent(ind.prompt)}`}>
                Get a {ind.name.toLowerCase()} quote <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/card-machines" variant="ghost">
                See card machines
              </ButtonLink>
            </div>
          </div>
          <div className="relative rounded-[32px] bg-cyan-50 h-[380px] sm:h-[460px] flex items-center justify-center">
            <Terminal kind={ind.device} />
            <div className="absolute left-5 bottom-5 rounded-2xl bg-white px-5 py-4 shadow-xl max-w-[220px]">
              <p className="font-display text-3xl font-bold text-navy">{ind.stat[0]}</p>
              <p className="text-sm text-muted">{ind.stat[1]}</p>
            </div>
          </div>
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
