import type { Order } from "../../types";

interface Props {
  order: Order;
}

const steps: { key: Order["status"]; label: string }[] = [
  { key: "pending", label: "Order Placed" },
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];

export default function OrderTimeline({ order }: Props) {
  const currentIdx = steps.findIndex((s) => s.key === order.status);
  const isCancelled = order.status === "cancelled";

  if (isCancelled) {
    return (
      <div className="bg-surface rounded-xl p-5 border border-border">
        <h3 className="text-sm font-semibold text-brand mb-3">Order Status</h3>
        <div className="flex items-center gap-2 text-red-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span className="text-sm font-medium">Cancelled</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-xl p-5 border border-border">
      <h3 className="text-sm font-semibold text-brand mb-5">Order Tracking</h3>
      <div className="space-y-0">
        {steps.map((step, i) => {
          const done = i <= currentIdx;
          const isLast = i === steps.length - 1;
          return (
            <div key={step.key} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    done ? "bg-brand dark:bg-slate-600" : "bg-gray-200 dark:bg-slate-600"
                  }`}
                >
                  {done && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                {!isLast && (
                  <div className={`w-0.5 h-8 ${done && currentIdx !== i ? "bg-brand dark:bg-slate-600" : "bg-gray-200 dark:bg-slate-700"}`} />
                )}
              </div>
              <div className="pb-6">
                <p className={`text-sm font-medium ${done ? "text-brand" : "text-gray-400"}`}>
                  {step.label}
                </p>
                {done && order.tracking && i === currentIdx && order.tracking.length > 0 && (
                  <p className="text-xs text-muted mt-1">
                    {order.tracking[0].description} — {order.tracking[0].location}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
