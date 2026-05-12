import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand text-white mt-20 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="text-lg font-bold tracking-tight">STORE</Link>
            <p className="mt-3 text-sm text-white/60 leading-relaxed max-w-xs">
              Premium products curated for modern living. Fast shipping, easy returns.
            </p>
          </div>
          {[
            { title: "Shop", links: [
              { label: "All Products", to: "/products" },
              { label: "New Arrivals", to: "/new-arrivals" },
              { label: "Sale", to: "/sale" },
            ]},
            { title: "Support", links: [
              { label: "FAQs", to: "/faq" },
              { label: "Shipping Policy", to: "/shipping-policy" },
              { label: "Return Policy", to: "/return-policy" },
              { label: "Contact", to: "#" },
            ]},
            { title: "Company", links: [
              { label: "About", to: "#" },
              { label: "Terms of Service", to: "/terms" },
              { label: "Privacy", to: "#" },
            ]},
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-white/60 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 dark:border-white/5">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} Store. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["twitter", "instagram", "facebook", "youtube"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-white/40 hover:text-white transition-colors"
                aria-label={social}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
