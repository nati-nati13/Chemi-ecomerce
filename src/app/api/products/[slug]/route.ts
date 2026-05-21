import { NextResponse } from "next/server";
import { connectDB, isDBConfigured } from "@/lib/db";
import { ProductModel } from "@/models/Product";
import { getProductBySlug } from "@/lib/mock-data";

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  if (!isDBConfigured()) {
    const p = getProductBySlug(slug);
    if (!p) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ item: p, source: "mock" });
  }

  try {
    await connectDB();
    const p = await ProductModel.findOne({ slug }).lean();
    if (!p) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ item: p, source: "db" });
  } catch (err) {
    console.error("product GET failed", err);
    const p = getProductBySlug(slug);
    if (!p) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ item: p, source: "fallback" });
  }
}
