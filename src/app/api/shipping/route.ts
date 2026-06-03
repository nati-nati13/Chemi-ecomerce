import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { calcOrder } from "@/lib/shipping";
import type { Currency } from "@/lib/types";

const Schema = z.object({
  subtotalUsd: z.number().nonnegative(),
  discountUsd: z.number().nonnegative().default(0),
  currency: z.enum(["USD", "EUR", "GBP"]),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const { subtotalUsd, discountUsd, currency } = parsed.data;
  return NextResponse.json(calcOrder(subtotalUsd, discountUsd, currency as Currency));
}
