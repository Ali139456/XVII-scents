import type { Product } from "@/types";

/**
 * Stable placeholder images (Lorem Picsum per product id).
 * Next.js Image + Picsum: allow `picsum.photos` and `*.picsum.photos` in next.config.mjs.
 * Replace with Supabase Storage URLs in production.
 */
function productImage(productId: string): string {
  return `https://picsum.photos/seed/xvii-${productId}/900/1200`;
}

export const SEED_PRODUCTS: Product[] = [
  {
    id: "p01",
    slug: "azzaro-wanted",
    name: "Azzaro Wanted",
    description:
      "Vibrant and daring for men. Citrus, lavender, and fresh spice open into an aromatic floral heart and a woody, mossy base that leaves a strong trail. 40% extrait concentration.",
    price: 7200,
    image: productImage("p01"),
    category: "Men",
    tags: ["Best Seller", "Hot"],
    stock: 40,
    popularity: 98,
  },
  {
    id: "p02",
    slug: "romantic-coffee",
    name: "Romantic Coffee",
    description:
      "Warm and addictive. Fresh spice and sweetness lift into coffee, florals, and vanilla, finishing with powdery woody depth. Perfect for evening wear.",
    price: 6900,
    image: productImage("p02"),
    category: "Unisex",
    tags: ["Hot", "New"],
    stock: 35,
    popularity: 92,
  },
  {
    id: "p03",
    slug: "ck-1",
    name: "CK 1",
    description:
      "Timeless unisex freshness. Citrus, lavender, and spice meet aromatic sweetness and patchouli, grounded by tobacco, amber, and woods.",
    price: 5800,
    image: productImage("p03"),
    category: "Unisex",
    tags: ["Best Seller"],
    stock: 60,
    popularity: 95,
  },
  {
    id: "p04",
    slug: "hugo-boss",
    name: "Hugo Boss",
    description:
      "Refined modern confidence. Fresh spice, lavender, and violet soften into powdery florals and a bold woody-leather-musk base.",
    price: 7100,
    image: productImage("p04"),
    category: "Men",
    tags: ["Hot"],
    stock: 45,
    popularity: 88,
  },
  {
    id: "p05",
    slug: "thomas-kosmala",
    name: "Thomas Kosmala",
    description:
      "Exquisite warmth and sensuality. Citrus and warm spice open to powdery animalic heart notes, with musk, amber, and woods below.",
    price: 8900,
    image: productImage("p05"),
    category: "Men",
    tags: ["Best Seller"],
    stock: 22,
    popularity: 86,
  },
  {
    id: "p06",
    slug: "creed-silver",
    name: "Creed Silver",
    description:
      "Sophisticated freshness. Citrus, green, and fruity notes evolve through aromatic spice and florals into a musky woody powdery dry-down.",
    price: 11200,
    image: productImage("p06"),
    category: "Men",
    tags: ["Best Seller", "Hot"],
    stock: 18,
    popularity: 97,
  },
  {
    id: "p07",
    slug: "aqua-digio-armani",
    name: "Aqua Digio Armani",
    description:
      "Oceanic energy. Citrus, marine, and fresh notes with an aromatic floral heart and a warm woody base.",
    price: 7400,
    image: productImage("p07"),
    category: "Men",
    tags: ["Hot"],
    stock: 50,
    popularity: 90,
  },
  {
    id: "p08",
    slug: "sauvage-elixir",
    name: "Sauvage Elixir",
    description:
      "Intense and magnetic. Fresh spice, lavender, and cinnamon create a balsamic warmth over woody amber and powder.",
    price: 9800,
    image: productImage("p08"),
    category: "Men",
    tags: ["Best Seller", "Hot"],
    stock: 30,
    popularity: 99,
  },
  {
    id: "p09",
    slug: "office-for-men",
    name: "Office for Men",
    description:
      "Crisp professionalism in a bottle. Clean aromatics and soft woods made for all-day wear and boardroom confidence.",
    price: 6700,
    image: productImage("p09"),
    category: "Men",
    tags: ["Best Seller"],
    stock: 55,
    popularity: 93,
  },
  {
    id: "p10",
    slug: "janan",
    name: "Janan",
    description:
      "Eastern elegance with modern polish. Rich resins and florals balanced for statement-making presence.",
    price: 6200,
    image: productImage("p10"),
    category: "Men",
    tags: ["New"],
    stock: 28,
    popularity: 82,
  },
  {
    id: "p11",
    slug: "gucci-rush",
    name: "Gucci Rush",
    description:
      "Bold femininity with chypre flair. Fruity florals and patchouli create an unforgettable signature.",
    price: 7600,
    image: productImage("p11"),
    category: "Women",
    tags: ["Hot"],
    stock: 33,
    popularity: 87,
  },
  {
    id: "p12",
    slug: "gucci-bloom",
    name: "Gucci Bloom",
    description:
      "White floral abundance. Tuberose and jasmine feel lush, creamy, and sun-warmed — pure garden luxury.",
    price: 8100,
    image: productImage("p12"),
    category: "Women",
    tags: ["Best Seller"],
    stock: 40,
    popularity: 94,
  },
  {
    id: "p13",
    slug: "oud-for-greatness",
    name: "Oud for Greatness",
    description:
      "Regal oud with smooth spices. Unisex powerhouse with exceptional longevity and sillage.",
    price: 11800,
    image: productImage("p13"),
    category: "Unisex",
    tags: ["Best Seller", "Hot"],
    stock: 15,
    popularity: 96,
  },
  {
    id: "p14",
    slug: "bakhoor",
    name: "Bakhoor",
    description:
      "Smoky resinous warmth inspired by traditional bakhoor. Spices and woods for lovers of deep oriental profiles.",
    price: 5900,
    image: productImage("p14"),
    category: "Unisex",
    tags: ["New"],
    stock: 42,
    popularity: 79,
  },
  {
    id: "p15",
    slug: "bombshell",
    name: "Bombshell",
    description:
      "Sparkling fruits and florals with a sensual musk base. Confident and radiant.",
    price: 6800,
    image: productImage("p15"),
    category: "Women",
    tags: ["Hot", "New"],
    stock: 48,
    popularity: 91,
  },
  {
    id: "p16",
    slug: "cool-water",
    name: "Cool Water",
    description:
      "Iconic aquatic freshness. Mint, lavender, and oceanic notes feel crisp and timeless.",
    price: 5600,
    image: productImage("p16"),
    category: "Men",
    tags: ["Best Seller"],
    stock: 65,
    popularity: 89,
  },
  {
    id: "p17",
    slug: "white-oud",
    name: "White Oud",
    description:
      "Creamy oud with soft florals. Refined unisex take on oud — luminous rather than heavy.",
    price: 9200,
    image: productImage("p17"),
    category: "Unisex",
    tags: ["Hot"],
    stock: 25,
    popularity: 90,
  },
  {
    id: "p18",
    slug: "versace-bright-crystal",
    name: "Versace Bright Crystal",
    description:
      "Juicy pomegranate and peony freshness. Feminine, airy, and effortlessly glamorous.",
    price: 7800,
    image: productImage("p18"),
    category: "Women",
    tags: ["Best Seller"],
    stock: 44,
    popularity: 93,
  },
  {
    id: "p19",
    slug: "ameer-ul-oud",
    name: "Ameer ul Oud",
    description:
      "Royal oud accord with amber and spice. Commanding presence for special occasions.",
    price: 8500,
    image: productImage("p19"),
    category: "Men",
    tags: ["Hot"],
    stock: 20,
    popularity: 85,
  },
  {
    id: "p20",
    slug: "gucci-flora",
    name: "Gucci Flora",
    description:
      "Romantic bouquet of citrus, rose, and osmanthus on a soft musk base.",
    price: 7700,
    image: productImage("p20"),
    category: "Women",
    tags: ["New"],
    stock: 36,
    popularity: 88,
  },
  {
    id: "p21",
    slug: "dunhill-desire",
    name: "Dunhill Desire",
    description:
      "Apple and citrus sparkle over rose and teak wood — classic masculine elegance.",
    price: 6400,
    image: productImage("p21"),
    category: "Men",
    tags: ["Best Seller"],
    stock: 38,
    popularity: 84,
  },
  {
    id: "p22",
    slug: "creed-aventus",
    name: "Creed Aventus",
    description:
      "Pineapple, birch, and musk in a legendary fruity-chypre structure. Status and sophistication.",
    price: 12500,
    image: productImage("p22"),
    category: "Men",
    tags: ["Best Seller", "Hot"],
    stock: 12,
    popularity: 100,
  },
  {
    id: "p23",
    slug: "bleu-de-chanel",
    name: "Bleu de Chanel",
    description:
      "Incense, citrus, and ginger over sandalwood and cedar — the modern blue standard.",
    price: 10500,
    image: productImage("p23"),
    category: "Men",
    tags: ["Best Seller", "Hot"],
    stock: 26,
    popularity: 98,
  },
  {
    id: "p24",
    slug: "baccarat-rouge-540",
    name: "Baccarat Rouge 540",
    description:
      "Ambergris, saffron, and cedar create a luminous candy-floral skin scent. Instantly recognizable.",
    price: 11900,
    image: productImage("p24"),
    category: "Unisex",
    tags: ["Best Seller", "Hot"],
    stock: 14,
    popularity: 99,
  },
  {
    id: "p25",
    slug: "mont-blanc-legend",
    name: "Mont Blanc Legend",
    description:
      "Fruity aromatic opening with tonka and woods — versatile daily signature.",
    price: 6100,
    image: productImage("p25"),
    category: "Men",
    tags: ["Hot"],
    stock: 52,
    popularity: 86,
  },
  {
    id: "p26",
    slug: "alika",
    name: "Alika",
    description:
      "Soft florals and musk with a hint of fruit. Feminine, graceful, and easy to love.",
    price: 6300,
    image: productImage("p26"),
    category: "Women",
    tags: ["New"],
    stock: 41,
    popularity: 81,
  },
  {
    id: "p27",
    slug: "xvii-noir-signature",
    name: "XVII Noir Signature",
    description:
      "House exclusive: dark vanilla, iris, and smoked woods. Limited batches for collectors.",
    price: 13200,
    image: productImage("p27"),
    category: "Men",
    tags: ["New", "Hot"],
    stock: 10,
    popularity: 94,
  },
  {
    id: "p28",
    slug: "rose-eclat",
    name: "Rose Éclat",
    description:
      "Damask rose and peony with a whisper of oud. Feminine extrait with couture polish.",
    price: 8800,
    image: productImage("p28"),
    category: "Women",
    tags: ["New", "Best Seller"],
    stock: 24,
    popularity: 92,
  },
];

export function productBySlug(slug: string): Product | undefined {
  return SEED_PRODUCTS.find((p) => p.slug === slug);
}

export function productsInCollection(slug: string): Product[] {
  const all = SEED_PRODUCTS;
  switch (slug) {
    case "men":
      return all.filter((p) => p.category === "Men");
    case "women":
      return all.filter((p) => p.category === "Women");
    case "unisex":
      return all.filter((p) => p.category === "Unisex");
    case "premium":
      return all.filter((p) => p.price >= 10000);
    case "budget":
      return all.filter((p) => p.price < 7000);
    case "best-sellers":
      return all.filter((p) => p.tags.includes("Best Seller"));
    default:
      return all;
  }
}
