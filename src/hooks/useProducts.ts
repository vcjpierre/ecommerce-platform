import type { Product } from "../types";
import type { FilterState, SortOption } from "../types";
import { useMemo, useState } from "react";

const PAGE_SIZE = 12;

export default function useProducts(products: Product[]) {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 200],
  });
  const [sort, setSort] = useState<SortOption>("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    let result = [...products];

    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    switch (sort) {
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [products, filters, sort]);

  const visible = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount]
  );
  const hasMore = visible.length < filtered.length;

  const loadMore = () => setVisibleCount((c) => c + PAGE_SIZE);

  const resetFilters = () => {
    setFilters({ categories: [], priceRange: [0, 200] });
    setVisibleCount(PAGE_SIZE);
  };

  const toggleCategory = (cat: string) => {
    setFilters((f) => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter((c) => c !== cat)
        : [...f.categories, cat],
    }));
    setVisibleCount(PAGE_SIZE);
  };

  const setPriceRange = (range: [number, number]) => {
    setFilters((f) => ({ ...f, priceRange: range }));
    setVisibleCount(PAGE_SIZE);
  };

  return {
    visible,
    hasMore,
    filters,
    sort,
    setSort,
    loadMore,
    toggleCategory,
    setPriceRange,
    resetFilters,
    total: filtered.length,
  };
}
