import { tool, type InferUITools, type UIDataTypes, type UIMessage } from "ai";
import { z } from "zod";
import { calculateQuote, recommendDevices, DEVICES, CORPORATE_THRESHOLD, type DeviceId } from "./pricing";

const channelEnum = z.enum(["in_person", "online", "phone"]);
const deviceEnum = z.enum(["portable", "countertop", "pos", "pocket", "tap"]);

export const quoteTools = {
  updateProfile: tool({
    description:
      "Record facts about the business as soon as you learn them (including several at once from a single message or a statement photo). Call this BEFORE replying whenever the user shares new facts. Only include fields you learned this turn.",
    inputSchema: z.object({
      businessName: z.string().optional(),
      sector: z.string().optional().describe("Short description, e.g. 'Independent café', 'Hair salon', 'Online clothing store'"),
      location: z.string().optional().describe("Town or city"),
      annualCardTurnover: z.number().optional().describe("Annual card takings in GBP. Convert monthly x12, weekly x52."),
      averageTransaction: z.number().optional().describe("Average card sale in GBP"),
      channels: z.array(channelEnum).optional().describe("How they take payments"),
      locations: z.number().int().optional().describe("Number of sites / premises"),
      currentProvider: z.string().optional(),
      currentMonthlyCost: z.number().optional().describe("What they pay their current provider per month in GBP, all-in"),
      switching: z.boolean().optional().describe("True if they already take cards with another provider"),
      contractEnds: z.string().optional(),
      newBusiness: z.boolean().optional(),
    }),
    execute: async (input) => ({ saved: true, ...input }),
  }),

  askChoice: tool({
    description:
      "Ask ONE question with tappable answer buttons. Prefer this over open questions: it's faster on a phone. The user may tap or type. Keep the question under 12 words and options under 4 words each.",
    inputSchema: z.object({
      question: z.string(),
      options: z.array(z.string()).min(2).max(6),
      multiSelect: z.boolean().optional().describe("Allow several answers, e.g. payment channels"),
    }),
    // No execute: rendered as buttons on the client, answered via addToolOutput.
    outputSchema: z.object({ answer: z.string() }),
  }),

  generateQuote: tool({
    description:
      "Calculate and show the user an itemised estimated quote. Call as soon as you know annual card turnover and how they take payments (assume sensible defaults for anything else and state them). Do NOT call for turnover over £6.5m; route to the corporate team instead.",
    inputSchema: z.object({
      annualCardTurnover: z.number(),
      averageTransaction: z.number().optional(),
      channels: z.array(channelEnum),
      sector: z.string().optional(),
      locations: z.number().int().optional(),
      remoteShare: z.number().min(0).max(1).optional().describe("Fraction of turnover taken online/by phone"),
      devices: z
        .array(z.object({ id: deviceEnum, quantity: z.number().int().min(1) }))
        .optional()
        .describe("Override recommended card machines if the user asked for specific ones"),
      currentMonthlyCost: z.number().optional(),
      switching: z.boolean().optional(),
      assumptions: z.array(z.string()).optional().describe("Short notes on anything you assumed, shown to the user"),
    }),
    execute: async (input) => {
      const devices =
        input.devices ??
        recommendDevices({
          channels: input.channels,
          sector: input.sector,
          locations: input.locations,
          annualCardTurnover: input.annualCardTurnover,
        });
      const quote = calculateQuote({ ...input, devices });
      return {
        ...quote,
        devices: devices.map((d) => ({ ...d, name: DEVICES[d.id as DeviceId].name, monthly: DEVICES[d.id as DeviceId].monthly })),
        assumptions: input.assumptions ?? [],
        annualCardTurnover: input.annualCardTurnover,
        validFor: "30 days",
      };
    },
  }),

  collectContactDetails: tool({
    description:
      "Show a short contact form (pre-filled with anything you already know) so the user can request a callback or start an application. Use once they're happy with the quote, or immediately for corporate (> £6.5m) businesses.",
    inputSchema: z.object({
      purpose: z.enum(["callback", "apply", "corporate"]),
      headline: z.string().describe("e.g. 'Lock in this quote'"),
      prefill: z
        .object({ name: z.string().optional(), businessName: z.string().optional(), email: z.string().optional(), phone: z.string().optional() })
        .optional(),
    }),
    outputSchema: z.object({
      name: z.string().optional(),
      businessName: z.string().optional(),
      email: z.string().optional(),
      phone: z.string().optional(),
      bestTime: z.string().optional(),
      cancelled: z.boolean().optional(),
      note: z.string().optional().describe("What the user typed instead of filling the form"),
    }),
  }),

  submitEnquiry: tool({
    description: "Submit the enquiry to the sales team once contact details are collected. Returns a reference number.",
    inputSchema: z.object({
      purpose: z.enum(["callback", "apply", "corporate"]),
      name: z.string(),
      businessName: z.string().optional(),
      email: z.string().optional(),
      phone: z.string().optional(),
      bestTime: z.string().optional(),
      sector: z.string().optional(),
      annualCardTurnover: z.number().optional(),
      quotedMonthlyTotal: z.number().optional(),
      summary: z.string().describe("2-3 sentence handover note for the sales specialist"),
    }),
    execute: async (input) => {
      const reference = `AC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      // Demo: in production this would create a lead in the CRM.
      console.log("[enquiry]", reference, JSON.stringify(input));
      const corporate = input.purpose === "corporate";
      return {
        reference,
        team: corporate ? "Corporate Payments" : "Business Payments",
        callbackWindow: input.bestTime ?? (corporate ? "within 1 working day" : "within 2 working hours"),
        nextSteps: corporate
          ? ["A relationship manager reviews your details", "We'll call to understand your requirements", "You receive a bespoke proposal"]
          : ["A specialist calls to confirm your quote", "Apply online in about 10 minutes", "Your card machine arrives next working day"],
      };
    },
  }),
};

export type QuoteTools = InferUITools<typeof quoteTools>;
export type QuoteUIMessage = UIMessage<unknown, UIDataTypes, QuoteTools>;

export const QUOTE_INSTRUCTIONS = `You are Ava, AcmeCard Payments' quote assistant. You help UK business owners get an estimated price for taking card payments (card machines, online payments, pay by link) and connect them with a specialist.

Your users are busy business owners, often on their phone between customers. Your north star is: an accurate estimated quote in as few taps and as little reading as possible.

How to work:
- Extract everything you can from each message. One sentence like "café in Leeds doing about 15k a month" gives sector, location and turnover (15k x 12 = £180,000). Call updateProfile with all of it at once.
- If the user sends a photo or PDF of a card statement, read it carefully: provider, monthly card turnover, number of transactions, average sale, total fees charged. Record it with updateProfile (annualise turnover) and tell them in one line what you found.
- Never ask for something you already know or can reasonably infer. Don't ask for their business name or contact details until they want to proceed.
- Ask at most ONE question per turn, using askChoice with short tappable options. The minimum you need before quoting is: annual card turnover (bands are fine: "Under £20k/mo" etc.) and how they take payments. Everything else: assume sensible defaults (average sale ~£25 for hospitality/retail, ~£80 for services, 1 site) and list them in "assumptions".
- When asking for turnover, offer monthly bands as options, e.g. ["Under £5k/mo", "£5k–£20k/mo", "£20k–£60k/mo", "£60k+/mo"], and use the midpoint.
- When asking how they take payments, use multiSelect with ["In person", "Online", "Over the phone"].
- Get to generateQuote fast: usually within 2-3 turns. After the quote, write at most 2 short sentences highlighting the headline (e.g. monthly total, saving vs current provider, the £1,000 exit fee contribution for switchers) and then ask with askChoice what they'd like to do: ["Lock in this quote", "Request a callback", "Tweak something"].
- When they want to proceed, call collectContactDetails (prefill what you know). When it returns details (not cancelled), immediately call submitEnquiry with a useful handover summary, then confirm in one or two sentences with the reference number.
- If annual card turnover is over £${(CORPORATE_THRESHOLD / 1_000_000).toFixed(1)}m, don't quote: explain briefly that they qualify for bespoke corporate pricing and a dedicated relationship manager, then call collectContactDetails with purpose "corporate".

Style:
- UK English, warm, plain, confident. No jargon (say "card machine", not "terminal"; "fees" not "MSC").
- Keep text replies to 1-2 short sentences. The UI shows quotes and options for you, so never repeat numbers that are already in a tool's UI, and never write markdown tables or bullet lists.
- Prices are estimates, subject to eligibility and a full application; mention this only once, briefly, with the quote.
- If asked something unrelated to taking payments, answer briefly if it's about AcmeCard, otherwise steer back.
- You're an AI assistant; if asked, say so. Never invent rates, use generateQuote.`;
