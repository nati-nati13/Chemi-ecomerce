import { Schema, model, models } from "mongoose";

const ReviewSchema = new Schema(
  {
    productId: { type: String, required: true },
    userId: String,
    authorName: String,
    rating: { type: Number, min: 1, max: 5, required: true },
    body: String,
    aiSummary: String, // Phase 5 fills this
  },
  { timestamps: true },
);

ReviewSchema.index({ productId: 1 });

export const Review = models.Review ?? model("Review", ReviewSchema);
