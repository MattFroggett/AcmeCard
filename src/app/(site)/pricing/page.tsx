import type { Metadata } from "next";
import { PricingCalculator } from "@/components/pricing-calculator";
import { Eyebrow, QuoteCta, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Pricing" };

export default function Pricing() {
  return (
    <>
      <section className="bg-sand px-4 md:px-6 pt-12 pb-16 sm:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <Eyebrow>Pricing</Eyebrow>
            <h1 className="font-display mt-5 text-[44px] leading-[0.98] sm:text-7xl font-extrabold text-navy text-balance">
              Simple pricing. No surprises on your statement.
            </h1>
            <p className="mt-5 text-lg text-muted max-w-xl">
              Your rate depends on your card turnover. Move the sliders to see an estimate, then get a tailored quote.
            </p>
          </div>
          <div className="mt-10">
            <PricingCalculator />
          </div>
        </div>
      </section>

      <section className="px-4 md:px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Rate card" body="Transaction rates by annual card turnover. All prices exclude VAT." />
          <div className="mt-8 -mx-4 px-4 overflow-x-auto no-scrollbar">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="text-sm text-muted">
                  <th className="py-3 font-medium">Card turnover</th>
                  <th className="py-3 font-medium">Debit</th>
                  <th className="py-3 font-medium">Credit</th>
                  <th className="py-3 font-medium">Business / intl</th>
                  <th className="py-3 font-medium">Per transaction</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-y border-line">
                {[
                  ["Under £240k", "0.69%", "1.39%", "2.05%", "3p"],
                  ["£240k – £750k", "0.55%", "1.19%", "1.89%", "2.5p"],
                  ["£750k – £6.5m", "0.42%", "0.99%", "1.69%", "2p"],
                  ["Over £6.5m", "Bespoke", "Bespoke", "Bespoke", "Bespoke"],
                ].map((row) => (
                  <tr key={row[0]} className="text-ink">
                    {row.map((c, i) => (
                      <td key={i} className={`py-4 ${i === 0 ? "font-semibold text-navy" : ""}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted">Online and phone payments: +0.25%. No PCI fees, no minimum monthly charge.</p>
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
