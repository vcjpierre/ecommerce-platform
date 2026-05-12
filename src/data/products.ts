import type { Product } from "../types";

const categories = [
  "Electronics",
  "Clothing",
  "Home & Living",
  "Accessories",
  "Footwear",
  "Beauty",
];

const allSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const gallerySeed = ["a", "b", "c", "d"];

const products: Product[] = Array.from({ length: 48 }, (_, i) => {
  const cat = categories[i % categories.length];
  const basePrice = 19.99 + (i % 12) * 15;
  return {
    id: i + 1,
    name: `${cat} Product ${i + 1}`,
    price: +(Math.random() > 0.3 ? basePrice : basePrice * 0.8).toFixed(2),
    originalPrice:
      Math.random() > 0.5 ? +(basePrice * 1.3).toFixed(2) : undefined,
    category: cat,
    image: `https://picsum.photos/seed/prod${i + 1}/400/500`,
    images: gallerySeed.map(
      (s) => `https://picsum.photos/seed/prod${i + 1}${s}/800/1000`
    ),
    sizes: allSizes.slice(0, 3 + (i % 4)),
    stock: i < 5 ? 0 : i < 10 ? 2 + (i % 3) : 15 + (i % 20),
    rating: +(3 + Math.random() * 2).toFixed(1),
    description: `Premium ${cat.toLowerCase()} designed for modern living. Thoughtfully crafted from high-quality materials for lasting comfort and style.`,
    createdAt: new Date(
      Date.now() - Math.random() * 90 * 86400000
    ).toISOString(),
  };
});

export const categoriesList = categories;
export default products;
