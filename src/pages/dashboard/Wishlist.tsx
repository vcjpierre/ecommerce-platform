import { Link } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext";
import products from "../../data/products";

export default function Wishlist() {
  const { items, remove } = useWishlist();
  const wishlistProducts = items
    .map((w) => products.find((p) => p.id === w.productId))
    .filter(Boolean);

  return (
    <div>
      <h2 className="text-lg font-semibold text-brand mb-5">
        Wishlist ({wishlistProducts.length})
      </h2>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-12">
          <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <p className="text-sm text-muted mb-3">Your wishlist is empty.</p>
          <Link to="/products" className="text-accent hover:underline text-sm font-medium">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {wishlistProducts.map((p) =>
            p ? (
              <div key={p.id} className="flex gap-4 border border-border rounded-xl p-4">
                <Link to={`/products/${p.id}`} className="w-20 h-24 shrink-0 rounded-lg overflow-hidden bg-surface">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${p.id}`} className="text-sm font-medium text-brand hover:underline block truncate">
                    {p.name}
                  </Link>
                  <p className="text-xs text-muted mt-0.5">{p.category}</p>
                  <p className="text-sm font-semibold text-brand mt-2">${p.price.toFixed(2)}</p>
                  <button
                    onClick={() => remove(p.id)}
                    className="text-xs text-accent hover:underline mt-2"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}
