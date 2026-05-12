import { Link } from "react-router-dom";
import type { Product } from "../../types";

interface Props {
  current: Product;
  products: Product[];
}

export default function RelatedProducts({ current, products }: Props) {
  const related = products
    .filter((p) => p.category === current.category && p.id !== current.id)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section>
      <h2 className="text-xl font-bold text-brand tracking-tight mb-6">
        You Might Also Like
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {related.map((p) => (
          <Link
            key={p.id}
            to={`/products/${p.id}`}
            className="group flex flex-col bg-white rounded-lg border border-border overflow-hidden transition-shadow hover:shadow-lg dark:bg-slate-800 dark:border-slate-700"
          >
            <div className="aspect-[4/5] bg-surface overflow-hidden">
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-3">
              <p className="text-xs text-muted uppercase tracking-wider">{p.category}</p>
              <p className="text-sm font-medium text-brand truncate mt-1">{p.name}</p>
              <p className="text-sm font-semibold text-brand mt-1">${p.price.toFixed(2)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
