import { useState } from "react";
import type { Review as ReviewType } from "../../types";
import { useAuth } from "../../context/AuthContext";

interface Props {
  reviews: ReviewType[];
}

export default function Reviews({ reviews }: Props) {
  const { isLoggedIn } = useAuth();
  const [formOpen, setFormOpen] = useState(false);

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-brand">
          Customer Reviews ({reviews.length})
        </h2>
      </div>

      <div className="space-y-6 mb-8">
        {reviews.map((r) => (
          <div key={r.id} className="border-b border-border pb-6">
            <div className="flex items-center gap-2 mb-2">
              {Array.from({ length: 5 }, (_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < r.rating ? "text-yellow-400" : "text-gray-300"}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-sm font-medium text-brand ml-1">{r.author}</span>
            </div>
            <p className="text-sm font-medium text-brand">{r.title}</p>
            <p className="text-sm text-muted mt-1">{r.body}</p>
            <p className="text-xs text-muted mt-2">
              {new Date(r.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      {isLoggedIn ? (
        <>
          {formOpen ? (
            <ReviewForm onClose={() => setFormOpen(false)} />
          ) : (
            <button
              onClick={() => setFormOpen(true)}
              className="bg-brand hover:bg-brand-light text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600"
            >
              Write a Review
            </button>
          )}
        </>
      ) : (
        <div className="bg-surface rounded-lg p-5 text-center border border-border">
          <p className="text-sm text-muted mb-3">
            Log in to share your experience with this product.
          </p>
          <a
            href="/login"
            className="inline-block bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            Login to Write a Review
          </a>
        </div>
      )}
    </section>
  );
}

function ReviewForm({ onClose }: { onClose: () => void }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="bg-surface rounded-lg p-6 border border-border space-y-4"
    >
      <h3 className="text-sm font-semibold text-brand">Write Your Review</h3>

      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setRating(i + 1)}
            onMouseEnter={() => setHover(i + 1)}
            onMouseLeave={() => setHover(0)}
          >
            <svg
              className={`w-5 h-5 transition-colors ${
                i < (hover || rating) ? "text-yellow-400" : "text-gray-300"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </button>
        ))}
      </div>
      <input
        type="text"
        placeholder="Review title"
        required
        className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
      <textarea
        placeholder="Write your review..."
        required
        rows={4}
        className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 resize-none"
      />
      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-brand hover:bg-brand-light text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={onClose}
          className="border border-border text-muted hover:text-brand px-6 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
