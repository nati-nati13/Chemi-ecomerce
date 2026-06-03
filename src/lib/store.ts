"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Currency } from "./types";

interface StoreState {
  currency: Currency;
  setCurrency: (c: Currency) => void;

  cart: CartLine[];
  addToCart: (productId: string, size: string, qty?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  setQty: (productId: string, size: string, qty: number) => void;
  clearCart: () => void;

  wishProducts: string[];
  wishLooks: string[];
  toggleWishProduct: (id: string) => void;
  toggleWishLook: (id: string) => void;

  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      currency: "USD",
      setCurrency: (currency) => set({ currency }),

      cart: [],
      addToCart: (productId, size, qty = 1) => {
        const cart = [...get().cart];
        const i = cart.findIndex((l) => l.productId === productId && l.size === size);
        if (i >= 0) cart[i] = { ...cart[i], qty: cart[i].qty + qty };
        else cart.push({ productId, size, qty });
        set({ cart, cartOpen: true });
      },
      removeFromCart: (productId, size) =>
        set({ cart: get().cart.filter((l) => !(l.productId === productId && l.size === size)) }),
      setQty: (productId, size, qty) =>
        set({
          cart: get()
            .cart.map((l) =>
              l.productId === productId && l.size === size ? { ...l, qty } : l,
            )
            .filter((l) => l.qty > 0),
        }),
      clearCart: () => set({ cart: [] }),

      wishProducts: [],
      wishLooks: [],
      toggleWishProduct: (id) => {
        const s = new Set(get().wishProducts);
        s.has(id) ? s.delete(id) : s.add(id);
        set({ wishProducts: [...s] });
      },
      toggleWishLook: (id) => {
        const s = new Set(get().wishLooks);
        s.has(id) ? s.delete(id) : s.add(id);
        set({ wishLooks: [...s] });
      },

      cartOpen: false,
      setCartOpen: (cartOpen) => set({ cartOpen }),
    }),
    { name: "atelier-store" },
  ),
);
