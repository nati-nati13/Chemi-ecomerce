import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { DiscountCode } from "@/models/DiscountCode";

const Schema = z.object({
  code: z.string().min(1),
  subtotalUsd: z.number().positive(),
});

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const { code, subtotalUsd } = parsed.data;
  const dc = await DiscountCode.findOne({ code: code.toUpperCase(), active: true });

  if (!dc) return NextResponse.json({ error: "Invalid code" }, { status: 404 });

  if (dc.expiresAt && dc.expiresAt < new Date())
    return NextResponse.json({ error: "Code expired" }, { status: 410 });

  if (dc.usageLimit != null && dc.usageCount >= dc.usageLimit)
    return NextResponse.json({ error: "Code exhausted" }, { status: 410 });

  const discountUsd =
    dc.type === "percentage" ? (subtotalUsd * dc.value) / 100 : Math.min(dc.value, subtotalUsd);

  return NextResponse.json({ code: dc.code, type: dc.type, value: dc.value, discountUsd });
}
