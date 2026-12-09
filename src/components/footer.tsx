import Link from "next/link";
import { Logo } from "./logo";

const COLS = [
  {
    title: "Take payments",
    links: [
      ["Card machines", "/card-machines"],
      ["Online payments", "/online-payments"],
      ["Pricing", "/pricing"],
      ["Get a quote", "/quote"],
    ],
  },
  {
    title: "Industries",
    links: [
      ["Hospitality", "/industries/hospitality"],
      ["Retail", "/industries/retail"],
      ["Professional services", "/industries/professional-services"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Help centre", "#"],
      ["Existing customers", "#"],
      ["Fraud and security", "#"],
      ["Accessibility", "#"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70 pb-28 sm:pb-0">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Logo tone="light" />
            <p className="mt-4 text-sm leading-relaxed max-w-xs">
              Helping UK businesses take payments for over 50 years. Call us on{" "}
              <a className="text-white underline-offset-4 hover:underline" href="tel:08001234567">
                0800 123 4567
              </a>
              .
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="text-white font-semibold text-sm">{c.title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/50 space-y-2">
          <p>
            AcmeCard is a fictional brand for demonstration purposes. Rates, products and figures shown are illustrative only and do not constitute an offer.
          </p>
        </div>
      </div>
    </footer>
  );
}
