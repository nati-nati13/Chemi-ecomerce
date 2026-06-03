import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const Schema = z.object({
  title: z.string().optional(),
  keywords: z.string().optional(),
  category: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const { title = "", keywords = "", category = "" } = parsed.data;

  // real AI path
  if (process.env.AI_GATEWAY_API_KEY) {
    try {
      const { generateText } = await import("ai");
      const { createOpenAI } = await import("@ai-sdk/openai");

      const openai = createOpenAI({
        baseURL: "https://gateway.ai.cloudflare.com/v1",
        apiKey: process.env.AI_GATEWAY_API_KEY,
      });

      const { text } = await generateText({
        model: openai("claude-sonnet-4-6"),
        prompt: `Write a luxury fashion product description for an ATELIER store.
Title: ${title}
Category: ${category}
Keywords: ${keywords}

2–3 sentences. Quiet luxury tone. No adjective overload. No exclamation marks.`,
      });

      return NextResponse.json({ description: text });
    } catch {
      // fall through to mock
    }
  }

  // mock fallback
  const description =
    `${title || "This piece"} is composed for the considered wardrobe — ` +
    `${keywords || "quiet, tailored, enduring"}. ` +
    `Cut from the finest materials and finished by hand, it moves with intention. ` +
    `A quiet statement that earns its place season after season.`;

  return NextResponse.json({ description });
}
