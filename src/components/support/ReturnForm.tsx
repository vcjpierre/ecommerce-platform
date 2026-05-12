import { useState } from "react";
import { useNotification } from "../../context/NotificationContext";
import { getOrderById } from "../../data/orders";
import type { Order } from "../../types";

interface Props {
  order: Order;
}

const reasons = [
  "Wrong item received",
  "Damaged or defective",
  "Size or fit issue",
  "Changed mind",
  "Other",
];

export default function ReturnForm({ order }: Props) {
  const { notify } = useNotification();
  const [reason, setReason] = useState(reasons[0]);
  const [submitted, setSubmitted] = useState(false);

  if (order.status !== "delivered") {
    return (
      <div className="bg-surface rounded-xl p-5 border border-border">
        <p className="text-sm text-muted">Returns are only available after delivery.</p>
      </div>
    );
  }

  if (order.returnRequest) {
    return (
      <div className="bg-surface rounded-xl p-5 border border-border">
        <h3 className="text-sm font-semibold text-brand mb-2">Return Request</h3>
        <p className="text-sm text-muted">
          Status: <span className="font-medium capitalize">{order.returnRequest.status}</span>
        </p>
        <p className="text-sm text-muted">Reason: {order.returnRequest.reason}</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="bg-green-50 rounded-xl p-5 border border-green-200">
        <p className="text-sm font-semibold text-green-700">Return Request Submitted</p>
        <p className="text-sm text-green-600 mt-1">We'll review and get back to you within 2–3 business days.</p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const o = getOrderById(order.id);
    if (o) {
      o.returnRequest = { reason, status: "pending", createdAt: new Date().toISOString() };
    }
    setSubmitted(true);
    notify("Return request submitted.", "success");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-xl p-5 border border-border space-y-3">
      <h3 className="text-sm font-semibold text-brand">Request a Return</h3>
      <select
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-800 dark:border-slate-700"
      >
        {reasons.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
      <button
        type="submit"
        className="bg-brand hover:bg-brand-light text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600"
      >
        Submit Return Request
      </button>
    </form>
  );
}
