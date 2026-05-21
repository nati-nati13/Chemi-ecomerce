import { Schema, model, models, type InferSchemaType } from "mongoose";

const ChatSessionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    sessionId: String,
    messages: [
      {
        role: { type: String, enum: ["user", "assistant", "system"], required: true },
        content: String,
        productIds: [{ type: Schema.Types.ObjectId, ref: "Product" }],
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

export type ChatSessionDoc = InferSchemaType<typeof ChatSessionSchema>;
export const ChatSessionModel = models.ChatSession || model("ChatSession", ChatSessionSchema);
