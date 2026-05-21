import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB, isDBConfigured } from "@/lib/db";
import { OrderModel } from "@/models/Order";
import { cartItem } from "@/lib/validators";

const createOrder = z.object({
  items: z.array(cartItem).min(1),
  address: z.object({
    fullName: z.string(),
    line1: z.string(),
    line2: z.string().optional(),
    city: z.string(),
    state: z.string().optional(),
    postalCode: z.string(),
    country: z.string(),
    phone: z.string().optional(),
  }),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = createOrder.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const total = parsed.data.items.reduce((s, i) => s + i.price * i.qty, 0);

  if (!isDBConfigured()) {
    return NextResponse.json({ ok: true, id: "mock-" + Date.now(), total, status: "pending" });
  }
  try {
    await connectDB();
    const order = await OrderModel.create({
      items: parsed.data.items,
      address: parsed.data.address,
      total,
      status: "pending",
    });
    return NextResponse.json({ ok: true, id: order._id, total, status: order.status });
  } catch (err) {
    console.error("orders POST failed", err);
    return NextResponse.json({ error: "Internal" }, { status: 500 });
  }
}

export async function GET() {
  if (!isDBConfigured()) return NextResponse.json({ items: [] });
  try {
    await connectDB();
    const items = await OrderModel.find().sort({ createdAt: -1 }).limit(50).lean();
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json({ items: [] });
  }
}
