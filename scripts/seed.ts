import "dotenv/config";
import mongoose from "mongoose";
import { products } from "../src/lib/mock-data";
import { ProductModel } from "../src/models/Product";

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI not set in .env.local");
    process.exit(1);
  }
  await mongoose.connect(uri);
  console.log("Connected to", uri);

  await ProductModel.deleteMany({});
  await ProductModel.insertMany(products);
  console.log(`Inserted ${products.length} products`);

  await mongoose.disconnect();
  console.log("Done");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
