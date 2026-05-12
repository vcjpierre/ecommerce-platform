import { useState } from "react";
import { Link } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";

export default function ForgotPassword() {
  const { notify } = useNotification();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      notify("Please enter a valid email address.", "error");
      return;
    }
    setSent(true);
    notify("Password reset link sent! (demo)", "success");
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-brand text-center tracking-tight">Reset Password</h1>
        <p className="text-sm text-muted text-center mt-2">
          {sent
            ? "Check your email for a reset link."
            : "Enter your email and we'll send you a reset link."}
        </p>

        {!sent ? (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-brand block mb-1.5">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
                placeholder="you@example.com"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brand hover:bg-brand-light text-white py-2.5 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600"
            >
              Send Reset Link
            </button>
          </form>
        ) : (
          <div className="mt-8 text-center">
            <Link
              to="/login"
              className="text-sm text-accent hover:underline font-medium"
            >
              Back to Sign In
            </Link>
          </div>
        )}

        <p className="text-sm text-muted text-center mt-6">
          <Link to="/login" className="text-accent hover:underline">Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
}
