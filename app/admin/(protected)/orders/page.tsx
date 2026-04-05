import { createServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const supabase = createServerSupabase();
  if (!supabase) {
    return <p>Supabase not configured.</p>;
  }

  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Orders</h1>
      <div className="rounded-2xl border border-line bg-white overflow-hidden shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-cream border-b border-line text-left">
            <tr>
              <th className="p-4">Date</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Total</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {(orders ?? []).map((o: Record<string, unknown>) => (
              <tr key={String(o.id)} className="border-b border-line/80">
                <td className="p-4 whitespace-nowrap">
                  {o.created_at
                    ? new Date(String(o.created_at)).toLocaleString()
                    : "—"}
                </td>
                <td className="p-4">{String(o.customer_name ?? "")}</td>
                <td className="p-4">{String(o.phone ?? "")}</td>
                <td className="p-4">Rs.{Number(o.total ?? 0).toLocaleString()}</td>
                <td className="p-4 uppercase">{String(o.payment_method ?? "")}</td>
                <td className="p-4">{String(o.status ?? "")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!orders?.length && (
          <p className="p-8 text-center text-muted">No orders yet.</p>
        )}
      </div>
    </div>
  );
}
