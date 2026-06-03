import { Schema, model, models } from "mongoose";

const LineSchema = new Schema(
  {
    productId: String,
    slug: String,
    title: String,
    brand: String,
    image: String,
    price: Number,     // USD snapshot at time of purchase
    size: String,
    qty: Number,
  },
  { _id: false },
);

const AddressSchema = new Schema(
  { line1: String, city: String, postcode: String, country: String },
  { _id: false },
);

const OrderSchema = new Schema(
  {
    userId: String,                 // null for guest
    guestEmail: String,
    items: [LineSchema],
    currency: { type: String, enum: ["USD", "EUR", "GBP"] },
    subtotalUsd: Number,
    discountUsd: Number,
    discountCode: String,
    shippingUsd: Number,
    vatAmount: Number,              // in display currency
    totalUsd: Number,
    shippingAddress: AddressSchema,
    status: {
      type: String,
      enum: ["pending", "paid", "fulfilled", "shipped", "delivered", "refunded"],
      default: "pending",
    },
    stripePaymentIntentId: String,
  },
  { timestamps: true },
);

OrderSchema.index({ userId: 1 });
OrderSchema.index({ stripePaymentIntentId: 1 });

export const Order = models.Order ?? model("Order", OrderSchema);
