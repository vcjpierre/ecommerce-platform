import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { WishlistItem } from "../types";

interface WishlistContextType {
  items: WishlistItem[];
  has: (productId: number) => boolean;
  toggle: (productId: number) => void;
  remove: (productId: number) => void;
}

const WishlistContext = createContext<WishlistContextType | null>(null);
const KEY = "store_wishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>(() => {
    try {
      const d = localStorage.getItem(KEY);
      return d ? JSON.parse(d) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const has = (productId: number) => items.some((i) => i.productId === productId);
  const toggle = (productId: number) => {
    setItems((prev) =>
      prev.some((i) => i.productId === productId)
        ? prev.filter((i) => i.productId !== productId)
        : [...prev, { productId, addedAt: new Date().toISOString() }]
    );
  };
  const remove = (productId: number) =>
    setItems((prev) => prev.filter((i) => i.productId !== productId));

  return (
    <WishlistContext.Provider value={{ items, has, toggle, remove }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
