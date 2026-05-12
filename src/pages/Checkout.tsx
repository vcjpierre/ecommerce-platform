import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useNotification } from "../context/NotificationContext";
import ShippingForm from "../components/checkout/ShippingForm";
import ShippingCalculator from "../components/checkout/ShippingCalculator";
import PaymentSelector from "../components/checkout/PaymentSelector";
import { getShippingRate, isFreeShippingEligible } from "../components/checkout/shippingRates";
import type { Region, Method } from "../components/checkout/shippingRates";
import type { PaymentMethod } from "../components/checkout/PaymentSelector";

export default function Checkout() {
  const { isLoggedIn } = useAuth();
  const { state, discount, total: cartTotal, dispatch } = useCart();
  const { notify } = useNotification();

  const [region, setRegion] = useState<Region>("domestic");
  const [method, setMethod] = useState<Method>("standard");
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const [shipping, setShipping] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const rate = getShippingRate(region, method);
  const freeShipping = isFreeShippingEligible(region, cartTotal);
  const shippingCost = freeShipping ? 0 : rate.cost;
  const finalTotal = cartTotal + shippingCost;

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: "/checkout" }} replace />;
  }

  if (state.items.length === 0 && !placed) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-muted mb-4">Your cart is empty.</p>
        <Link to="/products" className="text-accent hover:underline text-sm">Continue Shopping</Link>
      </div>
    );
  }

  const validate = () => {
    const e: Record<string, string> = {};
    if (!shipping.firstName.trim()) e.firstName = "Required";
    if (!shipping.lastName.trim()) e.lastName = "Required";
    if (!shipping.address.trim()) e.address = "Required";
    if (!shipping.city.trim()) e.city = "Required";
    if (!shipping.state) e.state = "Required";
    if (!shipping.zip.trim()) e.zip = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validate()) return;
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setPlaced(true);
      dispatch({ type: "CLEAR_COUPON" });
      state.items.forEach((item) => {
        dispatch({ type: "REMOVE_ITEM", payload: { productId: item.productId, size: item.size } });
      });
      notify("Order placed successfully! 🎉", "success");
    }, 1200);
  };

  if (placed) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-brand tracking-tight">Order Confirmed!</h1>
        <p className="text-muted mt-2">Thank you for your purchase.</p>
        <Link to="/products" className="inline-block mt-6 bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link to="/cart" className="hover:text-brand transition-colors">Cart</Link>
        <span>/</span>
        <span className="text-brand">Checkout</span>
      </nav>

      <h1 className="text-2xl font-bold text-brand tracking-tight mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-3 space-y-8">
          <ShippingForm value={shipping} onChange={setShipping} errors={errors} />

          <ShippingCalculator
            region={region}
            method={method}
            subtotal={cartTotal}
            onRegionChange={setRegion}
            onMethodChange={setMethod}
          />

          <PaymentSelector value={payment} onChange={setPayment} />

          <button
            onClick={handlePlaceOrder}
            disabled={placing}
            className="w-full bg-accent hover:bg-accent-hover disabled:bg-gray-300 text-white py-3.5 rounded-lg text-sm font-semibold transition-colors"
          >
            {placing ? "Placing Order..." : `Place Order — $${finalTotal.toFixed(2)}`}
          </button>
        </div>

        <div className="lg:col-span-2 lg:sticky lg:top-24 self-start">
          <div className="bg-surface rounded-xl p-6 border border-border space-y-4">
            <h2 className="text-lg font-semibold text-brand">Order Summary</h2>

            <div className="space-y-3 max-h-64 overflow-y-auto">
              {state.items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex gap-3">
                  <div className="w-14 h-16 shrink-0 rounded-md overflow-hidden bg-white border border-border dark:bg-slate-800 dark:border-slate-700">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-brand truncate">{item.name}</p>
                    <p className="text-xs text-muted">Size: {item.size} × {item.quantity}</p>
                    <p className="text-sm font-semibold text-brand mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <hr className="border-border" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <span>Shipping</span>
                <span>{freeShipping ? <span className="text-green-600 font-medium">FREE</span> : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              {freeShipping && (
                <p className="text-xs text-green-600">Free Standard shipping applied</p>
              )}
              <hr className="border-border" />
              <div className="flex justify-between text-base font-semibold text-brand">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
