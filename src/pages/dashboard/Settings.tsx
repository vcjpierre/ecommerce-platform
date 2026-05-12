import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useNotification } from "../../context/NotificationContext";

export default function Settings() {
  const { user, deleteAccount } = useAuth();
  const { notify } = useNotification();
  const navigate = useNavigate();

  const [pass, setPass] = useState({ current: "", new: "", confirm: "" });
  const [address, setAddress] = useState({ line1: "", line2: "", city: "", state: "", zip: "" });
  const [deleteConfirm, setDeleteConfirm] = useState("");

  const handlePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass.new.length < 6) { notify("Password must be at least 6 characters.", "error"); return; }
    if (pass.new !== pass.confirm) { notify("Passwords do not match.", "error"); return; }
    notify("Password updated successfully!", "success");
    setPass({ current: "", new: "", confirm: "" });
  };

  const handleAddress = (e: React.FormEvent) => {
    e.preventDefault();
    notify("Shipping address updated.", "success");
  };

  const handleDelete = () => {
    if (deleteConfirm !== "DELETE") { notify('Type "DELETE" to confirm.', "error"); return; }
    deleteAccount();
    notify("Account deleted.", "success");
    navigate("/");
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-brand mb-5">Settings</h2>
        <p className="text-sm text-muted mb-1">Email</p>
        <p className="text-sm font-medium text-brand">{user?.email}</p>
      </div>

      <form onSubmit={handlePassword} className="space-y-4 max-w-sm">
        <h3 className="text-sm font-semibold text-brand">Change Password</h3>
        <input
          type="password" placeholder="Current password" value={pass.current}
          onChange={(e) => setPass((p) => ({ ...p, current: e.target.value }))}
          required
          className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <input
          type="password" placeholder="New password" value={pass.new}
          onChange={(e) => setPass((p) => ({ ...p, new: e.target.value }))}
          required
          className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <input
          type="password" placeholder="Confirm new password" value={pass.confirm}
          onChange={(e) => setPass((p) => ({ ...p, confirm: e.target.value }))}
          required
          className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <button type="submit" className="bg-brand hover:bg-brand-light text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600">
          Update Password
        </button>
      </form>

      <form onSubmit={handleAddress} className="space-y-4 max-w-sm">
        <h3 className="text-sm font-semibold text-brand">Shipping Address</h3>
        <input type="text" placeholder="Address line 1" value={address.line1}
          onChange={(e) => setAddress((a) => ({ ...a, line1: e.target.value }))}
          className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <input type="text" placeholder="Address line 2" value={address.line2}
          onChange={(e) => setAddress((a) => ({ ...a, line2: e.target.value }))}
          className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <div className="grid grid-cols-3 gap-3">
          <input type="text" placeholder="City" value={address.city}
            onChange={(e) => setAddress((a) => ({ ...a, city: e.target.value }))}
            className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <input type="text" placeholder="State" value={address.state}
            onChange={(e) => setAddress((a) => ({ ...a, state: e.target.value }))}
            className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <input type="text" placeholder="ZIP" value={address.zip}
            onChange={(e) => setAddress((a) => ({ ...a, zip: e.target.value }))}
            className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>
        <button type="submit" className="bg-brand hover:bg-brand-light text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600">
          Save Address
        </button>
      </form>

      <div className="max-w-sm">
        <h3 className="text-sm font-semibold text-red-500 mb-3">Danger Zone</h3>
        <p className="text-xs text-muted mb-3">
          This action is permanent. Type <strong>DELETE</strong> to confirm.
        </p>
        <input
          type="text" placeholder='Type "DELETE"'
          value={deleteConfirm}
          onChange={(e) => setDeleteConfirm(e.target.value)}
          className="w-full border border-red-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 mb-3"
        />
        <button
          onClick={handleDelete}
          disabled={deleteConfirm !== "DELETE"}
          className="bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}
