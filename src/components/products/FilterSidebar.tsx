import { categoriesList } from "../../data/products";

interface Props {
  selectedCategories: string[];
  priceRange: [number, number];
  onCategoryChange: (cat: string) => void;
  onPriceChange: (range: [number, number]) => void;
  onClear: () => void;
}

const MAX_PRICE = 200;

export default function FilterSidebar({
  selectedCategories,
  priceRange,
  onCategoryChange,
  onPriceChange,
  onClear,
}: Props) {
  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="lg:sticky lg:top-24 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-brand">Filters</h2>
          <button
            onClick={onClear}
            className="text-xs text-accent hover:underline"
          >
            Clear all
          </button>
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-brand mb-3">
            Category
          </legend>
          <div className="space-y-2">
            {categoriesList.map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-2.5 text-sm text-muted cursor-pointer hover:text-brand transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => onCategoryChange(cat)}
                  className="w-4 h-4 rounded border-border text-accent focus:ring-accent/30"
                />
                {cat}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium text-brand mb-3">
            Price Range
          </legend>
          <div className="space-y-3">
            <input
              type="range"
              min={0}
              max={MAX_PRICE}
              value={priceRange[1]}
              onChange={(e) =>
                onPriceChange([priceRange[0], Number(e.target.value)])
              }
              className="w-full accent-accent"
            />
            <div className="flex justify-between text-xs text-muted">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </fieldset>
      </div>
    </aside>
  );
}
