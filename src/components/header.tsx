"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "./logo";

export const NAV = [
  { href: "/card-machines", label: "Card machines" },
  { href: "/online-payments", label: "Online payments" },
  { href: "/pricing", label: "Pricing" },
  { href: "/industries/hospitality", label: "Industries" },
];

export function Header() {
  const pathname = usePathname();
  // Menu is "open for this path", so it closes automatically on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        scrolled || open ? "bg-white/90 backdrop-blur-xl border-b border-line" : "bg-white border-b border-transparent"
      }`}
    >
      <div className="hidden md:block bg-navy-950 text-white/70 text-xs">
        <div className="mx-auto max-w-7xl px-6 h-8 flex items-center justify-between">
          <div className="flex gap-5">
            <span className="text-white">Business</span>
            <span>Personal</span>
            <span>Corporate</span>
          </div>
          <div className="flex gap-5">
            <span>Existing customers</span>
            <span>Help</span>
            <span>Log in</span>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" aria-label="Home">
          <Logo />
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors hover:bg-cyan-50 ${
                pathname.startsWith(n.href.split("/").slice(0, 2).join("/")) ? "text-navy bg-cyan-50" : "text-ink/80"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/quote"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-900 transition-colors"
          >
            Get a quote <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            className="lg:hidden grid h-11 w-11 place-items-center rounded-full hover:bg-cyan-50"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-white z-40 overflow-y-auto animate-rise">
          <nav className="px-4 py-6 flex flex-col">
            {[{ href: "/", label: "Accepting payments" }, ...NAV].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="flex items-center justify-between border-b border-line py-5 font-display text-2xl font-semibold text-navy"
              >
                {n.label}
                <ArrowRight className="h-5 w-5 text-cyan" />
              </Link>
            ))}
            <Link
              href="/quote"
              className="mt-8 flex items-center justify-center gap-2 rounded-full bg-navy py-4 text-base font-semibold text-white"
            >
              Get a quote in 2 minutes <ArrowRight className="h-5 w-5" />
            </Link>
            <a href="tel:08001234567" className="mt-3 text-center py-3 text-navy font-medium">
              Or call 0800 123 4567
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
