import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function AdminProducts() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display tracking-tight">Products</h1>
        <Button asChild>
          <Link href="/admin/ai">Generate with AI</Link>
        </Button>
      </div>
      <div className="border rounded-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-left text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 flex items-center gap-3">
                  <div className="relative h-12 w-10 bg-muted">
                    <Image src={p.images[0]} alt={p.title} fill className="object-cover" />
                  </div>
                  <span className="font-display">{p.title}</span>
                </td>
                <td className="px-4 py-3">{p.category}</td>
                <td className="px-4 py-3 tabular-nums">{formatPrice(p.price)}</td>
                <td className="px-4 py-3 tabular-nums">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
