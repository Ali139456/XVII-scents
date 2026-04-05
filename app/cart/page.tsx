import type { Metadata } from "next";
import { CartClient } from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <h1 className="mb-10 text-center font-display text-4xl md:text-left md:text-5xl">
        Your cart
      </h1>
      <CartClient />
    </div>
  );
}
