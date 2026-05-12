import { Helmet } from "react-helmet-async";

export default function ShippingPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 prose prose-sm max-w-none">
      <Helmet>
        <title>Shipping Policy — Store</title>
        <meta name="description" content="Learn about our shipping rates, delivery times, and international shipping options." />
      </Helmet>
      <h1 className="text-3xl font-bold text-brand tracking-tight mb-6">Shipping Policy</h1>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">Domestic Shipping (United States)</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Standard shipping (5–8 business days) — $5.99. Free Standard shipping on orders over $100.<br />
        Express shipping (2–3 business days) — $14.99.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">Canada</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Standard shipping (7–12 business days) — $12.99.<br />
        Express shipping (3–5 business days) — $29.99.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">International</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Standard shipping (10–20 business days) — $24.99.<br />
        Express shipping (5–8 business days) — $49.99.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        International orders may be subject to customs duties and taxes, which are the responsibility of the customer.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">Order Processing</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Orders are processed within 1–2 business days. You will receive a confirmation email once your order ships.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">Tracking</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Tracking information is provided via email and is available in your account dashboard.
      </p>
    </div>
  );
}
