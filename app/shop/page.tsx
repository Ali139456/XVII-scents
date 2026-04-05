import { ProductCard } from "@/components/product/ProductCard";
import { getProducts } from "@/lib/products";
import { ShopFilters } from "@/components/shop/ShopFilters";
import type { Category } from "@/types";

type SP = {
  q?: string;
  category?: string;
  sort?: string;
  tag?: string;
};

export const metadata = {
  title: "Shop",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SP;
}) {
  let list = await getProducts();
  const q = searchParams.q?.toLowerCase().trim();
  const cat = searchParams.category as Category | undefined;
  const tag = searchParams.tag;
  const sort = searchParams.sort ?? "popularity";

  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }
  if (cat && ["Men", "Women", "Unisex"].includes(cat)) {
    list = list.filter((p) => p.category === cat);
  }
  if (tag === "Hot" || tag === "New" || tag === "Best Seller") {
    list = list.filter((p) => p.tags.includes(tag));
  }

  if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  else if (sort === "price-desc")
    list = [...list].sort((a, b) => b.price - a.price);
  else list = [...list].sort((a, b) => b.popularity - a.popularity);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="mb-10 max-w-2xl mx-auto text-center md:mx-0 md:text-left">
        <h1 className="font-display text-4xl md:text-5xl">Shop</h1>
        <p className="text-muted mt-3">
          Filter by category, sort by price or popularity, and find your next
          signature.
        </p>
      </div>

      <ShopFilters />

      <p className="text-sm text-muted mb-8 text-center md:text-left">
        {list.length} products
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {list.length === 0 && (
        <p className="text-center text-muted py-20">No products match your filters.</p>
      )}
    </div>
  );
}
