import { useSearchParams, Link } from "react-router-dom";
import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import products from "../data/products";
import ProductGrid from "../components/products/ProductGrid";

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q") ?? "";

  const results = useMemo(
    () =>
      q.trim()
        ? products.filter((p) =>
            p.name.toLowerCase().includes(q.toLowerCase())
          )
        : [],
    [q]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Helmet>
        <title>{q ? `Search: ${q} — Store` : "Search — Store"}</title>
      </Helmet>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand tracking-tight">
          {q ? `Results for "${q}"` : "Search"}
        </h1>
        <p className="text-sm text-muted mt-1">
          {q
            ? `${results.length} product${results.length === 1 ? "" : "s"} found`
            : "Enter a search term to find products."}
        </p>
      </div>

      {!q.trim() ? (
        <div className="text-center py-20">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-muted">Type something in the search bar above.</p>
          <Link to="/products" className="text-accent hover:underline text-sm mt-2 inline-block">
            Browse all products
          </Link>
        </div>
      ) : results.length > 0 ? (
        <ProductGrid products={results} />
      ) : (
        <div className="text-center py-20">
          <p className="text-muted">No products matched your search.</p>
          <Link to="/products" className="text-accent hover:underline text-sm mt-2 inline-block">
            Browse all products
          </Link>
        </div>
      )}
    </div>
  );
}
