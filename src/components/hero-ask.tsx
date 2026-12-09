"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUp, Camera } from "lucide-react";

const EXAMPLES = [
  "Café in Leeds, ~£15k a month on cards",
  "Switching from my current provider",
  "I sell online and at markets",
];

/** Hero prompt box: lets a visitor start the AI quote with one sentence. */
export function HeroAsk() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const go = (text: string) => {
    const t = text.trim();
    router.push(t ? `/quote?q=${encodeURIComponent(t)}` : "/quote");
  };

  return (
    <div className="w-full max-w-xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go(value);
        }}
        className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-2xl shadow-navy-950/40 ring-1 ring-black/5"
      >
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Tell us about your business…"
          className="min-w-0 flex-1 bg-transparent py-3 text-[16px] text-ink placeholder:text-muted/80 outline-none"
          aria-label="Describe your business"
        />
        <button
          type="button"
          onClick={() => router.push("/quote?upload=1")}
          className="grid h-11 w-11 place-items-center rounded-full text-navy hover:bg-cyan-50"
          aria-label="Upload a statement"
          title="Upload your current statement"
        >
          <Camera className="h-5 w-5" />
        </button>
        <button
          type="submit"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cyan text-navy-950 hover:bg-sky"
          aria-label="Start quote"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </form>
      <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
        {EXAMPLES.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => go(e)}
            className="shrink-0 rounded-full bg-white/10 px-3.5 py-2 text-[13px] text-white/85 ring-1 ring-inset ring-white/15 hover:bg-white/15"
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}
