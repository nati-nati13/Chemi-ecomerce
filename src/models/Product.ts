import { Schema, model, models, type InferSchemaType } from "mongoose";

const ProductSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    compareAt: { type: Number },
    currency: { type: String, default: "USD" },
    images: { type: [String], default: [] },
    category: { type: String, required: true, index: true },
    tags: { type: [String], default: [], index: true },
    colors: [{ name: String, hex: String }],
    dimensions: {
      width: Number,
      height: Number,
      depth: Number,
      unit: { type: String, default: "cm" },
    },
    capacity: { type: Number, default: 0 },
    occasion: { type: [String], default: [] },
    material: { type: String, default: "" },
    stock: { type: Number, default: 0 },
    fits: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    isNew: { type: Boolean, default: false },
    embedding: { type: [Number], default: undefined },
    imageEmbedding: { type: [Number], default: undefined },
  },
  { timestamps: true, suppressReservedKeysWarning: true },
);

ProductSchema.index({ title: "text", description: "text", tags: "text" });

export type ProductDoc = InferSchemaType<typeof ProductSchema>;
export const ProductModel = models.Product || model("Product", ProductSchema);
