"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, lastAssistantMessageIsCompleteWithToolCalls, type FileUIPart } from "ai";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  Camera,
  Check,
  FileText,
  Phone,
  RotateCcw,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import type { QuoteUIMessage } from "@/lib/quote-agent";
import { gbp } from "@/lib/pricing";
import { Logo } from "./logo";
import { QuoteCard, ConfirmationCard } from "./quote-cards";
import { ContactForm } from "./contact-form";
import { ChoiceButtons } from "./choice-buttons";

const STARTERS = [
  "I'm switching from another provider",
  "I'm starting a new business",
  "I just need a card machine",
  "I want to take payments online",
];

type Profile = {
  businessName?: string;
  sector?: string;
  location?: string;
  annualCardTurnover?: number;
  averageTransaction?: number;
  channels?: string[];
  currentProvider?: string;
  currentMonthlyCost?: number;
};

export function QuoteChat({ initialPrompt, highlightUpload }: { initialPrompt?: string; highlightUpload?: boolean }) {
  const { messages, sendMessage, addToolOutput, status, error, regenerate, stop } = useChat<QuoteUIMessage>({
    transport: new DefaultChatTransport({ api: "/api/quote" }),
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
  });

  const [input, setInput] = useState("");
  const [files, setFiles] = useState<FileUIPart[]>([]);
  const [fileBusy, setFileBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const sentInitial = useRef(false);

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (initialPrompt && !sentInitial.current) {
      sentInitial.current = true;
      sendMessage({ text: initialPrompt });
    }
  }, [initialPrompt, sendMessage]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, status]);

  // Interactive tool waiting on the user (buttons or contact form)
  const pending = useMemo(() => {
    const last = messages.at(-1);
    if (!last || last.role !== "assistant") return undefined;
    for (const p of last.parts) {
      if ((p.type === "tool-askChoice" || p.type === "tool-collectContactDetails") && p.state === "input-available") {
        return p;
      }
    }
    return undefined;
  }, [messages]);

  const profile = useMemo(() => {
    const out: Profile = {};
    for (const m of messages) {
      for (const p of m.parts) {
        if ((p.type === "tool-updateProfile" || p.type === "tool-generateQuote") && p.input && p.state !== "input-streaming") {
          for (const [k, v] of Object.entries(p.input)) {
            if (v !== undefined && v !== null && k in FACT_KEYS) (out as Record<string, unknown>)[k] = v;
          }
        }
      }
    }
    return out;
  }, [messages]);

  const stage = useMemo(() => {
    let s = messages.length ? 1 : 0;
    for (const m of messages)
      for (const p of m.parts) {
        if (p.type === "tool-generateQuote" && p.state === "output-available") s = Math.max(s, 2);
        if (p.type === "tool-submitEnquiry" && p.state === "output-available") s = 3;
      }
    return s;
  }, [messages]);

  async function onPickFile(list: FileList | null) {
    const f = list?.[0];
    if (!f) return;
    setFileBusy(true);
    try {
      const part = await toFilePart(f);
      if (part) setFiles([part]);
    } finally {
      setFileBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function submit(text: string) {
    const t = text.trim();
    if (busy) return;
    if (pending && files.length === 0) {
      if (!t) return;
      // User typed instead of tapping: answer the pending tool with their words.
      if (pending.type === "tool-askChoice") {
        addToolOutput({ tool: "askChoice", toolCallId: pending.toolCallId, output: { answer: t } });
      } else {
        addToolOutput({
          tool: "collectContactDetails",
          toolCallId: pending.toolCallId,
          output: { cancelled: true, note: t },
        });
      }
      setInput("");
      return;
    }
    if (pending) {
      // Attaching a file while a question is open: close the question first.
      addToolOutput({
        tool: pending.type === "tool-askChoice" ? "askChoice" : "collectContactDetails",
        toolCallId: pending.toolCallId,
        output: pending.type === "tool-askChoice" ? { answer: "(sent a document instead)" } : { cancelled: true },
      } as Parameters<typeof addToolOutput>[0]);
    }
    if (!t && files.length === 0) return;
    sendMessage({ text: t || "Here's my current card statement.", files: files.length ? files : undefined });
    setInput("");
    setFiles([]);
    textRef.current?.blur();
  }

  const facts = factChips(profile);
  const empty = messages.length === 0;

  return (
    <div className="flex h-dvh flex-col bg-[#f7f8fa]">
      {/* Top bar */}
      <header className="shrink-0 bg-white border-b border-line pt-[env(safe-area-inset-top)]">
        <div className="mx-auto max-w-3xl px-3 h-14 flex items-center justify-between gap-2">
          <Link href="/" className="grid h-10 w-10 place-items-center rounded-full hover:bg-cyan-50" aria-label="Back to site">
            <ArrowLeft className="h-5 w-5 text-navy" />
          </Link>
          <Logo />
          <a href="tel:08001234567" className="grid h-10 w-10 place-items-center rounded-full hover:bg-cyan-50" aria-label="Call us">
            <Phone className="h-5 w-5 text-navy" />
          </a>
        </div>
        <div className="mx-auto max-w-3xl px-4 pb-3">
          <Progress stage={stage} />
          {facts.length > 0 && (
            <div className="mt-2.5 -mx-4 px-4 flex gap-1.5 overflow-x-auto no-scrollbar">
              {facts.map((f) => (
                <span
                  key={f}
                  className="animate-rise shrink-0 inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2.5 py-1 text-xs font-medium text-navy"
                >
                  <Check className="h-3 w-3 text-cyan" /> {f}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto max-w-3xl px-4 py-5 space-y-4">
          <AssistantBubble>
            <p>
              Hi, I’m Ava. Tell me a bit about your business and I’ll put together an itemised quote in about two
              minutes.
            </p>
          </AssistantBubble>

          {empty && (
            <div className="space-y-3 animate-rise">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className={`w-full text-left rounded-3xl bg-navy p-5 text-white flex items-center gap-4 ${
                  highlightUpload ? "ring-4 ring-cyan/50" : ""
                }`}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cyan text-navy-950">
                  <Camera className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold">Snap your current statement</span>
                  <span className="block text-sm text-white/65">Fastest route: I’ll read it and work out your savings.</span>
                </span>
              </button>
              <p className="pt-2 text-xs font-semibold uppercase tracking-wider text-muted">Or pick one to start</p>
              <div className="flex flex-wrap gap-2">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => submit(s)}
                    className="rounded-full bg-white px-4 py-2.5 text-[15px] font-medium text-navy ring-1 ring-inset ring-line hover:ring-cyan active:scale-[0.98] transition"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="pt-4 grid grid-cols-3 gap-2 text-center text-xs text-muted">
                {["No statement needed", "No credit check", "No obligation"].map((t) => (
                  <span key={t} className="rounded-2xl bg-white px-2 py-3">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => (
            <MessageView key={m.id} message={m} addToolOutput={addToolOutput} disabled={busy} />
          ))}

          {busy && !hasVisibleTail(messages) && <Typing />}

          {error && (
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800">
              Something went wrong.
              <button type="button" onClick={() => regenerate()} className="inline-flex items-center gap-1 font-semibold">
                <RotateCcw className="h-4 w-4" /> Retry
              </button>
            </div>
          )}
          <div ref={endRef} className="h-2" />
        </div>
      </div>

      {/* Composer */}
      <div className="shrink-0 bg-white border-t border-line pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-3xl px-3 pt-2">
          {(files.length > 0 || fileBusy) && (
            <div className="mb-2 flex items-center gap-2">
              {fileBusy ? (
                <span className="rounded-xl bg-sand px-3 py-2 text-sm text-muted">Preparing…</span>
              ) : (
                files.map((f) => (
                  <span key={f.url.slice(-20)} className="relative inline-flex items-center gap-2 rounded-xl bg-sand p-1.5 pr-8 text-sm">
                    {f.mediaType.startsWith("image/") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={f.url} alt="" className="h-10 w-10 rounded-lg object-cover" />
                    ) : (
                      <FileText className="h-6 w-6 text-navy m-2" />
                    )}
                    <span className="max-w-[180px] truncate">{f.filename ?? "Statement"}</span>
                    <button
                      type="button"
                      onClick={() => setFiles([])}
                      className="absolute right-1.5 grid h-6 w-6 place-items-center rounded-full bg-white"
                      aria-label="Remove attachment"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))
              )}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
            className="flex items-end gap-2"
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              onChange={(e) => onPickFile(e.target.files)}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-navy hover:bg-cyan-50"
              aria-label="Attach statement"
            >
              <Camera className="h-5 w-5" />
            </button>
            <textarea
              ref={textRef}
              value={input}
              rows={1}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submit(input);
                }
              }}
              placeholder={pending?.type === "tool-askChoice" ? "Tap an answer or type…" : "Type a message…"}
              className="flex-1 resize-none rounded-3xl bg-[#f1f3f5] px-4 py-2.5 text-[16px] leading-6 outline-none focus:ring-2 focus:ring-cyan/40 max-h-[120px]"
            />
            {busy ? (
              <button
                type="button"
                onClick={() => stop()}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-white"
                aria-label="Stop"
              >
                <Square className="h-4 w-4 fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim() && files.length === 0}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cyan text-navy-950 disabled:bg-line disabled:text-muted transition-colors"
                aria-label="Send"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
            )}
          </form>
          <p className="mt-1.5 text-center text-[11px] text-muted">
            AI assistant · estimates only, subject to eligibility
          </p>
        </div>
      </div>
    </div>
  );
}

const FACT_KEYS = {
  businessName: 1,
  sector: 1,
  location: 1,
  annualCardTurnover: 1,
  averageTransaction: 1,
  channels: 1,
  currentProvider: 1,
  currentMonthlyCost: 1,
};

function factChips(p: Profile): string[] {
  const out: string[] = [];
  if (p.businessName) out.push(p.businessName);
  if (p.sector) out.push(p.sector);
  if (p.location) out.push(p.location);
  if (p.annualCardTurnover) out.push(`${compactGbp(p.annualCardTurnover)}/yr on cards`);
  if (p.averageTransaction) out.push(`${gbp(p.averageTransaction, 0)} avg sale`);
  if (p.channels?.length)
    out.push(
      p.channels.map((c) => ({ in_person: "In person", online: "Online", phone: "Phone" })[c] ?? c).join(" + "),
    );
  if (p.currentProvider) out.push(`Currently: ${p.currentProvider}`);
  if (p.currentMonthlyCost) out.push(`Paying ${gbp(p.currentMonthlyCost, 0)}/mo`);
  return out;
}

const compactGbp = (n: number) =>
  "£" + new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 1 }).format(n);

function Progress({ stage }: { stage: number }) {
  const steps = ["Your business", "Your quote", "Next steps"];
  return (
    <div className="flex items-center gap-2">
      {steps.map((s, i) => {
        const done = stage > i + 1 || (i === 2 && stage === 3);
        const active = stage === i + 1 || (i === 0 && stage === 0);
        return (
          <div key={s} className="flex-1">
            <div className={`h-1 rounded-full ${done ? "bg-cyan" : active ? "bg-cyan/40" : "bg-line"}`} />
            <p className={`mt-1 text-[11px] font-medium ${done || active ? "text-navy" : "text-muted"}`}>{s}</p>
          </div>
        );
      })}
    </div>
  );
}

function hasVisibleTail(messages: QuoteUIMessage[]) {
  const last = messages.at(-1);
  if (!last || last.role !== "assistant") return false;
  return last.parts.some(
    (p) => (p.type === "text" && p.text.trim()) || p.type === "tool-generateQuote" || p.type === "tool-askChoice" || p.type === "tool-collectContactDetails" || p.type === "tool-submitEnquiry",
  );
}

function AssistantBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2.5 items-start animate-rise">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-cyan">
        <Sparkles className="h-4 w-4" />
      </span>
      <div className="max-w-[85%] rounded-3xl rounded-tl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-ink shadow-sm">
        {children}
      </div>
    </div>
  );
}

function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end animate-rise">
      <div className="max-w-[85%] rounded-3xl rounded-tr-md bg-navy px-4 py-3 text-[15px] leading-relaxed text-white">
        {children}
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex gap-2.5 items-center">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-cyan">
        <Sparkles className="h-4 w-4" />
      </span>
      <div className="dot-blink flex gap-1 rounded-full bg-white px-4 py-3.5 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-navy" />
        <span className="h-2 w-2 rounded-full bg-navy" />
        <span className="h-2 w-2 rounded-full bg-navy" />
      </div>
    </div>
  );
}

/** Minimal **bold** support so the model's emphasis renders nicely. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p className="whitespace-pre-wrap">
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i} className="font-semibold text-navy">
            {p.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </p>
  );
}

type AddToolOutput = ReturnType<typeof useChat<QuoteUIMessage>>["addToolOutput"];

function MessageView({
  message,
  addToolOutput,
  disabled,
}: {
  message: QuoteUIMessage;
  addToolOutput: AddToolOutput;
  disabled: boolean;
}) {
  if (message.role === "user") {
    return (
      <>
        {message.parts.map((p, i) => {
          if (p.type === "file") {
            return (
              <div key={i} className="flex justify-end animate-rise">
                {p.mediaType.startsWith("image/") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.url} alt="Uploaded statement" className="max-h-56 rounded-3xl rounded-tr-md object-cover shadow-sm" />
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm shadow-sm">
                    <FileText className="h-5 w-5 text-navy" /> {p.filename ?? "Statement.pdf"}
                  </span>
                )}
              </div>
            );
          }
          if (p.type === "text" && p.text.trim()) return <UserBubble key={i}>{p.text}</UserBubble>;
          return null;
        })}
      </>
    );
  }

  return (
    <>
      {message.parts.map((p, i) => {
        const key = `${message.id}-${i}`;
        switch (p.type) {
          case "text":
            return p.text.trim() ? (
              <AssistantBubble key={key}>
                <RichText text={p.text} />
              </AssistantBubble>
            ) : null;

          case "tool-askChoice": {
            if (p.state === "input-streaming") return null;
            if (!p.input?.question) return null;
            const answered = p.state === "output-available" ? p.output.answer : undefined;
            return (
              <div key={key} className="space-y-3">
                <AssistantBubble>
                  <p>{p.input.question}</p>
                </AssistantBubble>
                {answered ? (
                  <UserBubble>{answered}</UserBubble>
                ) : p.state === "input-available" ? (
                  <ChoiceButtons
                    options={p.input.options}
                    multi={!!p.input.multiSelect}
                    disabled={disabled}
                    onAnswer={(answer) =>
                      addToolOutput({ tool: "askChoice", toolCallId: p.toolCallId, output: { answer } })
                    }
                  />
                ) : null}
              </div>
            );
          }

          case "tool-generateQuote":
            if (p.state === "output-available") return <QuoteCard key={key} quote={p.output} />;
            if (p.state === "output-error")
              return (
                <p key={key} className="text-sm text-red-700">
                  Couldn’t calculate that quote.
                </p>
              );
            return <QuoteSkeleton key={key} />;

          case "tool-collectContactDetails":
            if (p.state === "input-streaming") return null;
            if (p.state === "input-available")
              return (
                <ContactForm
                  key={key}
                  headline={p.input.headline}
                  purpose={p.input.purpose}
                  prefill={p.input.prefill}
                  onSubmit={(output) => addToolOutput({ tool: "collectContactDetails", toolCallId: p.toolCallId, output })}
                />
              );
            if (p.state === "output-available")
              return p.output.cancelled ? null : (
                <UserBubble key={key}>
                  <span className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-cyan" /> Details shared
                    {p.output.bestTime ? ` · ${p.output.bestTime}` : ""}
                  </span>
                </UserBubble>
              );
            return null;

          case "tool-submitEnquiry":
            if (p.state === "output-available") return <ConfirmationCard key={key} result={p.output} />;
            if (p.state === "output-error") return null;
            return <QuoteSkeleton key={key} label="Sending to our team…" />;

          default:
            return null;
        }
      })}
    </>
  );
}

function QuoteSkeleton({ label = "Crunching your numbers…" }: { label?: string }) {
  return (
    <div className="ml-10 rounded-3xl bg-white p-5 shadow-sm animate-pulse">
      <p className="text-sm font-medium text-muted">{label}</p>
      <div className="mt-3 h-10 w-40 rounded-xl bg-line" />
      <div className="mt-4 space-y-2">
        <div className="h-3 rounded bg-line" />
        <div className="h-3 w-5/6 rounded bg-line" />
        <div className="h-3 w-4/6 rounded bg-line" />
      </div>
    </div>
  );
}

async function toFilePart(file: File): Promise<FileUIPart | null> {
  if (file.type === "application/pdf") {
    if (file.size > 3_500_000) {
      alert("That PDF is a bit large. Try a photo or screenshot of the summary page instead.");
      return null;
    }
    return { type: "file", mediaType: file.type, filename: file.name, url: await readAsDataURL(file) };
  }
  if (!file.type.startsWith("image/")) return null;
  // Downscale phone photos so the request stays well under the body limit.
  const url = await readAsDataURL(file);
  const img = await new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = url;
  });
  const max = 1600;
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
  return {
    type: "file",
    mediaType: "image/jpeg",
    filename: file.name.replace(/\.\w+$/, ".jpg"),
    url: canvas.toDataURL("image/jpeg", 0.82),
  };
}

function readAsDataURL(file: File) {
  return new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result as string);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}
