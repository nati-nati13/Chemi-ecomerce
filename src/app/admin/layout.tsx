import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/ai", label: "AI Generator" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session || session.user.role !== "admin") redirect("/");

  return (
    <div className="container py-8">
      <div className="grid gap-8 lg:grid-cols-[200px_1fr]">
        <aside>
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Admin</p>
          <nav className="space-y-1.5 text-sm">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="block hover:underline">
                {n.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
