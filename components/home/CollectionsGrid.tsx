import Link from "next/link";

const cols = [
  { slug: "men", title: "Men", blurb: "Bold & refined" },
  { slug: "women", title: "Women", blurb: "Radiant signatures" },
  { slug: "unisex", title: "Unisex", blurb: "Shared luxury" },
  { slug: "premium", title: "Premium", blurb: "Iconic extrait" },
  { slug: "budget", title: "Budget", blurb: "Under Rs.7,000" },
  { slug: "best-sellers", title: "Best Sellers", blurb: "Crowd favorites" },
];

export function CollectionsGrid() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl text-center mb-4">
          Collections
        </h2>
        <p className="text-center text-muted max-w-xl mx-auto mb-14">
          Curated edits for every mood — from everyday freshness to statement
          ouds.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cols.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className="group flex flex-col items-center text-center sm:items-stretch sm:text-left rounded-2xl border border-line bg-white p-6 sm:p-8 shadow-sm hover:shadow-lift transition-all hover:-translate-y-0.5"
            >
              <h3 className="font-display text-2xl">{c.title}</h3>
              <p className="text-muted mt-2 text-sm">{c.blurb}</p>
              <span className="inline-block mt-6 text-sm font-semibold group-hover:underline underline-offset-4 mx-auto sm:mx-0">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
