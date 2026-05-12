import { useState } from "react";

interface Props {
  sizes: string[];
  selected: string;
  onChange: (size: string) => void;
}

export default function SizeSelector({ sizes, selected, onChange }: Props) {
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-brand">Size</span>
        <button
          onClick={() => setGuideOpen(true)}
          className="text-xs text-accent hover:underline"
        >
          Size Guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => (
          <button
            key={s}
            onClick={() => onChange(s)}
            className={`min-w-[48px] h-10 rounded-lg border text-sm font-medium transition-colors ${
              selected === s
                ? "border-brand bg-brand text-white dark:border-slate-500 dark:bg-slate-700"
                : "border-border text-muted hover:border-brand hover:text-brand"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {guideOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-4"
          onClick={() => setGuideOpen(false)}
        >
          <div
            className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl dark:bg-slate-800 dark:border dark:border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-brand">Size Guide</h3>
              <button onClick={() => setGuideOpen(false)} className="text-muted hover:text-brand">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-2 text-left font-medium text-brand">Size</th>
                  <th className="py-2 text-left font-medium text-brand">Chest (in)</th>
                  <th className="py-2 text-left font-medium text-brand">Waist (in)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { size: "XS", chest: "31-33", waist: "26-28" },
                  { size: "S", chest: "34-36", waist: "29-31" },
                  { size: "M", chest: "37-39", waist: "32-34" },
                  { size: "L", chest: "40-42", waist: "35-37" },
                  { size: "XL", chest: "43-45", waist: "38-40" },
                  { size: "XXL", chest: "46-48", waist: "41-43" },
                ].map((r) => (
                  <tr key={r.size} className="border-b border-border last:border-0">
                    <td className="py-2 text-muted">{r.size}</td>
                    <td className="py-2 text-muted">{r.chest}</td>
                    <td className="py-2 text-muted">{r.waist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
