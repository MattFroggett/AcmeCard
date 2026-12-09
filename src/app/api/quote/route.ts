import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  streamText,
  toUIMessageStream,
} from "ai";
import { metric } from "@vercel/functions";
import { QUOTE_INSTRUCTIONS, quoteTools, type QuoteUIMessage } from "@/lib/quote-agent";

export const maxDuration = 60;

const MODEL = process.env.QUOTE_AGENT_MODEL ?? "anthropic/claude-haiku-5.5";
const ALLOWED_FILE = /^data:(image\/(png|jpeg|webp|gif)|application\/pdf);base64,/;

/** Only accept inline data-URL attachments from the client; drop anything else. */
function sanitize(messages: QuoteUIMessage[]): QuoteUIMessage[] {
  return messages.slice(-40).map((m) => ({
    ...m,
    parts: m.parts.filter((p) => p.type !== "file" || ALLOWED_FILE.test(p.url)),
  }));
}

export async function POST(req: Request) {
  const started = Date.now();
  const { messages }: { messages: QuoteUIMessage[] } = await req.json();
  const hasAttachment = messages.at(-1)?.parts.some((p) => p.type === "file") ?? false;

  const result = streamText({
    model: MODEL,
    instructions: QUOTE_INSTRUCTIONS,
    messages: await convertToModelMessages(sanitize(messages), { tools: quoteTools }),
    tools: quoteTools,
    stopWhen: isStepCount(6),
    onEnd: ({ steps }) => {
      const toolNames = steps.flatMap((s) => s.toolCalls.map((c) => c.toolName));
      metric("quote_agent.turn_ms", Date.now() - started, { model: MODEL, attachment: String(hasAttachment) });
      if (toolNames.includes("generateQuote")) metric("quote_agent.quote_generated", 1, { model: MODEL });
      if (toolNames.includes("submitEnquiry")) metric("quote_agent.enquiry_submitted", 1, { model: MODEL });
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: (error) => {
        console.error("[quote-agent]", error);
        metric("quote_agent.error", 1, { model: MODEL });
        return "Sorry, something went wrong on our side. Please try again.";
      },
    }),
  });
}
