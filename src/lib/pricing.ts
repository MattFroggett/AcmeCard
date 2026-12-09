// Illustrative pricing engine for the demo. Shared by the pricing calculator
// and the AI quote agent so every number on the site is consistent.

export type Channel = "in_person" | "online" | "phone";
export type DeviceId = "portable" | "countertop" | "pos" | "pocket" | "tap";

export type Device = {
  id: DeviceId;
  name: string;
  tagline: string;
  monthly: number;
  bestFor: string;
  features: string[];
};

export const DEVICES: Record<DeviceId, Device> = {
  pocket: {
    id: "pocket",
    name: "Acme Pocket",
    tagline: "Fits in your apron",
    monthly: 9,
    bestFor: "Market stalls, trades, pop-ups",
    features: ["Built-in 4G + Wi-Fi", "All-day battery", "No contract"],
  },
  portable: {
    id: "portable",
    name: "Acme Go",
    tagline: "Take payments at the table",
    monthly: 15,
    bestFor: "Restaurants, cafés, salons",
    features: ["Prints receipts", "Split bills + tipping", "4G backup"],
  },
  countertop: {
    id: "countertop",
    name: "Acme Counter",
    tagline: "Built for busy tills",
    monthly: 12,
    bestFor: "Shops, pharmacies, counters",
    features: ["Wired + Wi-Fi", "Customer-facing PIN pad", "Integrates with tills"],
  },
  pos: {
    id: "pos",
    name: "Acme One",
    tagline: "Your whole till in one device",
    monthly: 39,
    bestFor: "Hospitality and retail that want a full POS",
    features: ["Stock + menus", "Staff and table management", "Live reporting"],
  },
  tap: {
    id: "tap",
    name: "Tap to Pay on phone",
    tagline: "No hardware at all",
    monthly: 0,
    bestFor: "Low volume, mobile and just-starting businesses",
    features: ["Works on iPhone + Android", "Live in minutes", "Free to set up"],
  },
};

export const ONLINE_GATEWAY_MONTHLY = 20;
export const PAY_BY_LINK_MONTHLY = 5;
export const EXIT_FEE_CONTRIBUTION_MAX = 1000;
export const CORPORATE_THRESHOLD = 6_500_000;

export type Band = "starter" | "growing" | "established" | "corporate";

export function bandFor(annualCardTurnover: number): Band {
  if (annualCardTurnover < 240_000) return "starter";
  if (annualCardTurnover < 750_000) return "growing";
  if (annualCardTurnover < CORPORATE_THRESHOLD) return "established";
  return "corporate";
}

export const BAND_LABEL: Record<Band, string> = {
  starter: "Under £240k",
  growing: "£240k – £750k",
  established: "£750k – £6.5m",
  corporate: "Over £6.5m",
};

const RATES: Record<Exclude<Band, "corporate">, { debit: number; credit: number; commercial: number; auth: number }> = {
  starter: { debit: 0.0069, credit: 0.0139, commercial: 0.0205, auth: 0.03 },
  growing: { debit: 0.0055, credit: 0.0119, commercial: 0.0189, auth: 0.025 },
  established: { debit: 0.0042, credit: 0.0099, commercial: 0.0169, auth: 0.02 },
};

/** Card-not-present (online / phone) uplift on the percentage rate. */
const CNP_UPLIFT = 0.0025;

export type QuoteInput = {
  annualCardTurnover: number;
  averageTransaction?: number;
  channels?: Channel[];
  devices?: { id: DeviceId; quantity: number }[];
  /** Share of online/phone in total turnover, 0-1. */
  remoteShare?: number;
  currentMonthlyCost?: number;
  switching?: boolean;
};

export type QuoteLine = { label: string; detail?: string; monthly: number };

export type Quote = {
  band: Band;
  bandLabel: string;
  corporate: boolean;
  rates: { debit: number; credit: number; commercial: number; auth: number; remoteUplift: number };
  lines: QuoteLine[];
  monthlyTransactionFees: number;
  monthlyFixedFees: number;
  monthlyTotal: number;
  effectiveRate: number;
  monthlyTransactions: number;
  estimatedMonthlySaving?: number;
  exitFeeContribution: number;
};

const round2 = (n: number) => Math.round(n * 100) / 100;

export function recommendDevices(input: {
  channels?: Channel[];
  sector?: string;
  locations?: number;
  annualCardTurnover?: number;
}): { id: DeviceId; quantity: number }[] {
  const channels = input.channels ?? ["in_person"];
  if (!channels.includes("in_person")) return [];
  const sector = (input.sector ?? "").toLowerCase();
  const qty = Math.max(1, input.locations ?? 1);
  if (/(restaurant|pub|bar|caf|coffee|hospitality|hotel|food)/.test(sector)) {
    return [{ id: (input.annualCardTurnover ?? 0) > 400_000 ? "pos" : "portable", quantity: qty * 2 }];
  }
  if (/(market|stall|trade|plumb|electric|builder|mobile|event|taxi|van)/.test(sector)) {
    return [{ id: "pocket", quantity: qty }];
  }
  if (/(salon|barber|beauty|spa|gym|clinic|dental|vet|physio)/.test(sector)) {
    return [{ id: "portable", quantity: qty }];
  }
  if ((input.annualCardTurnover ?? 0) < 30_000) return [{ id: "tap", quantity: 1 }];
  return [{ id: "countertop", quantity: qty }];
}

export function calculateQuote(input: QuoteInput): Quote {
  const band = bandFor(input.annualCardTurnover);
  const corporate = band === "corporate";
  const r = RATES[corporate ? "established" : band];
  const channels = input.channels ?? ["in_person"];
  const hasRemote = channels.includes("online") || channels.includes("phone");
  const remoteShare = hasRemote
    ? input.remoteShare ?? (channels.includes("in_person") ? 0.3 : 1)
    : 0;

  const monthlyTurnover = input.annualCardTurnover / 12;
  const atv = input.averageTransaction && input.averageTransaction > 0 ? input.averageTransaction : 25;
  const monthlyTransactions = Math.round(monthlyTurnover / atv);

  // UK-typical card mix
  const mix = { debit: 0.72, credit: 0.23, commercial: 0.05 };
  const pct = (rate: number, share: number) =>
    monthlyTurnover * share * ((1 - remoteShare) * rate + remoteShare * (rate + CNP_UPLIFT));

  const debitFees = pct(r.debit, mix.debit);
  const creditFees = pct(r.credit, mix.credit);
  const commercialFees = pct(r.commercial, mix.commercial);
  const authFees = monthlyTransactions * r.auth;

  const lines: QuoteLine[] = [
    { label: "Debit cards", detail: `${(r.debit * 100).toFixed(2)}%`, monthly: round2(debitFees) },
    { label: "Consumer credit cards", detail: `${(r.credit * 100).toFixed(2)}%`, monthly: round2(creditFees) },
    { label: "Business & international cards", detail: `${(r.commercial * 100).toFixed(2)}%`, monthly: round2(commercialFees) },
    {
      label: "Authorisation fees",
      detail: `${Math.round(r.auth * 100 * 10) / 10}p × ${monthlyTransactions.toLocaleString("en-GB")}`,
      monthly: round2(authFees),
    },
  ];

  const devices = input.devices ?? [];
  let fixed = 0;
  for (const d of devices) {
    const dev = DEVICES[d.id];
    if (!dev || d.quantity <= 0) continue;
    const cost = dev.monthly * d.quantity;
    fixed += cost;
    lines.push({
      label: `${dev.name}${d.quantity > 1 ? ` × ${d.quantity}` : ""}`,
      detail: dev.monthly === 0 ? "Free" : `£${dev.monthly}/mo each`,
      monthly: cost,
    });
  }
  if (channels.includes("online")) {
    fixed += ONLINE_GATEWAY_MONTHLY;
    lines.push({ label: "Online payment gateway", detail: "Checkout + fraud tools", monthly: ONLINE_GATEWAY_MONTHLY });
  }
  if (channels.includes("phone")) {
    fixed += PAY_BY_LINK_MONTHLY;
    lines.push({ label: "Pay by link + virtual terminal", monthly: PAY_BY_LINK_MONTHLY });
  }

  const monthlyTransactionFees = round2(debitFees + creditFees + commercialFees + authFees);
  const monthlyTotal = round2(monthlyTransactionFees + fixed);
  const effectiveRate = monthlyTurnover > 0 ? monthlyTotal / monthlyTurnover : 0;
  const estimatedMonthlySaving =
    input.currentMonthlyCost && input.currentMonthlyCost > monthlyTotal
      ? round2(input.currentMonthlyCost - monthlyTotal)
      : undefined;

  return {
    band,
    bandLabel: BAND_LABEL[band],
    corporate,
    rates: { ...r, remoteUplift: CNP_UPLIFT },
    lines,
    monthlyTransactionFees,
    monthlyFixedFees: fixed,
    monthlyTotal,
    effectiveRate,
    monthlyTransactions,
    estimatedMonthlySaving,
    exitFeeContribution: input.switching && !corporate ? EXIT_FEE_CONTRIBUTION_MAX : 0,
  };
}

export const gbp = (n: number, dp = 2) =>
  n.toLocaleString("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: dp, maximumFractionDigits: dp });
