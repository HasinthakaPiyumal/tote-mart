export type CatalogProduct = {
  slug: string;
  name: string;
  price: number; // in cents
  image: string;
  tag?: string;
  description?: string;
  features?: string[];
};

export const catalog: CatalogProduct[] = [
  {
    slug: "classic-canvas-tote-bag-beige-color",
    name: "Classic Canvas Tote",
    price: 2999,
    image: "/classic-canvas-tote-bag-beige-color.jpg",
    tag: "Bestseller",
    description:
      "A durable canvas tote perfect for everyday errands and weekend adventures.",
    features: ["100% cotton canvas", "Reinforced handles", "Inner pocket"],
  },
  {
    slug: "eco-friendly-jute-tote-bag-natural-fiber",
    name: "Eco-Friendly Jute Bag",
    price: 2499,
    image: "/eco-friendly-jute-tote-bag-natural-fiber.jpg",
    tag: "Sustainable",
    description:
      "Crafted from natural jute fibers for a sturdy, eco-conscious carry.",
    features: ["Natural jute", "Biodegradable", "Spacious compartment"],
  },
  {
    slug: "premium-leather-tote-bag-brown-elegant",
    name: "Premium Leather Tote",
    price: 8999,
    image: "/premium-leather-tote-bag-brown-elegant.jpg",
    tag: "Premium",
    description:
      "An elegant leather tote for work, travel, and everything in between.",
    features: ["Genuine leather", "Zipper closure", "Padded laptop sleeve"],
  },
  {
    slug: "minimalist-white-cotton-tote-bag-simple",
    name: "Minimalist Cotton Bag",
    price: 1999,
    image: "/minimalist-white-cotton-tote-bag-simple.jpg",
    description:
      "A simple and lightweight cotton tote for everyday essentials.",
    features: ["Lightweight", "Machine-washable", "Foldable"],
  },
  {
    slug: "vintage-style-tote-bag-retro-design",
    name: "Vintage Style Tote",
    price: 3499,
    image: "/vintage-style-tote-bag-retro-design.jpg",
    description: "Retro-inspired design with modern durability.",
    features: ["Retro print", "Heavyweight fabric", "Long straps"],
  },
  {
    slug: "large-shopping-tote-bag-spacious-green",
    name: "Large Shopping Tote",
    price: 3999,
    image: "/large-shopping-tote-bag-spacious-green.jpg",
    description: "Extra capacity for market runs and beach days.",
    features: ["XL capacity", "Reinforced base", "Wide opening"],
  },
];

export function getProductBySlug(slug: string) {
  return catalog.find((p) => p.slug === slug);
}
