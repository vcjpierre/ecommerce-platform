import { Link } from "react-router-dom";
import type { Product } from "../../types";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col bg-white rounded-lg border border-border overflow-hidden transition-shadow hover:shadow-lg dark:bg-slate-800 dark:border-slate-700"
    >
      <div className="relative aspect-[4/5] bg-surface overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.originalPrice && (
          <span className="absolute top-3 left-3 bg-accent text-white text-xs font-semibold px-2.5 py-1 rounded">
            Sale
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1.5 p-4">
        <span className="text-xs text-muted uppercase tracking-wider">
          {product.category}
        </span>
        <h3 className="font-medium text-sm text-brand leading-tight">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-brand">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <svg
              key={i}
              className={`w-3 h-3 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-xs text-muted ml-1">{product.rating}</span>
        </div>
      </div>
    </Link>
  );
}
