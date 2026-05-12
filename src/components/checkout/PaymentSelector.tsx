const methods = [
  { value: "card", label: "Credit / Debit Card", icon: "💳" },
  { value: "wallet", label: "Digital Wallet", icon: "📱" },
  { value: "cod", label: "Cash on Delivery", icon: "💵" },
] as const;

export type PaymentMethod = (typeof methods)[number]["value"];

interface Props {
  value: PaymentMethod;
  onChange: (v: PaymentMethod) => void;
  cardErrors?: Record<string, string>;
}

export default function PaymentSelector({ value, onChange, cardErrors }: Props) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-brand">Payment Method</h2>

      <div className="space-y-2">
        {methods.map((m) => (
          <label
            key={m.value}
            className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer transition-colors ${
              value === m.value
                ? "border-brand bg-brand/5 dark:border-slate-500 dark:bg-slate-700/20"
                : "border-border hover:border-brand/30"
            }`}
          >
            <input
              type="radio"
              name="payment"
              value={m.value}
              checked={value === m.value}
              onChange={() => onChange(m.value)}
              className="accent-brand"
            />
            <span className="text-sm">{m.icon}</span>
            <span className="text-sm font-medium text-brand">{m.label}</span>
          </label>
        ))}
      </div>

      {value === "card" && (
        <div className="space-y-3 pt-2">
          <div>
            <label className="text-sm font-medium text-brand block mb-1.5">Card Number</label>
            <input
              placeholder="1234 5678 9012 3456"
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${cardErrors?.number ? "border-red-400" : "border-border"}`}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-brand block mb-1.5">Expiry</label>
              <input
                placeholder="MM/YY"
                className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${cardErrors?.expiry ? "border-red-400" : "border-border"}`}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-brand block mb-1.5">CVC</label>
              <input
                placeholder="123"
                className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${cardErrors?.cvc ? "border-red-400" : "border-border"}`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
