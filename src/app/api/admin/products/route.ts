import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { connectDB } from "@/lib/db";
import { ProductModel } from "@/models/Product";

async function requireAdmin() {
  const session = await auth();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}

export async function GET() {
  const deny = await requireAdmin();
  if (deny) return deny;

  await connectDB();
  const items = await ProductModel.find().sort({ createdAt: -1 }).limit(200).lean();
  return NextResponse.json({ items });
}

const productInput = z.object({
  slug: z.string().min(1).max(200),
  title: z.string().min(1).max(300),
  description: z.string().min(1),
  price: z.number().positive(),
  compareAt: z.number().positive().optional(),
  currency: z.enum(["USD", "EUR", "GBP"]).default("USD"),
  images: z.array(z.string().url()).default([]),
  category: z.string().min(1),
  tags: z.array(z.string()).default([]),
  colors: z.array(z.object({ name: z.string(), hex: z.string() })).default([]),
  material: z.string().default(""),
  stock: z.number().int().min(0).default(0),
  featured: z.boolean().default(false),
  isNew: z.boolean().default(false),
});

export async function POST(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;

  const body = await req.json().catch(() => null);
  const parsed = productInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await connectDB();

  const existing = await ProductModel.findOne({ slug: parsed.data.slug }).lean();
  if (existing) {
    return NextResponse.json({ error: "Slug already taken" }, { status: 409 });
  }

  const product = await ProductModel.create(parsed.data);
  return NextResponse.json({ item: product }, { status: 201 });
}
