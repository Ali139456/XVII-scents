import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="font-display text-3xl mb-4">Dashboard</h1>
      <p className="text-muted mb-10 max-w-xl">
        Manage catalogue and orders. Products sync to your Supabase{" "}
        <code className="text-xs bg-white border border-line px-1 rounded">
          products
        </code>{" "}
        table; orders appear in{" "}
        <code className="text-xs bg-white border border-line px-1 rounded">
          orders
        </code>
        .
      </p>
      <div className="grid gap-4 sm:grid-cols-2 max-w-lg">
        <Link
          href="/admin/products"
          className="rounded-2xl border border-line bg-white p-8 shadow-sm hover:shadow transition-shadow"
        >
          <h2 className="font-display text-xl">Products</h2>
          <p className="text-sm text-muted mt-2">Add, edit, delete fragrances</p>
        </Link>
        <Link
          href="/admin/orders"
          className="rounded-2xl border border-line bg-white p-8 shadow-sm hover:shadow transition-shadow"
        >
          <h2 className="font-display text-xl">Orders</h2>
          <p className="text-sm text-muted mt-2">View customer orders</p>
        </Link>
      </div>
    </div>
  );
}
