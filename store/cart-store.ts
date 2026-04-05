"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Product } from "@/types";
import { applyPromo, discountAmount } from "@/lib/promo";

interface CartState {
  lines: CartLine[];
  promoCode: string | null;
  add: (product: Product, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, quantity: number) => void;
  setPromo: (code: string | null) => void;
  clear: () => void;
  subtotal: () => number;
  discount: () => number;
  total: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      promoCode: null,
      add: (product, qty = 1) => {
        set((s) => {
          const i = s.lines.findIndex((l) => l.product.id === product.id);
          if (i >= 0) {
            const next = [...s.lines];
            next[i] = {
              ...next[i],
              quantity: Math.min(
                next[i].quantity + qty,
                product.stock,
              ),
            };
            return { lines: next };
          }
          return {
            lines: [...s.lines, { product, quantity: Math.min(qty, product.stock) }],
          };
        });
      },
      remove: (productId) =>
        set((s) => ({
          lines: s.lines.filter((l) => l.product.id !== productId),
        })),
      setQty: (productId, quantity) => {
        if (quantity < 1) {
          get().remove(productId);
          return;
        }
        set((s) => ({
          lines: s.lines.map((l) =>
            l.product.id === productId
              ? { ...l, quantity: Math.min(quantity, l.product.stock) }
              : l,
          ),
        }));
      },
      setPromo: (code) => set({ promoCode: code }),
      clear: () => set({ lines: [], promoCode: null }),
      subtotal: () =>
        get().lines.reduce(
          (acc, l) => acc + l.product.price * l.quantity,
          0,
        ),
      discount: () => {
        const sub = get().subtotal();
        const p = applyPromo(get().promoCode ?? undefined);
        if (!p) return 0;
        return discountAmount(sub, p.percent);
      },
      total: () => Math.max(0, get().subtotal() - get().discount()),
    }),
    { name: "xvii-cart" },
  ),
);
