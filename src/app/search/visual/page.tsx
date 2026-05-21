"use client";
import * as React from "react";
import Image from "next/image";
import { Camera, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import { products } from "@/lib/mock-data";
import type { Product } from "@/types";

export default function VisualSearchPage() {
  const [preview, setPreview] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [results, setResults] = React.useState<Product[]>([]);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const onFile = async (file: File) => {
    const url = URL.createObjectURL(file);
    setPreview(url);
    setLoading(true);
    setResults([]);
    await new Promise((r) => setTimeout(r, 1500));
    // Mock: random shuffle. Real: CLIP embedding + vector search in Phase 5
    const shuffled = [...products].sort(() => Math.random() - 0.5).slice(0, 6);
    setResults(shuffled);
    setLoading(false);
  };

  return (
    <div className="container py-12 max-w-5xl">
      <div className="text-center">
        <Camera className="mx-auto h-7 w-7 stroke-[1.2]" />
        <h1 className="mt-4 text-4xl md:text-5xl font-display tracking-tight">Visual Search</h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Upload a photo of a bag you love. We'll show you the closest pieces in the atelier.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-[280px_1fr]">
        <div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
          />
          <button
            onClick={() => inputRef.current?.click()}
            className="aspect-[4/5] w-full rounded-sm border-2 border-dashed border-input grid place-items-center text-muted-foreground hover:border-primary hover:text-foreground transition-colors overflow-hidden relative"
          >
            {preview ? (
              <Image src={preview} alt="Preview" fill className="object-cover" />
            ) : (
              <div className="text-center px-6">
                <Upload className="h-6 w-6 mx-auto" />
                <p className="mt-3 text-sm">Click or drop image</p>
                <p className="text-xs mt-1">PNG, JPG up to 10MB</p>
              </div>
            )}
          </button>
          {preview && (
            <Button
              variant="outline"
              className="w-full mt-3"
              onClick={() => {
                setPreview(null);
                setResults([]);
              }}
            >
              Clear
            </Button>
          )}
        </div>

        <div>
          {!preview && !loading && results.length === 0 && (
            <div className="text-center py-24 text-muted-foreground text-sm">
              Upload an image to begin.
            </div>
          )}
          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Finding similar pieces...
            </div>
          )}
          {results.length > 0 && (
            <>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                {results.length} matches
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
