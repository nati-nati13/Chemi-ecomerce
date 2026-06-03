import Link from "next/link";
import { AdminNav } from "@/components/admin-nav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
        <Link href="/" className="border-b border-border px-6 py-6">
          <span className="font-serif text-xl font-light tracking-[0.3em] text-ivory">ATELIER</span>
          <p className="eyebrow mt-1 !text-[0.55rem] !text-muted-foreground">Admin</p>
        </Link>
        <AdminNav />
        <div className="mt-auto border-t border-border px-6 py-5">
          <p className="text-sm text-ivory">Olivia Bennett</p>
          <p className="text-xs text-muted-foreground">Administrator</p>
        </div>
      </aside>

      <div className="flex-1">
        {/* mobile top bar */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4 lg:hidden">
          <Link href="/" className="font-serif text-lg tracking-[0.3em] text-ivory">ATELIER</Link>
          <span className="eyebrow !text-muted-foreground">Admin</span>
        </div>
        <div className="lg:hidden">
          <AdminNav />
        </div>
        <main className="p-5 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
