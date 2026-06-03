import type { Metadata } from "next";
import { ShopView } from "@/components/shop-view";

export const metadata: Metadata = { title: "Shop All" };

export default function ShopPage() {
  return <ShopView />;
}
