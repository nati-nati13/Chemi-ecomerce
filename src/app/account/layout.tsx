import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SignOutButton } from "@/components/auth/sign-out-button";

const NAV = [
  { href: "/account", label: "Overview" },
  { href: "/account/orders", label: "Orders" },
  { href: "/account/addresses", label: "Addresses" },
  { href: "/account/profile", label: "Profile" },
];

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session) redirect("/auth/signin?callbackUrl=/account");

  return (
    <div className="container py-12">
      <h1 className="text-4xl md:text-5xl font-display tracking-tight">Account</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-[200px_1fr]">
        <aside>
          <p className="text-xs text-muted-foreground mb-4 truncate">{session.user.email}</p>
          <nav className="space-y-1.5 text-sm">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="block hover:underline">
                {n.label}
              </Link>
            ))}
            <div className="mt-6">
              <SignOutButton />
            </div>
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
