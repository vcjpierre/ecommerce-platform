import type { Product } from "../../types";
import ProductCard from "../products/ProductCard";

interface Props {
  title: string;
  products: Product[];
}

export default function CategorySection({ title, products }: Props) {
  if (products.length === 0) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-brand tracking-tight">{title}</h2>
        <a
          href="/products"
          className="text-sm font-medium text-accent hover:underline"
        >
          View All &rarr;
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
