import type { Product, Look, Category } from "./types";

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=900&q=80&auto=format&fit=crop`;

export const CATEGORIES: { slug: Category; label: string; blurb: string }[] = [
  { slug: "dresses", label: "Dresses", blurb: "Considered silhouettes" },
  { slug: "bags", label: "Bags", blurb: "The carried object" },
  { slug: "shoes", label: "Shoes", blurb: "Ground to standing" },
  { slug: "accessories", label: "Accessories", blurb: "The final gesture" },
  { slug: "outfits", label: "Outfits", blurb: "Complete looks" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "silk-column-dress",
    title: "Silk Column Dress",
    brand: "Maison Veu",
    category: "dresses",
    price: 1290,
    description:
      "A floor-grazing column cut from sand-washed silk. Bias-draped to move with quiet intention.",
    details: ["100% sand-washed silk", "Concealed back zip", "Made in Italy", "Dry clean only"],
    image: U("1595777457583-95e059d581b8"),
    tone: ["#3a2f24", "#0e0c0a"],
    colors: ["Bone", "Black", "Sienna"],
    sizes: ["XS", "S", "M", "L"],
    occasion: "Evening",
    stock: 6,
    lowStockThreshold: 3,
    isNew: true,
    editorial: true,
  },
  {
    id: "p2",
    slug: "structured-leather-tote",
    title: "Structured Leather Tote",
    brand: "Atelier Côte",
    category: "bags",
    price: 1850,
    description:
      "An architectural tote in vegetable-tanned calf leather. Holds the day without losing its line.",
    details: ["Vegetable-tanned calf", "Suede-lined interior", "Gold hardware", "Made in France"],
    image: U("1584917865442-de89df76afd3"),
    tone: ["#4a3b2a", "#0e0c0a"],
    colors: ["Camel", "Black"],
    sizes: ["One Size"],
    occasion: "Day",
    stock: 11,
    lowStockThreshold: 3,
    editorial: true,
  },
  {
    id: "p3",
    slug: "leather-slingback-pump",
    title: "Leather Slingback Pump",
    brand: "Vero Lend",
    category: "shoes",
    price: 720,
    description: "A 70mm slingback with a sculpted heel. The pragmatic answer to elegance.",
    details: ["Napa leather upper", "70mm heel", "Leather sole", "Made in Italy"],
    image: U("1543163521-1bf539c55dd2"),
    tone: ["#2c241b", "#0e0c0a"],
    colors: ["Black", "Bone"],
    sizes: ["36", "37", "38", "39", "40"],
    occasion: "Day",
    stock: 4,
    lowStockThreshold: 3,
    isNew: true,
  },
  {
    id: "p4",
    slug: "gold-signature-cuff",
    title: "Gold Signature Cuff",
    brand: "Ora",
    category: "accessories",
    price: 480,
    description: "A weighty cuff in brushed gold vermeil. One gesture, complete.",
    details: ["18k gold vermeil", "Brushed finish", "Adjustable", "Hand-finished"],
    image: U("1611652022419-a9419f74343d"),
    tone: ["#5a4a33", "#0e0c0a"],
    colors: ["Gold"],
    sizes: ["One Size"],
    occasion: "All day",
    stock: 18,
    lowStockThreshold: 4,
  },
  {
    id: "p5",
    slug: "cashmere-wrap-coat",
    title: "Cashmere Wrap Coat",
    brand: "Maison Veu",
    category: "dresses",
    price: 2400,
    description: "A double-faced cashmere wrap coat. Belted, unstructured, endlessly worn.",
    details: ["Double-faced cashmere", "Self-tie belt", "Made in Italy"],
    image: U("1539109136881-3be0616acf4b"),
    tone: ["#403326", "#0e0c0a"],
    colors: ["Camel", "Charcoal"],
    sizes: ["XS", "S", "M", "L"],
    occasion: "Day",
    stock: 7,
    lowStockThreshold: 3,
    editorial: true,
  },
  {
    id: "p6",
    slug: "mini-crossbody",
    title: "Mini Crossbody",
    brand: "Atelier Côte",
    category: "bags",
    price: 980,
    description: "A palm-sized crossbody in smooth calf. The essentials, elevated.",
    details: ["Smooth calf leather", "Adjustable strap", "Magnetic closure"],
    image: U("1548036328-c9fa89d128fa"),
    tone: ["#473627", "#0e0c0a"],
    colors: ["Bone", "Black", "Sienna"],
    sizes: ["One Size"],
    occasion: "Evening",
    stock: 2,
    lowStockThreshold: 3,
    isNew: true,
  },
  {
    id: "p7",
    slug: "pointed-leather-flat",
    title: "Pointed Leather Flat",
    brand: "Vero Lend",
    category: "shoes",
    price: 540,
    description: "A pointed flat in supple leather. Quiet, exact, forever.",
    details: ["Supple leather", "Padded footbed", "Made in Italy"],
    image: U("1525966222134-fcfa99b8ae77"),
    tone: ["#332a20", "#0e0c0a"],
    colors: ["Black", "Bone", "Camel"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    occasion: "Day",
    stock: 14,
    lowStockThreshold: 4,
  },
  {
    id: "p8",
    slug: "silk-twill-scarf",
    title: "Silk Twill Scarf",
    brand: "Ora",
    category: "accessories",
    price: 320,
    description: "A hand-rolled silk twill square. Tie it, wear it, keep it for decades.",
    details: ["Silk twill", "Hand-rolled edges", "90 × 90 cm"],
    image: U("1601924994987-69e26d50dc26"),
    tone: ["#52412d", "#0e0c0a"],
    colors: ["Ivory", "Gold", "Sienna"],
    sizes: ["One Size"],
    occasion: "All day",
    stock: 22,
    lowStockThreshold: 5,
  },
];

export const LOOKS: Look[] = [
  {
    id: "l1",
    title: "The Evening Edit",
    rationale:
      "The silk column anchors the look; the mini crossbody keeps it unfussy, and the gold cuff is the single point of light.",
    productIds: ["p1", "p6", "p4"],
    source: "editorial",
    tone: ["#3a2f24", "#0e0c0a"],
  },
  {
    id: "l2",
    title: "Quiet Workday",
    rationale:
      "A cashmere wrap over the pointed flat reads as effortless authority — the tote does the carrying.",
    productIds: ["p5", "p7", "p2"],
    source: "ai",
    tone: ["#403326", "#0e0c0a"],
  },
  {
    id: "l3",
    title: "Weekend, Considered",
    rationale:
      "Slingbacks and a silk scarf turn the simplest pieces into something deliberate.",
    productIds: ["p3", "p8", "p6"],
    source: "ai",
    tone: ["#473627", "#0e0c0a"],
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
export function getProductById(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}
export function byCategory(cat: Category) {
  return PRODUCTS.filter((p) => p.category === cat);
}
