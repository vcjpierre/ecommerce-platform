import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface RecentlyViewedContextType {
  items: number[];
  add: (productId: number) => void;
}

const KEY = "store_recently_viewed";
const MAX = 8;

const RecentlyViewedContext = createContext<RecentlyViewedContextType | null>(null);

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<number[]>(() => {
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

  const add = (productId: number) => {
    setItems((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, MAX);
    });
  };

  return (
    <RecentlyViewedContext.Provider value={{ items, add }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const ctx = useContext(RecentlyViewedContext);
  if (!ctx) throw new Error("useRecentlyViewed must be used within RecentlyViewedProvider");
  return ctx;
}
