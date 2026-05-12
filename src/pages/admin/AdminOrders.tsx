import { useState, useMemo } from "react";
import orders from "../../data/orders";
import Pagination from "../../components/dashboard/Pagination";
import type { Order } from "../../types";

const PAGE_SIZE = 8;

export default function AdminOrders() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [dateSort, setDateSort] = useState<string>("newest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = [...orders];
    if (statusFilter !== "all") result = result.filter((o) => o.status === statusFilter);
    if (dateSort === "newest") result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    else result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return result;
  }, [statusFilter, dateSort]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageOrders = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const statusClass = (s: Order["status"]) =>
    s === "delivered" ? "bg-green-100 text-green-700" :
    s === "cancelled" ? "bg-red-100 text-red-600" :
    s === "shipped" ? "bg-blue-100 text-blue-700" :
    "bg-yellow-100 text-yellow-700";

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-brand">All Orders</h2>
        <div className="flex gap-3">
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="border border-border rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-800 dark:border-slate-700"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            value={dateSort}
            onChange={(e) => setDateSort(e.target.value)}
            className="border border-border rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-800 dark:border-slate-700"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto border border-border rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left">
            <tr>
              <th className="px-4 py-3 font-medium text-muted">Order</th>
              <th className="px-4 py-3 font-medium text-muted">Customer</th>
              <th className="px-4 py-3 font-medium text-muted">Date</th>
              <th className="px-4 py-3 font-medium text-muted">Status</th>
              <th className="px-4 py-3 font-medium text-muted text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {pageOrders.map((o) => (
              <tr key={o.id} className="border-t border-border">
                <td className="px-4 py-3 font-medium text-brand">{o.id}</td>
                <td className="px-4 py-3 text-muted">{o.shipping.firstName} {o.shipping.lastName}</td>
                <td className="px-4 py-3 text-muted">{new Date(o.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusClass(o.status)}`}>
                    {o.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-semibold text-brand">${o.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination current={page} total={totalPages} onPage={setPage} />
    </div>
  );
}
