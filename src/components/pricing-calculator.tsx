"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { calculateQuote, gbp, type Channel, type DeviceId, DEVICES } from "@/lib/pricing";

export function PricingCalculator() {
  const [monthly, setMonthly] = useState(15000);
  const [atv, setAtv] = useState(25);
  const [device, setDevice] = useState<DeviceId>("portable");
  const [online, setOnline] = useState(false);

  const quote = useMemo(() => {
    const channels: Channel[] = ["in_person", ...(online ? (["online"] as Channel[]) : [])];
    return calculateQuote({
      annualCardTurnover: monthly * 12,
      averageTransaction: atv,
      channels,
      devices: [{ id: device, quantity: 1 }],
    });
  }, [monthly, atv, device, online]);

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_420px]">
      <div className="rounded-[28px] bg-white p-6 sm:p-8 space-y-8">
        <Slider
          label="Monthly card takings"
          value={monthly}
          display={gbp(monthly, 0)}
          min={1000}
          max={250000}
          step={1000}
          onChange={setMonthly}
        />
        <Slider
          label="Average sale"
          value={atv}
          display={gbp(atv, 0)}
          min={2}
          max={300}
          step={1}
          onChange={setAtv}
        />
        <div>
          <p className="text-sm font-semibold text-ink">Card machine</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(Object.keys(DEVICES) as DeviceId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setDevice(id)}
                className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                  device === id ? "bg-navy text-white" : "bg-sand text-ink hover:bg-cyan-50"
                }`}
              >
                {DEVICES[id].name}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <span>
            <span className="block text-sm font-semibold text-ink">I also sell online</span>
            <span className="text-sm text-muted">Adds gateway and online rates (30% of sales)</span>
          </span>
          <input
            type="checkbox"
            checked={online}
            onChange={(e) => setOnline(e.target.checked)}
            className="h-6 w-11 appearance-none rounded-full bg-line relative transition-colors checked:bg-cyan before:absolute before:top-0.5 before:left-0.5 before:h-5 before:w-5 before:rounded-full before:bg-white before:transition-transform checked:before:translate-x-5"
          />
        </label>
      </div>

      <div className="rounded-[28px] bg-navy p-6 sm:p-8 text-white flex flex-col">
        <p className="text-sm text-white/60">Estimated monthly cost</p>
        <p className="font-display text-6xl font-bold mt-1">{gbp(quote.monthlyTotal, 0)}</p>
        <p className="mt-1 text-sm text-white/60">
          {(quote.effectiveRate * 100).toFixed(2)}% effective rate · {quote.bandLabel} band
        </p>
        <div className="mt-6 space-y-3 text-sm flex-1">
          {quote.lines.map((l) => (
            <div key={l.label} className="flex justify-between gap-4">
              <span className="text-white/75">
                {l.label}
                {l.detail && <span className="text-white/40"> · {l.detail}</span>}
              </span>
              <span className="font-medium tabular-nums">{gbp(l.monthly)}</span>
            </div>
          ))}
        </div>
        <Link
          href={`/quote?q=${encodeURIComponent(
            `I take about ${gbp(monthly, 0)} a month on cards, average sale ${gbp(atv, 0)}${online ? ", and I sell online too" : ""}.`,
          )}`}
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-cyan py-3.5 font-semibold text-navy-950 hover:bg-sky"
        >
          Get my tailored quote <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function Slider(props: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  const pct = ((props.value - props.min) / (props.max - props.min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-semibold text-ink">{props.label}</p>
        <p className="font-display text-2xl font-bold text-navy tabular-nums">{props.display}</p>
      </div>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        className="mt-3 w-full h-2 rounded-full appearance-none cursor-pointer accent-[#00395d]"
        style={{ background: `linear-gradient(to right, #00aeef ${pct}%, #e4e8ec ${pct}%)` }}
      />
    </div>
  );
}
