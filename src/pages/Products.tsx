import { useState } from "react";
import products from "../data/products";
import useProducts from "../hooks/useProducts";
import useInfiniteScroll from "../hooks/useInfiniteScroll";
import ProductGrid from "../components/products/ProductGrid";
import FilterSidebar from "../components/products/FilterSidebar";
import SortDropdown from "../components/products/SortDropdown";

export default function Products() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const {
    visible,
    hasMore,
    filters,
    sort,
    setSort,
    loadMore,
    toggleCategory,
    setPriceRange,
    resetFilters,
    total,
  } = useProducts(products);

  const sentinelRef = useInfiniteScroll(loadMore, hasMore);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-brand tracking-tight">
            Products
          </h1>
          <p className="text-sm text-muted mt-1">{total} items</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="lg:hidden text-sm text-muted hover:text-brand flex items-center gap-1.5"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
          </button>
          <SortDropdown value={sort} onChange={setSort} />
        </div>
      </div>

      <div className="flex gap-8">
        <div className="hidden lg:block">
          <FilterSidebar
            selectedCategories={filters.categories}
            priceRange={filters.priceRange}
            onCategoryChange={toggleCategory}
            onPriceChange={setPriceRange}
            onClear={resetFilters}
          />
        </div>

        <div className="flex-1 min-w-0">
          {visible.length > 0 ? (
            <>
              <ProductGrid products={visible} />
              {hasMore && (
                <div ref={sentinelRef} className="h-10 mt-8 flex justify-center">
                  <div className="w-6 h-6 border-2 border-brand/30 border-t-brand rounded-full animate-spin" />
                </div>
              )}
              {!hasMore && visible.length > 0 && (
                <p className="text-center text-sm text-muted mt-8">
                  Showing all {visible.length} items
                </p>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted">No products match your filters.</p>
              <button
                onClick={resetFilters}
                className="mt-2 text-sm text-accent hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/20" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-6 overflow-y-auto shadow-xl dark:bg-slate-800">
            <div className="flex justify-end mb-4">
              <button onClick={() => setMobileFiltersOpen(false)} className="p-1">
                <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <FilterSidebar
              selectedCategories={filters.categories}
              priceRange={filters.priceRange}
              onCategoryChange={(cat) => { toggleCategory(cat); setMobileFiltersOpen(false); }}
              onPriceChange={setPriceRange}
              onClear={() => { resetFilters(); setMobileFiltersOpen(false); }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
