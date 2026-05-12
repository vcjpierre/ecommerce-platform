import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import CartItemRow from "../components/cart/CartItemRow";
import CouponInput from "../components/cart/CouponInput";

export default function Cart() {
  const { state, itemCount, subtotal, discount, total } = useCart();
  const { isLoggedIn } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link to="/" className="hover:text-brand transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand">Cart</span>
      </nav>

      <h1 className="text-2xl font-bold text-brand tracking-tight mb-8">
        Shopping Cart ({itemCount})
      </h1>

      {state.items.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <p className="text-muted mb-4">Your cart is empty.</p>
          <Link
            to="/products"
            className="inline-block bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="border-t border-border">
              {state.items.map((item) => (
                <CartItemRow key={`${item.productId}-${item.size}`} item={item} />
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-24 self-start">
            <div className="bg-surface rounded-xl p-6 border border-border space-y-4">
              <h2 className="text-lg font-semibold text-brand">Order Summary</h2>

              <CouponInput />

              {state.coupon && (
                <p className="text-xs text-green-600 font-medium">
                  Coupon "SAVE10" applied — 10% off
                </p>
              )}

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-muted">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between text-base font-semibold text-brand">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Link
                to={isLoggedIn ? "/checkout" : "/login"}
                className="block w-full text-center bg-accent hover:bg-accent-hover text-white py-3 rounded-lg text-sm font-semibold transition-colors"
              >
                {isLoggedIn ? "Checkout" : "Sign In to Checkout"}
              </Link>

              <Link
                to="/products"
                className="block text-center text-sm text-muted hover:text-brand transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
