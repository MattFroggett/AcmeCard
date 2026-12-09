"use client";

import { useSearchParams } from "next/navigation";
import { QuoteChat } from "./quote-chat";

export function QuoteChatFromParams() {
  const sp = useSearchParams();
  const q = sp.get("q")?.slice(0, 500) || undefined;
  return <QuoteChat initialPrompt={q} highlightUpload={sp.get("upload") === "1"} />;
}
