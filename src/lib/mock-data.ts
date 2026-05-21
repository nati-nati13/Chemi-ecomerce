import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "p1",
    slug: "noir-tote-supple-calfskin",
    title: "Noir Tote — Supple Calfskin",
    description:
      "A sculpted everyday tote in butter-soft calfskin. Hand-finished edges, brass hardware, and a roomy interior tuned for the modern commute.",
    price: 1890,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=1200",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200",
    ],
    category: "Tote",
    tags: ["everyday", "work", "minimalist"],
    colors: [
      { name: "Noir", hex: "#0e0e0e" },
      { name: "Sand", hex: "#c8b59c" },
    ],
    dimensions: { width: 38, height: 30, depth: 14, unit: "cm" },
    capacity: 16,
    occasion: ["work", "everyday", "travel"],
    material: "Italian calfskin",
    stock: 12,
    fits: ["13in laptop", "A4 folder", "water bottle", "cosmetic pouch"],
    featured: true,
    isNew: false,
  },
  {
    id: "p2",
    slug: "ivoire-mini-crossbody",
    title: "Ivoire Mini — Crossbody",
    description:
      "Petite silhouette, oversized presence. Structured frame, magnetic flap, and a removable chain for evening.",
    price: 1450,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=1200",
      "https://images.unsplash.com/photo-1590739225287-bda0e2eb95cd?w=1200",
    ],
    category: "Crossbody",
    tags: ["evening", "compact", "occasion"],
    colors: [
      { name: "Ivoire", hex: "#f3eadb" },
      { name: "Noir", hex: "#0e0e0e" },
    ],
    dimensions: { width: 20, height: 14, depth: 6, unit: "cm" },
    capacity: 2,
    occasion: ["evening", "special"],
    material: "Smooth lambskin",
    stock: 8,
    fits: ["phone", "lipstick", "card holder"],
    featured: true,
    isNew: true,
  },
  {
    id: "p3",
    slug: "atelier-weekender",
    title: "Atelier Weekender",
    description:
      "A 48-hour companion built from full-grain leather. Reinforced base, twin handles, and a detachable shoulder strap.",
    price: 2750,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=1200",
      "https://images.unsplash.com/photo-1564938944011-30099a37b69c?w=1200",
    ],
    category: "Weekender",
    tags: ["travel", "weekend", "large"],
    colors: [
      { name: "Cognac", hex: "#7a4a26" },
      { name: "Noir", hex: "#0e0e0e" },
    ],
    dimensions: { width: 50, height: 30, depth: 22, unit: "cm" },
    capacity: 33,
    occasion: ["travel", "weekend"],
    material: "Full-grain leather",
    stock: 5,
    fits: ["change of clothes", "shoes", "toiletry kit", "15in laptop"],
    featured: false,
    isNew: false,
  },
  {
    id: "p4",
    slug: "silhouette-shoulder-bag",
    title: "Silhouette Shoulder Bag",
    description:
      "Architectural lines meet supple leather. A clean shoulder bag with hidden gusset for organized depth.",
    price: 1620,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200",
      "https://images.unsplash.com/photo-1559563458-527698bf5295?w=1200",
    ],
    category: "Shoulder",
    tags: ["everyday", "minimalist", "structured"],
    colors: [
      { name: "Taupe", hex: "#9b8771" },
      { name: "Noir", hex: "#0e0e0e" },
    ],
    dimensions: { width: 30, height: 22, depth: 10, unit: "cm" },
    capacity: 7,
    occasion: ["work", "everyday"],
    material: "Pebbled calfskin",
    stock: 14,
    fits: ["mini tablet", "wallet", "keys", "small water bottle"],
    featured: true,
    isNew: true,
  },
  {
    id: "p5",
    slug: "opera-clutch",
    title: "Opera Clutch",
    description:
      "A jewel-box clutch in satin-finish leather. Magnetic closure, suede-lined interior, and a hidden wristlet strap.",
    price: 980,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=1200",
      "https://images.unsplash.com/photo-1601369850046-83e1b9e4ce69?w=1200",
    ],
    category: "Clutch",
    tags: ["evening", "occasion", "compact"],
    colors: [
      { name: "Rouge", hex: "#7a1a1a" },
      { name: "Noir", hex: "#0e0e0e" },
    ],
    dimensions: { width: 26, height: 14, depth: 4, unit: "cm" },
    capacity: 1,
    occasion: ["evening", "special", "gala"],
    material: "Satin calfskin",
    stock: 6,
    fits: ["phone", "lipstick", "card holder"],
    featured: false,
    isNew: false,
  },
  {
    id: "p6",
    slug: "courier-messenger",
    title: "Courier Messenger",
    description:
      "Modern messenger with two interior compartments, padded laptop sleeve, and adjustable webbing strap.",
    price: 1380,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=1200",
      "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=1200",
    ],
    category: "Messenger",
    tags: ["work", "tech", "everyday"],
    colors: [
      { name: "Charcoal", hex: "#2a2a2a" },
      { name: "Olive", hex: "#4a5238" },
    ],
    dimensions: { width: 36, height: 26, depth: 10, unit: "cm" },
    capacity: 10,
    occasion: ["work", "everyday"],
    material: "Coated canvas + leather",
    stock: 20,
    fits: ["14in laptop", "notebook", "charger", "umbrella"],
    featured: false,
    isNew: true,
  },
  {
    id: "p7",
    slug: "luna-bucket-bag",
    title: "Luna Bucket Bag",
    description:
      "Drawstring bucket in soft nappa with a rounded base. Roomy and tactile, with brass cord-stops.",
    price: 1240,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1614179818966-d8bb6f8d12c4?w=1200",
      "https://images.unsplash.com/photo-1590739225497-56c0a8b87b80?w=1200",
    ],
    category: "Bucket",
    tags: ["everyday", "soft", "casual"],
    colors: [
      { name: "Crème", hex: "#e8dcc9" },
      { name: "Caramel", hex: "#8a5a2a" },
    ],
    dimensions: { width: 24, height: 28, depth: 18, unit: "cm" },
    capacity: 9,
    occasion: ["everyday", "weekend"],
    material: "Nappa leather",
    stock: 11,
    fits: ["small umbrella", "wallet", "sunglasses", "scarf"],
    featured: false,
    isNew: false,
  },
  {
    id: "p8",
    slug: "monolith-backpack",
    title: "Monolith Backpack",
    description:
      "Quiet luxury for the daily carry. Concealed zip, magnetic top flap, two interior tech sleeves.",
    price: 1990,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1622560481156-01fc9bce3ef4?w=1200",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=1200",
    ],
    category: "Backpack",
    tags: ["travel", "work", "tech"],
    colors: [
      { name: "Noir", hex: "#0e0e0e" },
      { name: "Slate", hex: "#3d4147" },
    ],
    dimensions: { width: 32, height: 44, depth: 14, unit: "cm" },
    capacity: 18,
    occasion: ["work", "travel", "everyday"],
    material: "Saffiano leather",
    stock: 9,
    fits: ["15in laptop", "tablet", "documents", "lunch container"],
    featured: true,
    isNew: false,
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeatured() {
  return products.filter((p) => p.featured);
}

export function getRelated(slug: string, k = 4) {
  const cur = getProductBySlug(slug);
  if (!cur) return products.slice(0, k);
  return products
    .filter((p) => p.id !== cur.id)
    .sort((a, b) => {
      const aOverlap = a.tags.filter((t) => cur.tags.includes(t)).length;
      const bOverlap = b.tags.filter((t) => cur.tags.includes(t)).length;
      return bOverlap - aOverlap;
    })
    .slice(0, k);
}

export const categories = [
  "Tote",
  "Crossbody",
  "Shoulder",
  "Clutch",
  "Bucket",
  "Backpack",
  "Weekender",
  "Messenger",
];

export const occasions = ["everyday", "work", "evening", "special", "travel", "weekend", "gala"];
