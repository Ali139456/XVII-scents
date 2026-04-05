"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, MessageCircle } from "lucide-react";
import type { Product } from "@/types";
import { useCartStore } from "@/store/cart-store";
import { buildWhatsAppUrl, orderLineItem } from "@/lib/whatsapp";
import { ProductFragranceProfile } from "@/components/product/ProductFragranceProfile";
import clsx from "clsx";

const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";

export function ProductView({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const add = useCartStore((s) => s.add);

  const lineTotal = product.price * qty;
  const msg = [
    "Hello XVII Scents, I'd like to place an order:",
    orderLineItem(product.name, qty, lineTotal),
    "",
    `Please confirm availability and delivery to my city.`,
  ].join("\n");

  const waUrl = wa ? buildWhatsAppUrl(wa, msg) : "#";

  return (
    <div className="w-full space-y-0">
      <div className="grid items-start gap-10 pb-10 sm:gap-12 sm:pb-12 lg:grid-cols-2 lg:gap-16 lg:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative aspect-[4/5] max-w-md mx-auto w-full rounded-2xl overflow-hidden border border-line bg-cream shadow-lift lg:sticky lg:top-28 lg:max-w-none lg:mx-0"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width:1024px) 100vw, 50vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        </motion.div>

        <div className="text-center md:text-left">
          <div className="mb-4 flex flex-wrap justify-center gap-2 md:justify-start">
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
          <h1 className="font-display text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.08] tracking-tight">
            {product.name}
          </h1>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm md:justify-start">
            <span className="text-muted">{product.category}</span>
            <span className="text-gold/80" aria-hidden>
              ·
            </span>
            <span className="font-medium text-gold tracking-wide uppercase text-xs">
              Extrait de Parfum
            </span>
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mt-8 rounded-2xl border border-gold/25 bg-gradient-to-br from-white to-cream/80 px-5 py-7 shadow-sm sm:px-6"
          >
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">
              The story
            </p>
            <p className="text-lg font-light leading-relaxed text-ink/88 md:text-xl">
              {product.description}
            </p>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-baseline justify-center gap-3 md:justify-start">
            <p className="text-3xl font-semibold tabular-nums md:text-4xl">
              Rs.{product.price.toLocaleString()}
            </p>
            <span className="text-sm text-muted">PKR</span>
          </div>
          <p className="mt-2 text-center text-sm text-muted md:text-left">
            {product.stock > 0 ? (
              <>
                <span className="text-emerald-800 font-medium">
                  {product.stock} in stock
                </span>
                {" · "}
                Ready to ship
              </>
            ) : (
              "Out of stock"
            )}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4 md:items-center md:justify-start">
            <span className="text-sm font-medium text-muted sm:min-w-[4.5rem] sm:text-left">
              Quantity
            </span>
            <div className="inline-flex items-center rounded-full border border-line bg-white shadow-sm">
              <button
                type="button"
                className="p-3 hover:bg-cream rounded-l-full transition-colors"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="px-6 tabular-nums font-medium">{qty}</span>
              <button
                type="button"
                className="p-3 hover:bg-cream rounded-r-full transition-colors"
                onClick={() =>
                  setQty((q) => Math.min(product.stock, q + 1))
                }
                aria-label="Increase"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 flex w-full max-w-md mx-auto flex-col gap-3 pb-2 sm:max-w-none sm:mx-0 md:flex-row md:gap-4 lg:pb-0">
            <button
              type="button"
              disabled={product.stock < 1}
              onClick={() => add(product, qty)}
              className="w-full flex-1 rounded-full bg-ink py-4 text-sm font-semibold text-cream shadow-lift transition-opacity hover:opacity-95 disabled:opacity-40 md:min-w-0"
            >
              Add to cart
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full flex-1 items-center justify-center gap-2 rounded-full border-2 border-gold/50 bg-white py-4 text-sm font-semibold text-ink transition-colors hover:border-gold hover:bg-cream/50 md:min-w-0"
            >
              <MessageCircle className="h-5 w-5 text-gold" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {product.fragranceProfile && (
        <ProductFragranceProfile profile={product.fragranceProfile} />
      )}
    </div>
  );
}
