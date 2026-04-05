import { Hero } from "@/components/home/Hero";
import { TrustSignals } from "@/components/home/TrustSignals";
import { SectionHeading } from "@/components/home/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";
import { Testimonials } from "@/components/home/Testimonials";
import { CollectionsGrid } from "@/components/home/CollectionsGrid";
import { ServicesStrip } from "@/components/home/ServicesStrip";
import { getProducts } from "@/lib/products";

export default async function HomePage() {
  const products = await getProducts();
  const best = products.filter((p) => p.tags.includes("Best Seller")).slice(0, 4);
  const hot = products.filter((p) => p.tags.includes("Hot")).slice(0, 4);
  const newest = products.filter((p) => p.tags.includes("New")).slice(0, 4);

  return (
    <>
      <Hero />
      <TrustSignals />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="⭐ Best Sellers"
            subtitle="Our most-loved extrait picks — tested for performance and compliments."
            href="/collections/best-sellers"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {best.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white/70 border-y border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="🔥 Hot Selling"
            subtitle="Trending now — high sillage, unforgettable trails."
            href="/shop?tag=Hot"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hot.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="🆕 New Arrivals"
            subtitle="Fresh drops — limited batches while stock lasts."
            href="/shop?tag=New"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newest.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <ServicesStrip />
      <CollectionsGrid />
      <Testimonials />
    </>
  );
}
