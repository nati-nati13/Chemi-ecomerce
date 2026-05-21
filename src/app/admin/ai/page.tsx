"use client";
import * as React from "react";
import Image from "next/image";
import { Loader2, Sparkles, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Generated {
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  tags: string[];
  marketingCopy: string;
  suggestedCategory: string;
  suggestedColors: string[];
}

export default function AdminAIPage() {
  const [preview, setPreview] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<Generated | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const onFile = async (file: File) => {
    setPreview(URL.createObjectURL(file));
    setLoading(true);
    setData(null);
    await new Promise((r) => setTimeout(r, 1800));
    // Mock — real OpenAI vision call lands in Phase 5
    setData({
      title: "Sculpted Mini Tote — Pebbled Leather",
      description:
        "A petite tote in supple pebbled leather, structured by hand. Brass hardware, suede-lined interior, and a removable shoulder strap make it equally suited to office days and evenings out.",
      seoTitle: "Sculpted Mini Tote in Pebbled Leather — Maison Noir",
      seoDescription:
        "Discover the sculpted mini tote — hand-finished pebbled leather, brass hardware, suede lining. Designed in our atelier for everyday luxury.",
      tags: ["mini-tote", "pebbled-leather", "structured", "brass-hardware", "everyday"],
      marketingCopy:
        "Quiet luxury, in your hand. The sculpted mini tote balances heritage craftsmanship with the modern silhouette — made for women who choose with intention.",
      suggestedCategory: "Tote",
      suggestedColors: ["Noir", "Cognac", "Ivoire"],
    });
    setLoading(false);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5" />
        <h1 className="text-3xl font-display tracking-tight">AI Product Generator</h1>
      </div>
      <p className="text-sm text-muted-foreground">
        Upload a product image. AI generates the title, description, SEO copy, tags, and
        marketing copy. Edit and approve before publishing.
      </p>

      <div className="grid gap-8 md:grid-cols-[280px_1fr]">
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
              <Image src={preview} alt="" fill className="object-cover" />
            ) : (
              <div className="text-center">
                <Upload className="h-6 w-6 mx-auto" />
                <p className="mt-3 text-sm">Upload product image</p>
              </div>
            )}
          </button>
        </div>

        <div className="space-y-4">
          {!data && !loading && (
            <p className="text-muted-foreground text-sm">
              Upload an image to generate product copy.
            </p>
          )}
          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Analysing image and generating copy...
            </div>
          )}
          {data && (
            <>
              <Field label="Title" value={data.title} onChange={(v) => setData({ ...data, title: v })} />
              <Field
                label="Category"
                value={data.suggestedCategory}
                onChange={(v) => setData({ ...data, suggestedCategory: v })}
              />
              <Field
                label="Description"
                value={data.description}
                onChange={(v) => setData({ ...data, description: v })}
                multiline
              />
              <Field
                label="Marketing copy"
                value={data.marketingCopy}
                onChange={(v) => setData({ ...data, marketingCopy: v })}
                multiline
              />
              <Field
                label="SEO title"
                value={data.seoTitle}
                onChange={(v) => setData({ ...data, seoTitle: v })}
              />
              <Field
                label="SEO description"
                value={data.seoDescription}
                onChange={(v) => setData({ ...data, seoDescription: v })}
                multiline
              />
              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {data.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 border rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Suggested colours</p>
                <div className="flex flex-wrap gap-2">
                  {data.suggestedColors.map((c) => (
                    <span key={c} className="text-xs px-2 py-1 border rounded-sm">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button>Save product</Button>
                <Button variant="outline" onClick={() => preview && onFile(new File([], "x"))}>
                  Regenerate
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full border border-input bg-transparent px-3 py-2 text-sm rounded-sm"
        />
      ) : (
        <Input value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}
