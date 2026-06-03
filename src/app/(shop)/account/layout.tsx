import Link from "next/link";
import { AccountNav } from "@/components/account-nav";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10 lg:py-16">
      <div className="border-b border-border pb-8">
        <span className="eyebrow">Your account</span>
        <h1 className="display mt-2 text-5xl text-ivory lg:text-6xl">Olivia Bennett</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Member since 2024 ·{" "}
          <Link href="/login" className="link-underline text-gold">Sign out</Link>
        </p>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[220px_1fr]">
        <AccountNav />
        <div>{children}</div>
      </div>
    </div>
  );
}
