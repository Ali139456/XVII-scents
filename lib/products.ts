import type { Product } from "@/types";
import { fragranceProfileForSlug } from "@/lib/fragrance-profiles";
import { SEED_PRODUCTS } from "@/lib/seed-products";
import { createServerSupabase } from "@/lib/supabase/server";

function enrichProduct(p: Product): Product {
  const fp = fragranceProfileForSlug(p.slug);
  if (!fp) return p;
  return { ...p, fragranceProfile: fp };
}

function rowToProduct(row: Record<string, unknown>): Product | null {
  if (
    typeof row.id !== "string" ||
    typeof row.slug !== "string" ||
    typeof row.name !== "string" ||
    typeof row.description !== "string" ||
    typeof row.price !== "number" ||
    typeof row.image !== "string" ||
    typeof row.category !== "string" ||
    typeof row.stock !== "number" ||
    typeof row.popularity !== "number"
  ) {
    return null;
  }
  const tags = Array.isArray(row.tags)
    ? (row.tags as string[]).filter(
        (t): t is Product["tags"][number] =>
          t === "Best Seller" || t === "Hot" || t === "New",
      )
    : [];
  const cat = row.category as string;
  if (cat !== "Men" && cat !== "Women" && cat !== "Unisex") return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    price: row.price,
    image: row.image,
    category: cat,
    tags,
    stock: row.stock,
    popularity: row.popularity,
  };
}

export async function getProducts(): Promise<Product[]> {
  const supabase = createServerSupabase();
  if (!supabase) return SEED_PRODUCTS.map(enrichProduct);

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("name");

  if (error || !data?.length) return SEED_PRODUCTS.map(enrichProduct);

  const mapped = data
    .map((r) => rowToProduct(r as Record<string, unknown>))
    .filter((p): p is Product => p !== null);

  return (mapped.length ? mapped : SEED_PRODUCTS).map(enrichProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const all = await getProducts();
  return all.find((p) => p.slug === slug) ?? null;
}
