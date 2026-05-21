import { NextResponse } from "next/server";
import { connectDB, isDBConfigured } from "@/lib/db";
import { ProductModel } from "@/models/Product";
import { productListQuery } from "@/lib/validators";
import { products as mockProducts } from "@/lib/mock-data";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const parsed = productListQuery.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { category, occasion, sort, q, limit } = parsed.data;

  if (!isDBConfigured()) {
    // Fallback to mock when DB not connected
    let list = [...mockProducts];
    if (category) list = list.filter((p) => p.category === category);
    if (occasion) list = list.filter((p) => p.occasion.includes(occasion));
    if (q) {
      const lower = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) || p.description.toLowerCase().includes(lower),
      );
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "new") list.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    return NextResponse.json({ items: list.slice(0, limit), source: "mock" });
  }

  try {
    await connectDB();
    const filter: Record<string, unknown> = {};
    if (category) filter.category = category;
    if (occasion) filter.occasion = occasion;
    if (q) filter.$text = { $search: q };
    const sortMap: Record<string, Record<string, 1 | -1>> = {
      new: { createdAt: -1 },
      "price-asc": { price: 1 },
      "price-desc": { price: -1 },
    };
    const items = await ProductModel.find(filter)
      .sort(sort ? sortMap[sort] : { featured: -1, createdAt: -1 })
      .limit(limit)
      .lean();
    return NextResponse.json({ items, source: "db" });
  } catch (err) {
    console.error("products GET failed", err);
    return NextResponse.json({ items: mockProducts.slice(0, limit), source: "fallback" });
  }
}
