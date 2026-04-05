"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { applyPromo } from "@/lib/promo";

export function CartClient() {
  const lines = useCartStore((s) => s.lines);
  const remove = useCartStore((s) => s.remove);
  const setQty = useCartStore((s) => s.setQty);
  const promoCode = useCartStore((s) => s.promoCode);
  const setPromo = useCartStore((s) => s.setPromo);
  const subtotal = useCartStore((s) => s.subtotal());
  const discount = useCartStore((s) => s.discount());
  const total = useCartStore((s) => s.total());

  const applied = applyPromo(promoCode ?? undefined);

  if (lines.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-white p-12 text-center">
        <p className="text-muted mb-6">Your cart is empty.</p>
        <Link
          href="/shop"
          className="inline-flex rounded-full bg-ink text-cream px-8 py-3 text-sm font-semibold"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        {lines.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-white p-4 text-center shadow-sm sm:flex-row sm:items-start sm:text-left"
          >
            <Link
              href={`/product/${product.slug}`}
              className="relative h-40 w-32 shrink-0 overflow-hidden rounded-xl bg-cream sm:h-36 sm:w-28"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="128px"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                href={`/product/${product.slug}`}
                className="font-display text-lg hover:underline"
              >
                {product.name}
              </Link>
              <p className="mt-1 text-sm text-muted">
                Rs.{product.price.toLocaleString()} each
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
                <label className="text-sm">Qty</label>
                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(e) =>
                    setQty(product.id, parseInt(e.target.value, 10) || 1)
                  }
                  className="w-20 rounded-lg border border-line px-2 py-1 text-sm"
                />
                <button
                  type="button"
                  onClick={() => remove(product.id)}
                  className="text-sm text-red-700 hover:underline sm:ml-auto"
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="w-full border-t border-line pt-3 text-center text-base font-semibold tabular-nums sm:w-auto sm:border-t-0 sm:pt-0 sm:text-right">
              Rs.{(product.price * quantity).toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      <aside className="rounded-2xl border border-line bg-cream/80 p-6 h-fit shadow-sm lg:sticky lg:top-28">
        <h2 className="font-display text-xl mb-4">Summary</h2>
        <label className="block text-sm font-medium mb-2">Promo code</label>
        <div className="flex gap-2 mb-2">
          <input
            value={promoCode ?? ""}
            onChange={(e) =>
              setPromo(e.target.value.trim() ? e.target.value : null)
            }
            placeholder="XVII10"
            className="flex-1 rounded-full border border-line px-4 py-2 text-sm bg-white"
          />
        </div>
        {applied && (
          <p className="text-xs text-emerald-800 mb-4">{applied.label}</p>
        )}
        <div className="space-y-2 text-sm border-t border-line pt-4">
          <div className="flex justify-between">
            <span className="text-muted">Subtotal</span>
            <span>Rs.{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Discount</span>
            <span>- Rs.{discount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold pt-2">
            <span>Total</span>
            <span>Rs.{total.toLocaleString()}</span>
          </div>
        </div>
        <Link
          href="/checkout"
          className="mt-6 block text-center rounded-full bg-ink text-cream py-3.5 text-sm font-semibold hover:opacity-95"
        >
          Checkout
        </Link>
        <Link
          href="/shop"
          className="mt-3 block text-center text-sm text-muted hover:text-ink"
        >
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
