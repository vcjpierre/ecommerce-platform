import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import products from "../data/products";
import ProductGrid from "../components/products/ProductGrid";

export default function NewArrivals() {
  const sorted = useMemo(
    () =>
      [...products].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    []
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Helmet>
        <title>New Arrivals — Store</title>
        <meta
          name="description"
          content="Discover the latest additions to our collection. Fresh drops added weekly."
        />
      </Helmet>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand tracking-tight">
          New Arrivals
        </h1>
        <p className="text-sm text-muted mt-1">
          The latest products added to our collection
        </p>
      </div>

      <ProductGrid products={sorted} />
    </div>
  );
}
