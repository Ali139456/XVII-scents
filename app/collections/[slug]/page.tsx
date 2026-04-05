import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { productsInCollection } from "@/lib/seed-products";
import { getProducts } from "@/lib/products";
import type { CollectionSlug } from "@/types";

const titles: Record<string, string> = {
  men: "Men Collection",
  women: "Women Collection",
  unisex: "Unisex Collection",
  premium: "Premium Collection",
  budget: "Budget Collection",
  "best-sellers": "Best Sellers",
};

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const t = titles[params.slug] ?? "Collection";
  return { title: t };
}

export default async function CollectionPage({
  params,
}: {
  params: { slug: string };
}) {
  const slug = params.slug as CollectionSlug;
  const allowed = Object.keys(titles);
  if (!allowed.includes(params.slug)) notFound();

  const remote = await getProducts();
  const fromRemote = remote.filter((p) => {
    switch (slug) {
      case "men":
        return p.category === "Men";
      case "women":
        return p.category === "Women";
      case "unisex":
        return p.category === "Unisex";
      case "premium":
        return p.price >= 10000;
      case "budget":
        return p.price < 7000;
      case "best-sellers":
        return p.tags.includes("Best Seller");
      default:
        return false;
    }
  });

  const list = fromRemote.length ? fromRemote : productsInCollection(params.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <h1 className="mb-4 text-center font-display text-4xl md:text-5xl md:text-left">
        {titles[params.slug]}
      </h1>
      <p className="mx-auto mb-12 max-w-2xl text-center text-muted md:mx-0 md:text-left">
        Handpicked extrait de parfum — luxury concentration, refined for daily
        wear or statement nights.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
