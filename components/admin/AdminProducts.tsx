"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Category, Product, ProductTag } from "@/types";
import { createClient } from "@/lib/supabase/client";
import { SEED_PRODUCTS } from "@/lib/seed-products";

export function AdminProducts({ initial }: { initial: Product[] }) {
  const [products, setProducts] = useState(initial);
  const [msg, setMsg] = useState<string | null>(null);
  const supabase = useMemo(() => createClient(), []);

  const upsert = async (p: Product) => {
    if (!supabase) {
      setMsg("Configure Supabase to save changes.");
      return;
    }
    setMsg(null);
    const { error } = await supabase.from("products").upsert({
      id: p.id,
      slug: p.slug,
      name: p.name,
      description: p.description,
      price: p.price,
      image: p.image,
      category: p.category,
      tags: p.tags,
      stock: p.stock,
      popularity: p.popularity,
    });
    if (error) setMsg(error.message);
    else setMsg("Saved.");
  };

  const remove = async (id: string) => {
    if (!supabase) return;
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) setMsg(error.message);
    else {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setMsg("Deleted.");
    }
  };

  const seed = async () => {
    if (!supabase) {
      setMsg("Configure Supabase first.");
      return;
    }
    setMsg(null);
    const rows = SEED_PRODUCTS.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      description: p.description,
      price: p.price,
      image: p.image,
      category: p.category,
      tags: p.tags,
      stock: p.stock,
      popularity: p.popularity,
    }));
    const { error } = await supabase.from("products").upsert(rows);
    if (error) setMsg(error.message);
    else {
      setProducts(SEED_PRODUCTS);
      setMsg("Imported 28 products from seed.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3 items-center">
        <button
          type="button"
          onClick={seed}
          className="rounded-full bg-ink text-cream px-5 py-2 text-sm font-medium"
        >
          Import seed (28)
        </button>
        {msg && <span className="text-sm text-muted">{msg}</span>}
      </div>

      <div className="rounded-2xl border border-line bg-white overflow-x-auto shadow-sm">
        <table className="w-full text-sm min-w-[800px]">
          <thead className="bg-cream border-b border-line text-left">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Price</th>
              <th className="p-3">Category</th>
              <th className="p-3">Stock</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <ProductRow
                key={p.id}
                product={p}
                onSave={upsert}
                onDelete={remove}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductRow({
  product,
  onSave,
  onDelete,
}: {
  product: Product;
  onSave: (p: Product) => void;
  onDelete: (id: string) => void;
}) {
  const [p, setP] = useState(product);

  return (
    <tr className="border-b border-line/80 align-top">
      <td className="p-3 w-20">
        <div className="relative h-14 w-14 rounded-lg overflow-hidden bg-cream">
          <Image src={p.image} alt="" fill className="object-cover" sizes="56px" />
        </div>
      </td>
      <td className="p-3">
        <input
          value={p.name}
          onChange={(e) => setP({ ...p, name: e.target.value })}
          className="w-full border border-line rounded px-2 py-1"
        />
        <textarea
          value={p.description}
          onChange={(e) => setP({ ...p, description: e.target.value })}
          rows={2}
          className="w-full border border-line rounded px-2 py-1 mt-1 text-xs text-muted"
        />
      </td>
      <td className="p-3">
        <input
          type="number"
          value={p.price}
          onChange={(e) =>
            setP({ ...p, price: Number(e.target.value) || 0 })
          }
          className="w-24 border border-line rounded px-2 py-1"
        />
      </td>
      <td className="p-3">
        <select
          value={p.category}
          onChange={(e) =>
            setP({ ...p, category: e.target.value as Category })
          }
          className="border border-line rounded px-2 py-1"
        >
          <option>Men</option>
          <option>Women</option>
          <option>Unisex</option>
        </select>
      </td>
      <td className="p-3">
        <input
          type="number"
          value={p.stock}
          onChange={(e) =>
            setP({ ...p, stock: Number(e.target.value) || 0 })
          }
          className="w-20 border border-line rounded px-2 py-1"
        />
      </td>
      <td className="p-3 space-y-2">
        <button
          type="button"
          onClick={() => onSave(p)}
          className="block w-full rounded-full border border-line px-3 py-1 text-xs hover:bg-cream"
        >
          Save
        </button>
        <button
          type="button"
          onClick={() => onDelete(p.id)}
          className="block w-full text-red-700 text-xs hover:underline"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
