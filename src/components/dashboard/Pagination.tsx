interface Props {
  current: number;
  total: number;
  onPage: (p: number) => void;
}

export default function Pagination({ current, total, onPage }: Props) {
  if (total <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        disabled={current <= 1}
        onClick={() => onPage(current - 1)}
        className="w-8 h-8 flex items-center justify-center rounded border border-border text-sm text-muted hover:text-brand disabled:opacity-30 transition-colors"
      >
        &lsaquo;
      </button>
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          onClick={() => onPage(i + 1)}
          className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-colors ${
            current === i + 1
              ? "bg-brand text-white dark:bg-slate-700"
              : "border border-border text-muted hover:text-brand"
          }`}
        >
          {i + 1}
        </button>
      ))}
      <button
        disabled={current >= total}
        onClick={() => onPage(current + 1)}
        className="w-8 h-8 flex items-center justify-center rounded border border-border text-sm text-muted hover:text-brand disabled:opacity-30 transition-colors"
      >
        &rsaquo;
      </button>
    </div>
  );
}
