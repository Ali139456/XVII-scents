"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import clsx from "clsx";

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  const toggleWish = useWishlistStore((s) => s.toggle);
  const wish = useWishlistStore((s) => s.has(product.id));

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col rounded-2xl border border-line bg-white overflow-hidden shadow-sm hover:shadow-lift transition-shadow"
    >
      <Link href={`/product/${product.slug}`} className="block relative aspect-[4/5] bg-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:768px) 100vw, 25vw"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.tags.map((t) => (
            <span
              key={t}
              className={clsx(
                "text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full",
                t === "Best Seller" && "bg-ink text-cream",
                t === "Hot" && "bg-orange-600 text-white",
                t === "New" && "bg-emerald-700 text-white",
              )}
            >
              {t}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWish(product);
          }}
          className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/90 flex items-center justify-center shadow border border-line hover:bg-white"
          aria-label="Wishlist"
        >
          <Heart
            className={clsx("h-4 w-4", wish && "fill-red-500 stroke-red-500")}
          />
        </button>
      </Link>
      <div className="flex flex-1 flex-col p-5 text-center sm:text-left">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-display text-lg leading-snug group-hover:underline underline-offset-4">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">
          {product.description}
        </p>
        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-between sm:gap-2">
          <span className="text-lg font-semibold">
            Rs.{product.price.toLocaleString()}
          </span>
          <button
            type="button"
            onClick={() => add(product, 1)}
            className="w-full rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-cream hover:opacity-90 sm:w-auto"
          >
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}
