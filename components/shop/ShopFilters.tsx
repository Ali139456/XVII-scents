"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

export function ShopFilters() {
  const router = useRouter();
  const sp = useSearchParams();
  const [pending, startTransition] = useTransition();

  const set = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(sp.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      startTransition(() => {
        router.push(`/shop?${next.toString()}`);
      });
    },
    [router, sp],
  );

  return (
    <div className="mb-10 flex flex-col items-center gap-4 rounded-2xl border border-line bg-white/80 p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <label className="text-sm text-muted">Category</label>
        <select
          className="rounded-full border border-line bg-cream px-4 py-2 text-sm"
          value={sp.get("category") ?? ""}
          onChange={(e) => set("category", e.target.value)}
          disabled={pending}
        >
          <option value="">All</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Unisex">Unisex</option>
        </select>

        <label className="text-sm text-muted sm:ml-2">Sort</label>
        <select
          className="rounded-full border border-line bg-cream px-4 py-2 text-sm"
          value={sp.get("sort") ?? "popularity"}
          onChange={(e) => set("sort", e.target.value)}
          disabled={pending}
        >
          <option value="popularity">Popularity</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
      {pending && (
        <span className="text-center text-xs text-muted">Updating…</span>
      )}
    </div>
  );
}
