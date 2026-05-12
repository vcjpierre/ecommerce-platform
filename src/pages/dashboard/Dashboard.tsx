import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";
import { getOrdersByUser } from "../../data/orders";
import StatsCard from "../../components/dashboard/StatsCard";

export default function DashboardOverview() {
  const { user } = useAuth();
  const { items } = useWishlist();
  const orders = user ? getOrdersByUser(`user_${user.email.length % 3 + 1}`) : [];
  const totalSpent = orders.reduce((s, o) => s + o.total, 0);

  const stats = [
    { label: "Total Orders", value: orders.length, icon: "order" as const },
    { label: "Total Spent", value: `$${totalSpent.toFixed(2)}`, icon: "dollar" as const },
    { label: "Wishlist Items", value: items.length, icon: "heart" as const },
    { label: "Account", value: "Active", icon: "user" as const },
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold text-brand mb-5">Overview</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {stats.map((s) => (
          <StatsCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mt-8 bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-sm font-semibold text-brand mb-2">Recent Activity</h3>
        {orders.length > 0 ? (
          <div className="space-y-3">
            {orders.slice(0, 3).map((o) => (
              <div key={o.id} className="flex items-center justify-between text-sm">
                <span className="text-muted">{o.id}</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  o.status === "delivered" ? "bg-green-100 text-green-700" :
                  o.status === "cancelled" ? "bg-red-100 text-red-600" :
                  o.status === "shipped" ? "bg-blue-100 text-blue-700" :
                  "bg-yellow-100 text-yellow-700"
                }`}>
                  {o.status}
                </span>
                <span className="font-medium text-brand">${o.total.toFixed(2)}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">No orders yet.</p>
        )}
      </div>
    </div>
  );
}
