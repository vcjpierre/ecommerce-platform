import { useNotification } from "../../context/NotificationContext";

export default function ToastContainer() {
  const { toasts } = useNotification();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-3 rounded-lg shadow-lg text-sm font-medium text-white transition-all animate-slide-up ${
            t.type === "success"
              ? "bg-green-600"
              : t.type === "error"
              ? "bg-red-500"
              : "bg-brand"
          }`}
        >
          {t.message}
        </div>
      ))}
      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up { animation: slide-up 0.25s ease-out; }
      `}</style>
    </div>
  );
}
