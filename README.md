# AcmeCard Payments (demo)

A fictional B2B merchant-services site (card machines, online payments, pricing) with an AI quote assistant as the top of the funnel. Next.js 16 (App Router, Cache Components) + Tailwind 4 + AI SDK 7 via Vercel AI Gateway.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Accepting payments landing. The hero prompt box hands off straight into the AI quote |
| `/card-machines` | Device range (driven by `src/lib/pricing.ts`) |
| `/online-payments` | Gateway, pay by link, subscriptions |
| `/pricing` | Live calculator + rate card |
| `/industries/[slug]` | `hospitality`, `retail`, `professional-services` |
| `/quote` | **AI quote assistant** (full-screen, mobile-first) |

## The quote assistant

Replaces a multi-page "pick your turnover band → pick your average sale → pick your MCC → …" tool with a single conversation that:

- extracts several facts from one sentence ("café in Leeds, ~15k a month") instead of asking one at a time
- reads a **photo or PDF of the current provider's statement** to pre-fill turnover, average sale and current costs
- asks at most one question per turn, as **tappable buttons** (`askChoice` client-side tool)
- shows an **itemised quote** inline (`generateQuote`, computed deterministically by `src/lib/pricing.ts`, never by the model), including savings vs the current provider and the exit-fee contribution
- captures contact details in an inline, pre-filled form and submits a lead with a handover summary (`collectContactDetails` → `submitEnquiry`)
- routes > £6.5m turnover to a corporate relationship manager instead of quoting

Key files: `src/lib/quote-agent.ts` (tools + instructions), `src/app/api/quote/route.ts`, `src/components/quote-chat.tsx`.

Deep links: `/quote?q=I%20run%20a%20pub` pre-sends a message; `/quote?upload=1` highlights the statement upload.

## Running locally

```bash
npm install
echo "AI_GATEWAY_API_KEY=..." >> .env.local   # Vercel AI Gateway key
npm run dev
```

Optional: `QUOTE_AGENT_MODEL` (default `anthropic/claude-haiku-5.5`, chosen for speed).

On Vercel, no key is needed: link the project and AI Gateway authenticates via OIDC.

All rates and figures are illustrative.
