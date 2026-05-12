import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import products, { categoriesList } from "../../data/products";
import { useNotification } from "../../context/NotificationContext";
import Pagination from "../../components/dashboard/Pagination";

const PAGE_SIZE = 10;

export default function AdminProducts() {
  const { notify } = useNotification();
  const [list, setList] = useState(products);
  const [catFilter, setCatFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let r = [...list];
    if (catFilter !== "all") r = r.filter((p) => p.category === catFilter);
    return r;
  }, [list, catFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageProducts = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = (id: number) => {
    setList((prev) => prev.filter((p) => p.id !== id));
    notify("Product deleted.", "success");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-brand">Products</h2>
        <div className="flex gap-3">
          <select
            value={catFilter}
            onChange={(e) => { setCatFilter(e.target.value); setPage(1); }}
            className="border border-border rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-800 dark:border-slate-700"
          >
            <option value="all">All Categories</option>
            {categoriesList.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <Link
            to="/admin/products/new"
            className="bg-brand hover:bg-brand-light text-white px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            + New Product
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto border border-border rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left">
            <tr>
              <th className="px-4 py-3 font-medium text-muted">Product</th>
              <th className="px-4 py-3 font-medium text-muted">Category</th>
              <th className="px-4 py-3 font-medium text-muted">Price</th>
              <th className="px-4 py-3 font-medium text-muted">Stock</th>
              <th className="px-4 py-3 font-medium text-muted text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageProducts.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-12 rounded overflow-hidden bg-surface border border-border shrink-0">
                    <img src={p.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <span className="font-medium text-brand truncate max-w-[180px]">{p.name}</span>
                </td>
                <td className="px-4 py-3 text-muted">{p.category}</td>
                <td className="px-4 py-3 font-semibold text-brand">${p.price.toFixed(2)}</td>
                <td className="px-4 py-3 text-muted">{p.stock ?? "—"}</td>
                <td className="px-4 py-3 text-right space-x-3">
                  <Link to={`/admin/products/${p.id}/edit`} className="text-accent hover:underline text-xs font-medium">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:underline text-xs font-medium">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination current={page} total={totalPages} onPage={setPage} />
    </div>
  );
}
