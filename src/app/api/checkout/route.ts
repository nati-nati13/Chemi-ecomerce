import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getStripe } from "@/lib/stripe-client";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { DiscountCode } from "@/models/DiscountCode";
import { calcOrder } from "@/lib/shipping";
import { RATES } from "@/lib/currency";
import type { Currency } from "@/lib/types";

const LineSchema = z.object({
  productId: z.string(),
  size: z.string(),
  qty: z.number().int().positive(),
});

const Schema = z.object({
  items: z.array(LineSchema).min(1),
  currency: z.enum(["USD", "EUR", "GBP"]),
  discountCode: z.string().optional(),
});

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { items, currency, discountCode } = parsed.data;

  // server-side totals — never trust client
  let subtotalUsd = 0;
  for (const line of items) {
    const p = await Product.findById(line.productId).lean();
    if (!p) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    subtotalUsd += (p as { price: number }).price * line.qty;
  }

  let discountUsd = 0;
  if (discountCode) {
    const dc = await DiscountCode.findOne({ code: discountCode.toUpperCase(), active: true });
    if (dc) {
      discountUsd = dc.type === "percentage" ? (subtotalUsd * dc.value) / 100 : Math.min(dc.value, subtotalUsd);
    }
  }

  const { displayTotal } = calcOrder(subtotalUsd, discountUsd, currency as Currency);
  const amountCents = Math.round(displayTotal * 100);

  const stripe = getStripe();
  if (!stripe) {
    // no Stripe key — return mock client secret for local dev
    return NextResponse.json({
      clientSecret: "mock_pi_secret",
      mock: true,
      amountCents,
      currency: currency.toLowerCase(),
    });
  }

  const pi = await stripe.paymentIntents.create({
    amount: amountCents,
    currency: currency.toLowerCase(),
    automatic_payment_methods: { enabled: true },
    metadata: { discountCode: discountCode ?? "" },
  });

  return NextResponse.json({ clientSecret: pi.client_secret, mock: false });
}
