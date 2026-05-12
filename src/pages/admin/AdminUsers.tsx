import { useMemo } from "react";
import orders from "../../data/orders";

export default function AdminUsers() {
  const usersRaw = localStorage.getItem("store_users");
  const users: Record<string, { name: string; password: string; role?: string }> = usersRaw
    ? JSON.parse(usersRaw)
    : {};

  const userList = useMemo(
    () =>
      Object.entries(users).map(([email, data]) => {
        const userOrders = orders.filter(
          (o) => o.userId === `user_${email.length % 3 + 1}`
        );
        const totalSpent = userOrders.reduce((s, o) => s + o.total, 0);
        return {
          email,
          name: data.name,
          role: data.role ?? "user",
          orderCount: userOrders.length,
          totalSpent,
        };
      }),
    []
  );

  return (
    <div>
      <h2 className="text-lg font-semibold text-brand mb-5">Users</h2>

      <div className="overflow-x-auto border border-border rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left">
            <tr>
              <th className="px-4 py-3 font-medium text-muted">Name</th>
              <th className="px-4 py-3 font-medium text-muted">Email</th>
              <th className="px-4 py-3 font-medium text-muted">Role</th>
              <th className="px-4 py-3 font-medium text-muted">Orders</th>
              <th className="px-4 py-3 font-medium text-muted text-right">Total Spent</th>
            </tr>
          </thead>
          <tbody>
            {userList.map((u) => (
              <tr key={u.email} className="border-t border-border">
                <td className="px-4 py-3 font-medium text-brand">{u.name}</td>
                <td className="px-4 py-3 text-muted">{u.email}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-600"
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">{u.orderCount}</td>
                <td className="px-4 py-3 text-right font-semibold text-brand">
                  ${u.totalSpent.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
