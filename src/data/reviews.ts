import type { Review } from "../types";

const reviewData: Record<number, Review[]> = {};
const authors = ["Alex M.", "Jordan K.", "Sam T.", "Riley P.", "Casey L.", "Morgan R."];

export function getReviews(productId: number): Review[] {
  if (!reviewData[productId]) {
    reviewData[productId] = Array.from({ length: 4 + Math.floor(Math.random() * 4) }, (_, i) => ({
      id: productId * 100 + i,
      productId,
      author: authors[i % authors.length],
      rating: 3 + Math.floor(Math.random() * 3),
      title: ["Great quality!", "Love it", "Worth every penny", "Nice but runs small", "Perfect fit", "Would buy again"][i % 6],
      body: "Really impressed with the quality and design. Fast shipping too.",
      createdAt: new Date(Date.now() - Math.random() * 60 * 86400000).toISOString(),
    }));
  }
  return reviewData[productId];
}
