import { BadgePoundSterling, CheckCircle2, ChevronDown, PiggyBank } from "lucide-react";
import type { QuoteTools } from "@/lib/quote-agent";
import { gbp } from "@/lib/pricing";
import { Terminal } from "./terminal";

type QuoteOutput = QuoteTools["generateQuote"]["output"];
type EnquiryOutput = QuoteTools["submitEnquiry"]["output"];

export function QuoteCard({ quote }: { quote: QuoteOutput }) {
  const deviceLines = quote.devices;
  return (
    <div className="ml-10 overflow-hidden rounded-3xl bg-white shadow-lg shadow-navy/5 ring-1 ring-line animate-rise">
      <div className="relative bg-navy p-5 text-white overflow-hidden">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan/30 blur-2xl" />
        <p className="relative text-xs font-semibold uppercase tracking-wider text-sky">Your estimated quote</p>
        <p className="relative mt-1 font-display text-5xl font-bold">
          {gbp(quote.monthlyTotal, 0)}
          <span className="text-lg font-medium text-white/60"> /month</span>
        </p>
        <p className="relative mt-1 text-sm text-white/65">
          {(quote.effectiveRate * 100).toFixed(2)}% of card takings · ~{quote.monthlyTransactions.toLocaleString("en-GB")}{" "}
          payments/mo
        </p>
      </div>

      {(quote.estimatedMonthlySaving || quote.exitFeeContribution > 0) && (
        <div className="grid gap-2 p-4 pb-0">
          {quote.estimatedMonthlySaving ? (
            <div className="flex items-center gap-3 rounded-2xl bg-mint/15 px-4 py-3">
              <PiggyBank className="h-5 w-5 text-[#0d7f50]" />
              <p className="text-sm text-ink">
                Save about <strong>{gbp(quote.estimatedMonthlySaving * 12, 0)} a year</strong> vs your current provider
              </p>
            </div>
          ) : null}
          {quote.exitFeeContribution > 0 && (
            <div className="flex items-center gap-3 rounded-2xl bg-cyan-50 px-4 py-3">
              <BadgePoundSterling className="h-5 w-5 text-navy" />
              <p className="text-sm text-ink">
                Up to <strong>{gbp(quote.exitFeeContribution, 0)}</strong> towards your exit fees
              </p>
            </div>
          )}
        </div>
      )}

      {deviceLines.length > 0 && (
        <div className="px-4 pt-4 flex gap-3 overflow-x-auto no-scrollbar">
          {deviceLines.map((d) => (
            <div key={d.id} className="flex shrink-0 items-center gap-3 rounded-2xl bg-sand pr-4">
              <div className="h-20 w-16 overflow-hidden flex items-center justify-center">
                <Terminal kind={d.id} className="scale-[0.38]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">
                  {d.quantity} × {d.name}
                </p>
                <p className="text-xs text-muted">{d.monthly === 0 ? "Free" : `£${d.monthly}/mo each`}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <details className="group px-5 py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-navy">
          See the breakdown
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="mt-3 space-y-2.5 text-sm">
          {quote.lines.map((l) => (
            <div key={l.label} className="flex justify-between gap-4">
              <span className="text-muted">
                {l.label}
                {l.detail && <span className="text-muted/60"> · {l.detail}</span>}
              </span>
              <span className="font-medium tabular-nums text-ink">{gbp(l.monthly)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-line pt-2.5 font-semibold text-navy">
            <span>Total per month</span>
            <span className="tabular-nums">{gbp(quote.monthlyTotal)}</span>
          </div>
        </div>
      </details>

      <div className="border-t border-line px-5 py-3 text-xs text-muted space-y-1">
        {quote.assumptions.length > 0 && <p>Assumed: {quote.assumptions.join("; ")}.</p>}
        <p>
          Estimate based on {gbp(quote.annualCardTurnover, 0)}/yr card turnover ({quote.bandLabel} band). Excludes VAT. Valid{" "}
          {quote.validFor}, subject to eligibility.
        </p>
      </div>
    </div>
  );
}

export function ConfirmationCard({ result }: { result: EnquiryOutput }) {
  return (
    <div className="ml-10 rounded-3xl bg-white p-5 shadow-lg shadow-navy/5 ring-1 ring-mint/40 animate-rise">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-mint/20">
          <CheckCircle2 className="h-6 w-6 text-[#0d7f50]" />
        </span>
        <div>
          <p className="font-display text-xl font-bold text-navy">You’re all set</p>
          <p className="text-sm text-muted">
            Reference <span className="font-mono font-semibold text-ink">{result.reference}</span>
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink">
        Our {result.team} team will be in touch <strong>{result.callbackWindow.toLowerCase()}</strong>.
      </p>
      <ol className="mt-4 space-y-2.5">
        {result.nextSteps.map((s, i) => (
          <li key={s} className="flex gap-3 text-sm">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan-50 text-xs font-bold text-navy">
              {i + 1}
            </span>
            <span className="text-ink">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
