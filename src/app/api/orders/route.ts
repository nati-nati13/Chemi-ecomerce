import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { DiscountCode } from "@/models/DiscountCode";
import { calcOrder } from "@/lib/shipping";
import type { Currency } from "@/lib/types";

const LineSchema = z.object({
  productId: z.string(),
  size: z.string(),
  qty: z.number().int().positive(),
});

const Schema = z.object({
  userId: z.string().optional(),
  guestEmail: z.string().email().optional(),
  items: z.array(LineSchema).min(1),
  currency: z.enum(["USD", "EUR", "GBP"]),
  discountCode: z.string().optional(),
  shippingAddress: z.object({
    line1: z.string(),
    city: z.string(),
    postcode: z.string(),
    country: z.string(),
  }),
});

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { userId, guestEmail, items, currency, discountCode, shippingAddress } = parsed.data;

  // resolve products + check stock server-side
  const resolvedItems = [];
  for (const line of items) {
    const product = await Product.findById(line.productId).lean();
    if (!product) return NextResponse.json({ error: `Product ${line.productId} not found` }, { status: 404 });
    if ((product as { stock: number }).stock < line.qty)
      return NextResponse.json({ error: `${(product as { title: string }).title} out of stock` }, { status: 409 });

    resolvedItems.push({
      productId: String((product as { _id: unknown })._id),
      slug: (product as { slug: string }).slug,
      title: (product as { title: string }).title,
      brand: (product as { brand: string }).brand,
      image: ((product as { images: string[] }).images ?? [])[0] ?? "",
      price: (product as { price: number }).price,
      size: line.size,
      qty: line.qty,
    });
  }

  const subtotalUsd = resolvedItems.reduce((s, l) => s + l.price * l.qty, 0);

  // validate discount
  let discountUsd = 0;
  let appliedCode: string | undefined;
  if (discountCode) {
    const dc = await DiscountCode.findOne({ code: discountCode.toUpperCase(), active: true });
    if (dc && !(dc.expiresAt && dc.expiresAt < new Date())) {
      discountUsd = dc.type === "percentage" ? (subtotalUsd * dc.value) / 100 : Math.min(dc.value, subtotalUsd);
      appliedCode = dc.code;
    }
  }

  const { shippingUsd, vatAmount, totalUsd } = calcOrder(subtotalUsd, discountUsd, currency as Currency);

  const order = await Order.create({
    userId,
    guestEmail,
    items: resolvedItems,
    currency,
    subtotalUsd,
    discountUsd,
    discountCode: appliedCode,
    shippingUsd,
    vatAmount,
    totalUsd,
    shippingAddress,
    status: "pending",
  });

  // decrement stock
  for (const line of items) {
    await Product.findByIdAndUpdate(line.productId, { $inc: { stock: -line.qty } });
  }

  // increment discount usage
  if (appliedCode) {
    await DiscountCode.updateOne({ code: appliedCode }, { $inc: { usageCount: 1 } });
  }

  return NextResponse.json({ orderId: order._id, status: order.status }, { status: 201 });
}
