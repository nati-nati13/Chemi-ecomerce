import { z } from "zod";

export const productListQuery = z.object({
  category: z.string().optional(),
  occasion: z.string().optional(),
  sort: z.enum(["new", "price-asc", "price-desc"]).optional(),
  q: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(60).default(24),
  cursor: z.string().optional(),
});

export const cartItem = z.object({
  productId: z.string(),
  slug: z.string(),
  title: z.string(),
  image: z.string(),
  price: z.number().positive(),
  color: z.string().optional(),
  qty: z.number().int().min(1).max(99),
});

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const signUpSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export const eventInput = z.object({
  type: z.enum(["view", "add_to_cart", "remove_from_cart", "purchase", "search", "ai_query", "visual_search"]),
  productId: z.string().optional(),
  sessionId: z.string().optional(),
  meta: z.record(z.string(), z.any()).optional(),
});
