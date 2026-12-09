export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "dark" ? "text-navy" : "text-white";
  return (
    <span className={`inline-flex items-center gap-2 ${text}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <rect width="32" height="32" rx="9" fill="#00AEEF" />
        <path d="M16 7.5 24 24.5h-4l-1.6-3.6h-4.8L12 24.5H8L16 7.5Zm0 7.2-1.7 3.9h3.4L16 14.7Z" fill="#fff" />
      </svg>
      <span className="font-display text-[17px] font-bold leading-none tracking-tight">
        AcmeCard<span className="font-medium opacity-60"> Payments</span>
      </span>
    </span>
  );
}
