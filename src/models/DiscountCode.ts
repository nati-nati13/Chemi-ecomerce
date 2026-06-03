import { Schema, model, models } from "mongoose";

const DiscountCodeSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    type: { type: String, enum: ["percentage", "fixed"], required: true },
    value: { type: Number, required: true }, // percent (0–100) or USD fixed
    expiresAt: Date,
    usageLimit: Number,   // null = unlimited
    usageCount: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const DiscountCode = models.DiscountCode ?? model("DiscountCode", DiscountCodeSchema);
