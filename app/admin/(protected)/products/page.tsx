import { AdminProducts } from "@/components/admin/AdminProducts";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getProducts();
  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Products</h1>
      <AdminProducts initial={products} />
    </div>
  );
}
