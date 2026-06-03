/**
 * Idempotent seed — safe to run on every dev boot.
 * Skips if collection already has data.
 */
import { connectDB } from "./db";
import { Product } from "@/models/Product";
import { Look } from "@/models/Look";
import { DiscountCode } from "@/models/DiscountCode";
import { PRODUCTS as MOCK_PRODUCTS, LOOKS as MOCK_LOOKS } from "./data";

export async function seedIfEmpty() {
  await connectDB();

  const count = await Product.countDocuments();
  if (count > 0) return; // already seeded

  await Product.insertMany(
    MOCK_PRODUCTS.map((p) => ({
      slug: p.slug,
      title: p.title,
      brand: p.brand,
      category: p.category,
      price: p.price,
      description: p.description,
      details: p.details,
      images: [p.image],
      tone: p.tone,
      colors: p.colors,
      sizes: p.sizes,
      occasion: p.occasion,
      stock: p.stock,
      lowStockThreshold: p.lowStockThreshold,
      isNew: p.isNew ?? false,
      editorial: p.editorial ?? false,
      published: true,
    })),
  );

  await Look.insertMany(
    MOCK_LOOKS.map((l) => ({
      title: l.title,
      rationale: l.rationale,
      productIds: l.productIds,
      source: l.source,
      tone: l.tone,
    })),
  );

  await DiscountCode.insertMany([
    { code: "ATELIER10", type: "percentage", value: 10, active: true },
    { code: "VIP20", type: "percentage", value: 20, usageLimit: 200, active: true },
    { code: "WELCOME", type: "fixed", value: 50, active: true },
  ]);

  console.log("[seed] atelier DB seeded");
}
