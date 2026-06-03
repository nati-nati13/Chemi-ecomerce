import { Schema, model, models } from "mongoose";

const ProductSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    brand: { type: String, required: true },
    category: {
      type: String,
      enum: ["dresses", "bags", "shoes", "accessories", "outfits"],
      required: true,
    },
    price: { type: Number, required: true }, // USD base
    description: String,
    details: [String],
    images: [String],
    // warm gradient tone for fallback display
    tone: [String],
    colors: [String],
    sizes: [String],
    occasion: String,
    stock: { type: Number, default: 0 },
    lowStockThreshold: { type: Number, default: 3 },
    isNew: Boolean,
    editorial: Boolean,
    // Phase 5: vector embedding for semantic search
    embedding: [Number],
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

ProductSchema.index({ slug: 1 });
ProductSchema.index({ category: 1 });
ProductSchema.index({ published: 1 });

export const Product = models.Product ?? model("Product", ProductSchema);
