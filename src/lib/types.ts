// ATELIER — domain types (mirrors ARCHITECTURE.md → forward ref to Mongoose schemas)

export type Currency = "USD" | "EUR" | "GBP";

export type Category = "dresses" | "bags" | "shoes" | "accessories" | "outfits";

export interface Product {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: Category;
  /** base price in USD; other currencies derived at display time */
  price: number;
  description: string;
  details: string[];
  image: string;
  /** warm gradient fallback shown behind the photo */
  tone: [string, string];
  colors: string[];
  sizes: string[];
  occasion: string;
  stock: number;
  lowStockThreshold: number;
  isNew?: boolean;
  editorial?: boolean;
}

export interface Look {
  id: string;
  title: string;
  /** short AI styling rationale */
  rationale: string;
  productIds: string[];
  source: "ai" | "editorial";
  tone: [string, string];
}

export interface CartLine {
  productId: string;
  size: string;
  qty: number;
}
