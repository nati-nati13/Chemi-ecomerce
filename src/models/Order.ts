import { Schema, model, models, type InferSchemaType } from "mongoose";

const OrderItemSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    slug: String,
    title: String,
    image: String,
    color: String,
    price: Number,
    qty: Number,
  },
  { _id: false },
);

const OrderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    items: { type: [OrderItemSchema], default: [] },
    total: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    status: {
      type: String,
      enum: ["pending", "paid", "fulfilled", "shipped", "delivered", "cancelled", "refunded"],
      default: "pending",
    },
    stripeSessionId: String,
    address: {
      fullName: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
      phone: String,
    },
    trackingNumber: String,
  },
  { timestamps: true },
);

export type OrderDoc = InferSchemaType<typeof OrderSchema>;
export const OrderModel = models.Order || model("Order", OrderSchema);
