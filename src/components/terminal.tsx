import type { DeviceId } from "@/lib/pricing";

/** Stylised CSS card machines so the demo needs no product photography. */
export function Terminal({ kind = "portable", className = "" }: { kind?: DeviceId; className?: string }) {
  if (kind === "pos") {
    return (
      <div className={`relative ${className}`}>
        <div className="mx-auto w-full max-w-[260px] aspect-[4/3] rounded-[22px] bg-ink p-2.5 shadow-2xl shadow-navy/30">
          <Screen amount="£48.20" big />
        </div>
        <div className="mx-auto h-10 w-16 bg-gradient-to-b from-zinc-300 to-zinc-400 [clip-path:polygon(25%_0,75%_0,100%_100%,0_100%)]" />
        <div className="mx-auto h-2 w-36 rounded-full bg-zinc-300" />
      </div>
    );
  }
  if (kind === "tap") {
    return (
      <div className={`relative mx-auto w-[130px] ${className}`}>
        <div className="aspect-[9/19] rounded-[28px] bg-ink p-2 shadow-2xl shadow-navy/30">
          <div className="h-full rounded-[22px] bg-gradient-to-b from-navy to-navy-950 flex flex-col items-center justify-center text-white gap-2">
            <Contactless className="h-10 w-10 text-cyan" />
            <span className="text-xs opacity-70">Hold card here</span>
            <span className="font-display text-xl font-bold">£12.50</span>
          </div>
        </div>
      </div>
    );
  }
  const tall = kind === "portable";
  const small = kind === "pocket";
  return (
    <div className={`relative mx-auto ${small ? "w-[120px]" : "w-[150px]"} ${className}`}>
      {tall && <div className="mx-auto h-4 w-[86%] rounded-t-md bg-white border border-zinc-200 border-b-0" />}
      <div
        className={`rounded-[26px] bg-gradient-to-b ${
          kind === "countertop" ? "from-zinc-100 to-zinc-300" : "from-ink to-[#1d2b36]"
        } p-2.5 shadow-2xl shadow-navy/30`}
      >
        <div className={small ? "aspect-square" : "aspect-[4/5]"}>
          <Screen amount={small ? "£6.00" : "£24.90"} />
        </div>
        {!small && (
          <div className="mt-2.5 grid grid-cols-3 gap-1.5 px-1">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className={`h-3.5 rounded-[5px] ${kind === "countertop" ? "bg-white" : "bg-white/15"}`}
              />
            ))}
          </div>
        )}
        <div className="h-3" />
      </div>
    </div>
  );
}

function Screen({ amount, big }: { amount: string; big?: boolean }) {
  return (
    <div className="h-full w-full rounded-[16px] bg-gradient-to-br from-cyan to-[#0077b6] flex flex-col items-center justify-center text-white">
      <Contactless className={big ? "h-10 w-10" : "h-7 w-7"} />
      <span className={`font-display font-bold mt-1 ${big ? "text-3xl" : "text-lg"}`}>{amount}</span>
      <span className="text-[10px] opacity-80">Tap, insert or swipe</span>
    </div>
  );
}

export function Contactless({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
      <path d="M8.5 8.5a5 5 0 0 1 0 7" />
      <path d="M12 6a8.5 8.5 0 0 1 0 12" />
      <path d="M15.5 3.5a12 12 0 0 1 0 17" />
      <path d="M5 11a1.5 1.5 0 0 1 0 2" />
    </svg>
  );
}
