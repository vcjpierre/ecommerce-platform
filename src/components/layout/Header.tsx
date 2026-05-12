import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import SearchAutocomplete from "../search/SearchAutocomplete";
import MegaMenu from "./MegaMenu";

export default function Header() {
  const { itemCount } = useCart();
  const { isLoggedIn, isAdmin, user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border dark:bg-slate-900/95 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
          <button
            className="lg:hidden p-2 -ml-2 shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <Link to="/" className="text-xl font-bold text-brand tracking-tight shrink-0">
            STORE
          </Link>

          <nav className="hidden lg:flex items-center gap-8 shrink-0">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="relative text-sm font-medium text-brand hover:text-accent transition-colors"
            >
              Shop
              <svg
                className={`w-3.5 h-3.5 inline ml-1 transition-transform ${menuOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <Link to="/new-arrivals" className="text-sm font-medium text-muted hover:text-brand transition-colors">
              New Arrivals
            </Link>
            <Link to="/sale" className="text-sm font-medium text-muted hover:text-brand transition-colors">
              Sale
            </Link>
          </nav>

          <div className="hidden lg:flex flex-1 max-w-md mx-auto">
            <SearchAutocomplete />
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {isLoggedIn && (
              <Link
                to="/dashboard"
                className="hidden sm:flex items-center gap-1.5 text-xs text-muted hover:text-brand transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {user?.name ?? "Account"}
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" className="text-xs text-muted hover:text-brand transition-colors">
                Admin
              </Link>
            )}
            {isLoggedIn ? (
              <button onClick={logout} className="text-xs text-muted hover:text-accent transition-colors shrink-0">
                Logout
              </button>
            ) : (
              <Link to="/login" className="text-xs text-muted hover:text-brand transition-colors shrink-0">
                Sign In
              </Link>
            )}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="lg:hidden flex items-center gap-2 border border-border rounded-full px-4 py-2 text-sm text-muted hover:text-brand hover:border-brand/30 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="hidden md:inline">Search</span>
            </button>
            <button
              onClick={toggle}
              className="p-2 text-muted hover:text-brand transition-colors"
              aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <Link to="/cart" className="relative p-2 text-brand" aria-label="Cart">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full min-w-[18px] min-h-[18px]">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className="pb-4 lg:hidden">
            <SearchAutocomplete onNavigate={() => setSearchOpen(false)} />
          </div>
        )}
      </div>

      <MegaMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-border bg-white dark:bg-slate-800 dark:border-slate-700">
          <div className="px-4 py-4 space-y-3">
            <Link to="/products" className="block text-sm font-medium text-brand" onClick={() => setMobileMenuOpen(false)}>Shop All</Link>
            <Link to="/new-arrivals" className="block text-sm text-muted" onClick={() => setMobileMenuOpen(false)}>New Arrivals</Link>
            <Link to="/sale" className="block text-sm text-muted" onClick={() => setMobileMenuOpen(false)}>Sale</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
