import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS, LOOKS } from "@/lib/data";

// Phase 5 full: replace with streamText from 'ai' using Vercel AI Gateway
// Fallback: keyword-based mock that returns a structured look

function pickLook(input: string) {
  const t = input.toLowerCase();
  if (t.includes("work") || t.includes("office") || t.includes("day")) return LOOKS[1];
  if (t.includes("weekend") || t.includes("casual") || t.includes("city")) return LOOKS[2];
  return LOOKS[0];
}

export async function POST(req: NextRequest) {
  const { messages } = await req.json();
  const lastMsg: string = messages?.at(-1)?.content ?? "";

  // real AI path
  if (process.env.AI_GATEWAY_API_KEY) {
    try {
      const { streamText } = await import("ai");
      const { createOpenAI } = await import("@ai-sdk/openai");

      const openai = createOpenAI({
        baseURL: "https://gateway.ai.cloudflare.com/v1",
        apiKey: process.env.AI_GATEWAY_API_KEY,
      });

      const productContext = PRODUCTS.map(
        (p) => `${p.title} by ${p.brand} — ${p.category}, $${p.price}, ${p.occasion}`,
      ).join("\n");

      const result = streamText({
        model: openai("claude-sonnet-4-6"),
        system: `You are ATELIER's private fashion stylist. Compose complete outfit looks from this catalogue:\n\n${productContext}\n\nAlways suggest 3 products that work together. Be brief, confident, tasteful.`,
        messages,
      });

      return result.toTextStreamResponse();
    } catch {
      // fall through to mock
    }
  }

  // mock fallback
  const look = pickLook(lastMsg);
  const products = look.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const text = `${look.title} — ${look.rationale} I'd suggest: ${products.map((p) => p!.title).join(", ")}.`;

  return NextResponse.json({
    role: "assistant",
    content: text,
    look: {
      id: look.id,
      title: look.title,
      rationale: look.rationale,
      productIds: look.productIds,
      tone: look.tone,
      source: look.source,
    },
  });
}
