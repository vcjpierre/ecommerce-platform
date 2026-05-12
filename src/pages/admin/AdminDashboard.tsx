import orders from "../../data/orders";
import products from "../../data/products";
import StatsCard from "../../components/dashboard/StatsCard";

export default function AdminDashboard() {
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;

  const usersData = localStorage.getItem("store_users");
  const userCount = usersData ? Object.keys(JSON.parse(usersData)).length : 0;

  const recentOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 5);

  const statusClass = (s: string) =>
    s === "delivered" ? "bg-green-100 text-green-700" :
    s === "cancelled" ? "bg-red-100 text-red-600" :
    s === "shipped" ? "bg-blue-100 text-blue-700" :
    "bg-yellow-100 text-yellow-700";

  const stats = [
    { label: "Total Revenue", value: `$${totalRevenue.toFixed(2)}`, icon: "dollar" as const },
    { label: "Total Orders", value: totalOrders, icon: "order" as const },
    { label: "Products", value: totalProducts, icon: "heart" as const },
    { label: "Registered Users", value: userCount, icon: "user" as const },
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold text-brand mb-5">Analytics Overview</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatsCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mt-8 bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-sm font-semibold text-brand mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left">
              <tr>
                <th className="px-3 py-2 font-medium text-muted">Order</th>
                <th className="px-3 py-2 font-medium text-muted">Customer</th>
                <th className="px-3 py-2 font-medium text-muted">Status</th>
                <th className="px-3 py-2 font-medium text-muted text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id} className="border-t border-border">
                  <td className="px-3 py-2.5 font-medium text-brand">{o.id}</td>
                  <td className="px-3 py-2.5 text-muted">{o.shipping.firstName} {o.shipping.lastName}</td>
                  <td className="px-3 py-2.5">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusClass(o.status)}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right font-semibold text-brand">${o.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
