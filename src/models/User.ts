import mongoose, { Schema, model, models } from "mongoose";

const AddressSchema = new Schema(
  {
    line1: String,
    city: String,
    postcode: String,
    country: String,
  },
  { _id: false },
);

const StylePrefsSchema = new Schema(
  {
    aesthetics: [String],
    palette: [String],
    occasions: [String],
    fits: [String],
    sizes: [String],
  },
  { _id: false },
);

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: String,
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    currency: { type: String, enum: ["USD", "EUR", "GBP"], default: "USD" },
    addresses: [AddressSchema],
    stylePrefs: { type: StylePrefsSchema, default: () => ({}) },
    favorites: [String],     // product IDs
    savedLooks: [String],    // look IDs
  },
  { timestamps: true },
);

export const User = models.User ?? model("User", UserSchema);
