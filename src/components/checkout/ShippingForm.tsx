import { useEffect } from "react";

interface Props {
  value: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  onChange: (v: Props["value"]) => void;
  errors: Record<string, string>;
}

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY",
];

export default function ShippingForm({ value, onChange, errors }: Props) {
  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    onChange({ ...value, [field]: e.target.value });

  useEffect(() => {
    if (value.country === "US" && !value.state) {
      onChange({ ...value, country: "US" });
    }
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-brand">Shipping Address</h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-brand block mb-1.5">First Name</label>
          <input
            value={value.firstName}
            onChange={set("firstName")}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors.firstName ? "border-red-400" : "border-border"}`}
          />
          {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-brand block mb-1.5">Last Name</label>
          <input
            value={value.lastName}
            onChange={set("lastName")}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors.lastName ? "border-red-400" : "border-border"}`}
          />
          {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-brand block mb-1.5">Address</label>
        <input
          value={value.address}
          onChange={set("address")}
          className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors.address ? "border-red-400" : "border-border"}`}
          placeholder="Street address"
        />
        {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-medium text-brand block mb-1.5">City</label>
          <input
            value={value.city}
            onChange={set("city")}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors.city ? "border-red-400" : "border-border"}`}
          />
          {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-brand block mb-1.5">State</label>
          <select
            value={value.state}
            onChange={set("state")}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 bg-white dark:bg-slate-800 dark:border-slate-700 ${errors.state ? "border-red-400" : "border-border"}`}
          >
            <option value="">Select</option>
            {US_STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-brand block mb-1.5">ZIP Code</label>
          <input
            value={value.zip}
            onChange={set("zip")}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors.zip ? "border-red-400" : "border-border"}`}
          />
          {errors.zip && <p className="text-xs text-red-500 mt-1">{errors.zip}</p>}
        </div>
      </div>
    </div>
  );
}
