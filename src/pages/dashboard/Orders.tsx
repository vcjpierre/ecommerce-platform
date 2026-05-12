import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getOrdersByUser } from "../../data/orders";
import Pagination from "../../components/dashboard/Pagination";
import type { Order } from "../../types";

const PAGE_SIZE = 6;

export default function Orders() {
  const { user } = useAuth();
  const orders = user ? getOrdersByUser(`user_${user.email.length % 3 + 1}`) : [];
  const [sort, setSort] = useState<string>("newest");
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => {
    const c = [...orders];
    if (sort === "newest") c.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (sort === "oldest") c.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    if (sort === "highest") c.sort((a, b) => b.total - a.total);
    if (sort === "lowest") c.sort((a, b) => a.total - b.total);
    return c;
  }, [orders, sort]);

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const pageOrders = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const statusClass = (s: Order["status"]) =>
    s === "delivered" ? "bg-green-100 text-green-700" :
    s === "cancelled" ? "bg-red-100 text-red-600" :
    s === "shipped" ? "bg-blue-100 text-blue-700" :
    "bg-yellow-100 text-yellow-700";

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-brand">Order History</h2>
        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value); setPage(1); }}
          className="border border-border rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-800 dark:border-slate-700"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="highest">Highest</option>
          <option value="lowest">Lowest</option>
        </select>
      </div>

      {pageOrders.length === 0 ? (
        <p className="text-sm text-muted">No orders found.</p>
      ) : (
        <div className="overflow-x-auto border border-border rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left">
              <tr>
                <th className="px-4 py-3 font-medium text-muted">Order</th>
                <th className="px-4 py-3 font-medium text-muted">Date</th>
                <th className="px-4 py-3 font-medium text-muted">Status</th>
                <th className="px-4 py-3 font-medium text-muted">Total</th>
                <th className="px-4 py-3 font-medium text-muted"></th>
              </tr>
            </thead>
            <tbody>
              {pageOrders.map((o) => (
                <tr key={o.id} className="border-t border-border">
                  <td className="px-4 py-3 font-medium text-brand">{o.id}</td>
                  <td className="px-4 py-3 text-muted">
                    {new Date(o.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusClass(o.status)}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-brand">${o.total.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <Link
                      to={`/dashboard/orders/${o.id}`}
                      className="text-accent hover:underline text-xs font-medium"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination current={page} total={totalPages} onPage={setPage} />
    </div>
  );
}
