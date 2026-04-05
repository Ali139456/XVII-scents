"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart-store";
import type { PaymentMethod } from "@/types";

export function CheckoutForm() {
  const router = useRouter();
  const lines = useCartStore((s) => s.lines);
  const promoCode = useCartStore((s) => s.promoCode);
  const subtotal = useCartStore((s) => s.subtotal());
  const discount = useCartStore((s) => s.discount());
  const total = useCartStore((s) => s.total());
  const clear = useCartStore((s) => s.clear);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("easypaisa");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const codAdvance = Math.ceil(total * 0.1);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (lines.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          email: email || undefined,
          phone,
          address,
          city,
          paymentMethod: payment,
          promoCode: promoCode ?? undefined,
          lines,
          subtotal,
          discount,
          total,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Order failed");
      clear();
      router.push(`/checkout/success?order=${data.orderId ?? "ok"}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (lines.length === 0) {
    return (
      <p className="text-center text-muted md:text-left">
        Your cart is empty.{" "}
        <a href="/shop" className="underline">
          Shop fragrances
        </a>
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-5 text-left">
        <h2 className="text-center font-display text-2xl md:text-left">
          Shipping & contact
        </h2>
        <div>
          <label className="block text-sm font-medium mb-1">Full name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="For order confirmation"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone *</label>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Address *</label>
          <textarea
            required
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">City *</label>
          <input
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm"
          />
        </div>

        <h2 className="pt-4 text-center font-display text-2xl md:text-left">
          Payment
        </h2>
        <div className="space-y-3">
          <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-line p-4 bg-white">
            <input
              type="radio"
              name="pay"
              checked={payment === "easypaisa"}
              onChange={() => setPayment("easypaisa")}
            />
            <span>
              <span className="font-medium">EasyPaisa</span>
              <span className="block text-sm text-muted mt-1">
                Pay securely via EasyPaisa. Instructions sent after order.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-line p-4 bg-white">
            <input
              type="radio"
              name="pay"
              checked={payment === "cod"}
              onChange={() => setPayment("cod")}
            />
            <span>
              <span className="font-medium">Cash on Delivery (COD)</span>
              <span className="block text-sm text-muted mt-1">
                Pay when you receive your order.
              </span>
            </span>
          </label>
        </div>

        {payment === "cod" && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
            <strong>COD policy:</strong> A{" "}
            <strong>10% advance (Rs.{codAdvance.toLocaleString()})</strong> via
            EasyPaisa is required before we dispatch your order. Our team will
            WhatsApp you the payment details after confirmation.
          </div>
        )}

        {error && (
          <p className="text-sm text-red-700" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-ink text-cream py-4 text-sm font-semibold disabled:opacity-50"
        >
          {loading ? "Placing order…" : "Confirm order"}
        </button>
      </div>

      <aside className="h-fit rounded-2xl border border-line bg-cream/80 p-6 text-center shadow-sm md:text-left lg:sticky lg:top-28">
        <h3 className="mb-4 font-display text-xl">Order summary</h3>
        <ul className="space-y-3 text-sm border-b border-line pb-4 mb-4">
          {lines.map(({ product, quantity }) => (
            <li key={product.id} className="flex justify-between gap-4">
              <span className="text-muted">
                {product.name} × {quantity}
              </span>
              <span className="tabular-nums">
                Rs.{(product.price * quantity).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
        <div className="space-y-2 text-sm">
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
      </aside>
    </form>
  );
}
