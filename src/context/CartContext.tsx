import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from "react";
import type { CartItem } from "../types";
import products from "../data/products";

interface CartState {
  items: CartItem[];
  coupon: string | null;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { productId: number; size: string } }
  | { type: "UPDATE_QTY"; payload: { productId: number; size: string; quantity: number } }
  | { type: "APPLY_COUPON"; payload: string }
  | { type: "CLEAR_COUPON" }
  | { type: "LOAD"; payload: CartState };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const product = products.find((p) => p.id === action.payload.productId);
      const existIdx = state.items.findIndex(
        (i) => i.productId === action.payload.productId && i.size === action.payload.size
      );
      if (existIdx >= 0) {
        const newQty = state.items[existIdx].quantity + action.payload.quantity;
        if (product && product.stock !== undefined && newQty > product.stock) return state;
        const next = [...state.items];
        next[existIdx] = { ...next[existIdx], quantity: newQty };
        return { ...state, items: next };
      }
      if (product && product.stock !== undefined && action.payload.quantity > product.stock) return state;
      return { ...state, items: [...state.items, action.payload] };
    }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.productId === action.payload.productId && i.size === action.payload.size)
        ),
      };
    case "UPDATE_QTY":
      return {
        ...state,
        items: state.items.map((i) =>
          i.productId === action.payload.productId && i.size === action.payload.size
            ? { ...i, quantity: Math.max(1, action.payload.quantity) }
            : i
        ),
      };
    case "APPLY_COUPON":
      return { ...state, coupon: action.payload };
    case "CLEAR_COUPON":
      return { ...state, coupon: null };
    case "LOAD":
      return action.payload;
    default:
      return state;
  }
}

const STORAGE_KEY = "store_cart";

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  itemCount: number;
  subtotal: number;
  discount: number;
  total: number;
} | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], coupon: null });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) dispatch({ type: "LOAD", payload: JSON.parse(saved) });
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const itemCount = state.items.reduce((s, i) => s + i.quantity, 0);

  const rawSubtotal = state.items.reduce(
    (s, i) => s + (i.originalPrice ?? i.price) * i.quantity,
    0
  );
  const actualSubtotal = state.items.reduce(
    (s, i) => s + i.price * i.quantity,
    0
  );
  const savingsFromSale = rawSubtotal - actualSubtotal;

  const couponDiscount = state.coupon === "SAVE10" ? actualSubtotal * 0.1 : 0;
  const subtotal = actualSubtotal;
  const discount = savingsFromSale + couponDiscount;
  const total = Math.max(0, subtotal - discount);

  return (
    <CartContext.Provider
      value={{ state, dispatch, itemCount, subtotal, discount, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
