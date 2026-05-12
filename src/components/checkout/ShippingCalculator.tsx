import { regions, getShippingRate, getShippingMethods, isFreeShippingEligible } from "./shippingRates";
import type { Region, Method } from "./shippingRates";

interface Props {
  region: Region;
  method: Method;
  subtotal: number;
  onRegionChange: (r: Region) => void;
  onMethodChange: (m: Method) => void;
}

export default function ShippingCalculator({
  region,
  method,
  subtotal,
  onRegionChange,
  onMethodChange,
}: Props) {
  const freeShipping = isFreeShippingEligible(region, subtotal);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-brand">Shipping Method</h2>

      <div>
        <label className="text-sm font-medium text-brand block mb-1.5">Region</label>
        <select
          value={region}
          onChange={(e) => onRegionChange(e.target.value as Region)}
          className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 bg-white dark:bg-slate-800 dark:border-slate-700"
        >
          {regions.map((r) => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        {getShippingMethods(region).map((m) => {
          const r = getShippingRate(region, m);
          const isFree = freeShipping && m === "standard";
          return (
            <label
              key={m}
              className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer transition-colors ${
                method === m
                  ? "border-brand bg-brand/5 dark:border-slate-500 dark:bg-slate-700/20"
                  : "border-border hover:border-brand/30"
              }`}
            >
              <input
                type="radio"
                name="shipping"
                checked={method === m}
                onChange={() => onMethodChange(m)}
                className="accent-brand"
              />
              <div className="flex-1 flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-brand capitalize">{r.label}</span>
                  <p className="text-xs text-muted">{r.days}</p>
                </div>
                <span className="text-sm font-semibold text-brand">
                  {isFree ? "FREE" : `$${r.cost.toFixed(2)}`}
                </span>
              </div>
            </label>
          );
        })}
      </div>

      {freeShipping && (
        <p className="text-xs text-green-600 font-medium">
          Free Standard shipping on orders over $100!
        </p>
      )}
    </div>
  );
}
