import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";

export default function Signup() {
  const { signup } = useAuth();
  const { notify } = useNotification();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email format";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "At least 6 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const result = signup(form.name, form.email, form.password);
    setSubmitting(false);
    if (result.success) {
      notify("Account created! You're now signed in.", "success");
      navigate("/");
    } else {
      notify(result.error!, "error");
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-brand text-center tracking-tight">Create Account</h1>
        <p className="text-sm text-muted text-center mt-2">Join Store for a better shopping experience.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
          {(["name", "email", "password", "confirm"] as const).map((field) => (
            <div key={field}>
              <label htmlFor={field} className="text-sm font-medium text-brand block mb-1.5 capitalize">
                {field === "confirm" ? "Confirm Password" : field}
              </label>
              <input
                id={field}
                type={field.includes("password") || field === "confirm" ? "password" : field === "email" ? "email" : "text"}
                value={form[field]}
                onChange={set(field)}
                className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 ${errors[field] ? "border-red-400" : "border-border"}`}
                placeholder={field === "confirm" ? "Re-enter password" : `Enter your ${field}`}
              />
              {errors[field] && <p className="text-xs text-red-500 mt-1">{errors[field]}</p>}
            </div>
          ))}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-brand hover:bg-brand-light disabled:bg-gray-300 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600 dark:disabled:bg-slate-600"
          >
            {submitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-sm text-muted text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-accent hover:underline font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
