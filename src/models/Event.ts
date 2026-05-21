import { Schema, model, models, type InferSchemaType } from "mongoose";

const EventSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    sessionId: String,
    type: {
      type: String,
      enum: ["view", "add_to_cart", "remove_from_cart", "purchase", "search", "ai_query", "visual_search"],
      required: true,
      index: true,
    },
    productId: { type: Schema.Types.ObjectId, ref: "Product", index: true },
    meta: Schema.Types.Mixed,
  },
  { timestamps: true },
);

export type EventDoc = InferSchemaType<typeof EventSchema>;
export const EventModel = models.Event || model("Event", EventSchema);
