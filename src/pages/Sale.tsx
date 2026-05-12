import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import products from "../data/products";
import ProductGrid from "../components/products/ProductGrid";

export default function Sale() {
  const saleProducts = useMemo(
    () => products.filter((p) => p.originalPrice && p.originalPrice > p.price),
    []
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Helmet>
        <title>Sale — Store</title>
        <meta
          name="description"
          content="Shop our best deals and discounted items. Limited-time offers on premium products."
        />
      </Helmet>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand tracking-tight">Sale</h1>
        <p className="text-sm text-muted mt-1">
          {saleProducts.length} items on sale
        </p>
      </div>

      {saleProducts.length > 0 ? (
        <ProductGrid products={saleProducts} />
      ) : (
        <div className="text-center py-20">
          <p className="text-muted">No items are currently on sale.</p>
        </div>
      )}
    </div>
  );
}
