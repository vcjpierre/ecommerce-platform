import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categoriesList } from "../../data/products";
import { useNotification } from "../../context/NotificationContext";

export default function AdminNewProduct() {
  const { notify } = useNotification();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: categoriesList[0],
    price: "",
    originalPrice: "",
    image: "",
    sizes: "S,M,L,XL",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.description.trim()) e.description = "Required";
    if (!form.price || isNaN(Number(form.price))) e.price = "Valid price required";
    if (!form.image.trim()) e.image = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    notify("Product created! (demo)", "success");
    navigate("/admin/products");
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-brand mb-5">New Product</h2>

      <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
        <div>
          <label className="text-sm font-medium text-brand block mb-1">Name</label>
          <input value={form.name} onChange={set("name")}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors.name ? "border-red-400" : "border-border"}`}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-brand block mb-1">Description</label>
          <textarea value={form.description} onChange={set("description")} rows={3}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 resize-none ${errors.description ? "border-red-400" : "border-border"}`}
          />
          {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-brand block mb-1">Category</label>
            <select value={form.category} onChange={set("category")}
               className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-800 dark:border-slate-700"
            >
              {categoriesList.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-brand block mb-1">Price ($)</label>
            <input value={form.price} onChange={set("price")} type="number" step="0.01" min="0"
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors.price ? "border-red-400" : "border-border"}`}
            />
            {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-brand block mb-1">Original Price (optional)</label>
          <input value={form.originalPrice} onChange={set("originalPrice")} type="number" step="0.01" min="0"
            className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-brand block mb-1">Image URL</label>
          <input value={form.image} onChange={set("image")}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors.image ? "border-red-400" : "border-border"}`}
            placeholder="https://..."
          />
          {errors.image && <p className="text-xs text-red-500 mt-1">{errors.image}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-brand block mb-1">Sizes (comma-separated)</label>
          <input value={form.sizes} onChange={set("sizes")}
            className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
            placeholder="S,M,L,XL"
          />
        </div>

        <button type="submit" className="bg-brand hover:bg-brand-light text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600">
          Create Product
        </button>
      </form>
    </div>
  );
}
