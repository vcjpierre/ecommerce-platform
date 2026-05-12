import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function CouponInput() {
  const { state, dispatch } = useCart();
  const [code, setCode] = useState("");

  const apply = () => {
    if (code.trim().toUpperCase() === "SAVE10") {
      dispatch({ type: "APPLY_COUPON", payload: "SAVE10" });
    }
    setCode("");
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder={state.coupon ? "Coupon applied" : "Enter coupon code"}
        readOnly={!!state.coupon}
        className="flex-1 border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 read-only:bg-surface read-only:text-muted"
      />
      {state.coupon ? (
        <button
          onClick={() => dispatch({ type: "CLEAR_COUPON" })}
          className="border border-border text-muted hover:text-accent px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          Remove
        </button>
      ) : (
        <button
          onClick={apply}
          className="bg-brand hover:bg-brand-light text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600"
        >
          Apply
        </button>
      )}
    </div>
  );
}
