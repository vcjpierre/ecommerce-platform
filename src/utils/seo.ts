export const SITE_NAME = "Store";
export const SITE_URL = "https://store.example.com";
export const SITE_DESC = "Premium products curated for modern living.";

export function productMeta(product: { name: string; description: string; price: number; image: string }) {
  return {
    title: `${product.name} — ${SITE_NAME}`,
    description: product.description.slice(0, 160),
    og: {
      title: product.name,
      description: product.description.slice(0, 160),
      image: product.image,
      url: `${SITE_URL}/products/${product.name.toLowerCase().replace(/\s+/g, "-")}`,
    },
  };
}
