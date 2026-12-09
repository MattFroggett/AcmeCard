import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteChatFromParams } from "@/components/quote-chat-params";

export const metadata: Metadata = {
  title: "Get a quote",
  description: "Get an itemised card payments quote in about two minutes.",
};

export default function QuotePage() {
  return (
    <Suspense fallback={<div className="h-dvh bg-[#f7f8fa]" />}>
      <QuoteChatFromParams />
    </Suspense>
  );
}
