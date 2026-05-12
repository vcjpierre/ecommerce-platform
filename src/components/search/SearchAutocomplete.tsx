import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import products from "../../data/products";

interface Props {
  onNavigate?: () => void;
}

export default function SearchAutocomplete({ onNavigate }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(-1);
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);

  const results = query.trim()
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  const close = () => { setOpen(false); setIdx(-1); };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const goSearch = () => {
    const q = query.trim();
    close();
    setQuery("");
    onNavigate?.();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const select = (id: number) => {
    close();
    setQuery("");
    onNavigate?.();
    navigate(`/products/${id}`);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (idx >= 0 && results[idx]) {
        select(results[idx].id);
      } else {
        goSearch();
      }
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
    if (e.key === "Escape") close();
  };

  return (
    <div ref={ref} className="relative w-full">
      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setIdx(-1); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKey}
        placeholder="Search products..."
        className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 bg-white dark:bg-slate-800 dark:border-slate-700"
      />
      {open && query.trim() && (
        <div className="absolute top-full mt-1 left-0 right-0 bg-white border border-border rounded-lg shadow-xl z-50 max-h-80 overflow-y-auto dark:bg-slate-800 dark:border-slate-700">
          {results.length > 0 ? (
            results.map((p, i) => (
              <button
                key={p.id}
                onClick={() => select(p.id)}
                onMouseEnter={() => setIdx(i)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors ${
                  i === idx ? "bg-surface" : ""
                }`}
              >
                <div className="w-8 h-10 rounded overflow-hidden bg-surface shrink-0">
                  <img src={p.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-brand truncate">{p.name}</p>
                  <p className="text-xs text-muted">${p.price.toFixed(2)}</p>
                </div>
              </button>
            ))
          ) : (
            <p className="px-4 py-3 text-sm text-muted">No products found.</p>
          )}
          <button
            onClick={goSearch}
            className="w-full px-4 py-2.5 text-left text-sm font-medium text-accent border-t border-border hover:bg-surface transition-colors"
          >
            View all results for &ldquo;{query}&rdquo;
          </button>
        </div>
      )}
    </div>
  );
}
