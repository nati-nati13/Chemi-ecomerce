export type Currency = "USD" | "EUR" | "GBP";

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
  unit: "cm" | "in";
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  compareAt?: number;
  currency: Currency;
  images: string[];
  category: string;
  tags: string[];
  colors: { name: string; hex: string }[];
  dimensions: Dimensions;
  capacity: number;
  occasion: string[];
  material: string;
  stock: number;
  fits: string[];
  featured?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  price: number;
  image: string;
  color?: string;
  qty: number;
}

export interface Address {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export type OrderStatus =
  | "pending"
  | "paid"
  | "fulfilled"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  address: Address;
  createdAt: string;
  trackingNumber?: string;
}

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  products?: string[];
  createdAt?: string;
}
