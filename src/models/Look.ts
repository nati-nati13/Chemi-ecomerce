import { Schema, model, models } from "mongoose";

const LookSchema = new Schema(
  {
    title: String,
    rationale: String,
    productIds: [String],
    source: { type: String, enum: ["ai", "editorial"], default: "editorial" },
    tone: [String],
    ownerId: String, // null = shared/editorial
  },
  { timestamps: true },
);

export const Look = models.Look ?? model("Look", LookSchema);
