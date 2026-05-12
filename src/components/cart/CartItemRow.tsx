import type { CartItem } from "../../types";
import { useCart } from "../../context/CartContext";
import QuantitySelector from "../products/QuantitySelector";

interface Props {
  item: CartItem;
}

export default function CartItemRow({ item }: Props) {
  const { dispatch } = useCart();
  const hasDiscount = item.originalPrice && item.originalPrice > item.price;

  return (
    <div className="flex gap-4 py-5 border-b border-border last:border-0">
      <div className="w-20 h-24 shrink-0 rounded-lg overflow-hidden bg-surface">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-brand truncate">{item.name}</p>
            <p className="text-xs text-muted mt-0.5">Size: {item.size}</p>
          </div>
          <button
            onClick={() => dispatch({ type: "REMOVE_ITEM", payload: { productId: item.productId, size: item.size } })}
            className="text-muted hover:text-accent shrink-0"
            aria-label="Remove"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <QuantitySelector
            value={item.quantity}
            onChange={(q) =>
              dispatch({ type: "UPDATE_QTY", payload: { productId: item.productId, size: item.size, quantity: q } })
            }
          />
          <div className="text-right">
            {hasDiscount && (
              <span className="text-xs text-muted line-through block">
                ${((item.originalPrice ?? item.price) * item.quantity).toFixed(2)}
              </span>
            )}
            <span className={`text-sm font-semibold text-brand ${hasDiscount ? "text-accent" : ""}`}>
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
