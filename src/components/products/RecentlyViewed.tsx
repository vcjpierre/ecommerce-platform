import { Link } from "react-router-dom";
import products from "../../data/products";
import { useRecentlyViewed } from "../../context/RecentlyViewedContext";

export default function RecentlyViewed() {
  const { items } = useRecentlyViewed();
  const viewed = items
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (viewed.length === 0) return null;

  return (
    <section>
      <h2 className="text-xl font-bold text-brand tracking-tight mb-6">
        Recently Viewed
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {viewed.slice(0, 4).map((p) =>
          p ? (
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
          ) : null
        )}
      </div>
    </section>
  );
}
