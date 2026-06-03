import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { seedIfEmpty } from "@/lib/seed";
import { Product } from "@/models/Product";

export async function GET(req: NextRequest) {
  await connectDB();
  await seedIfEmpty();

  const { searchParams } = req.nextUrl;
  const category = searchParams.get("category");
  const q = searchParams.get("q");

  const filter: Record<string, unknown> = { published: true };
  if (category) filter.category = category;
  if (q) filter.$or = [
    { title: { $regex: q, $options: "i" } },
    { brand: { $regex: q, $options: "i" } },
    { colors: { $regex: q, $options: "i" } },
    { occasion: { $regex: q, $options: "i" } },
  ];

  const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const product = await Product.create(body);
  return NextResponse.json(product, { status: 201 });
}
