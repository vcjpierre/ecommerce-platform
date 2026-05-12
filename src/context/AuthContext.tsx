import type { UserProfile } from "../types";
import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  isAdmin: boolean;
  user: UserProfile | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  signup: (name: string, email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  deleteAccount: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);
const STORAGE_KEY = "store_auth";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = (email: string, password: string) => {
    const stored = localStorage.getItem("store_users");
    const users: Record<string, { name: string; password: string; role?: string }> = stored
      ? JSON.parse(stored)
      : {};

    if (!users[email]) return { success: false, error: "No account found with this email." };
    if (users[email].password !== password) return { success: false, error: "Incorrect password." };

    const role = users[email].role === "admin" ? "admin" : "user";
    setUser({ email, name: users[email].name, role });
    return { success: true };
  };

  const signup = (name: string, email: string, password: string) => {
    const stored = localStorage.getItem("store_users");
    const users: Record<string, { name: string; password: string; role?: string }> = stored
      ? JSON.parse(stored)
      : {};

    if (users[email]) return { success: false, error: "An account with this email already exists." };

    const isAdmin = email === "admin@store.com";
    users[email] = { name, password, role: isAdmin ? "admin" : "user" };
    localStorage.setItem("store_users", JSON.stringify(users));
    setUser({ email, name, role: isAdmin ? "admin" : "user" });
    return { success: true };
  };

  const logout = () => setUser(null);

  const deleteAccount = () => {
    if (!user) return;
    const stored = localStorage.getItem("store_users");
    const users: Record<string, { name: string; password: string; role?: string }> = stored
      ? JSON.parse(stored)
      : {};
    delete users[user.email];
    localStorage.setItem("store_users", JSON.stringify(users));
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!user,
        isAdmin: user?.role === "admin",
        user,
        login,
        signup,
        logout,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
