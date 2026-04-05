"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types";

interface WishlistState {
  ids: string[];
  toggle: (product: Product) => void;
  has: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (product) => {
        const ids = get().ids;
        if (ids.includes(product.id)) {
          set({ ids: ids.filter((i) => i !== product.id) });
        } else {
          set({ ids: [...ids, product.id] });
        }
      },
      has: (id) => get().ids.includes(id),
    }),
    { name: "xvii-wishlist" },
  ),
);
