const categories = [
  {
    name: "Electronics",
    items: ["Laptops", "Phones", "Headphones", "Cameras"],
  },
  { name: "Clothing", items: ["Tops", "Bottoms", "Outerwear", "Activewear"] },
  { name: "Home & Living", items: ["Furniture", "Decor", "Kitchen", "Bedding"] },
  { name: "Accessories", items: ["Bags", "Watches", "Jewelry", "Sunglasses"] },
  { name: "Footwear", items: ["Sneakers", "Boots", "Sandals", "Formal"] },
  { name: "Beauty", items: ["Skincare", "Makeup", "Fragrance", "Hair"] },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MegaMenu({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/20"
        onClick={onClose}
      />
      <div className="absolute left-0 right-0 top-full z-50 bg-white border-b border-border shadow-xl dark:bg-slate-800 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {categories.map((cat) => (
              <div key={cat.name}>
                <h3 className="text-sm font-semibold text-brand mb-3">
                  {cat.name}
                </h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-muted hover:text-brand transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
