import { redirect } from "next/navigation";
import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/admin/SignOutButton";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createServerSupabase();
  if (!supabase) {
    redirect("/admin/login");
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap gap-4 items-center justify-between">
          <span className="font-display text-lg">XVII Admin</span>
          <nav className="flex flex-wrap gap-4 text-sm items-center">
            <Link href="/admin" className="hover:underline">
              Dashboard
            </Link>
            <Link href="/admin/products" className="hover:underline">
              Products
            </Link>
            <Link href="/admin/orders" className="hover:underline">
              Orders
            </Link>
            <Link href="/" className="text-muted hover:text-ink">
              Storefront
            </Link>
            <SignOutButton />
          </nav>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10">{children}</div>
    </div>
  );
}
