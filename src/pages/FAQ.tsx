import { Helmet } from "react-helmet-async";

const faqs = [
  { q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, American Express, Discover, Apple Pay, Google Pay, and Cash on Delivery (select regions)." },
  { q: "How long does shipping take?", a: "Standard shipping takes 5–8 business days (domestic) and 10–20 business days (international). Express shipping is available at checkout for faster delivery." },
  { q: "What is your return policy?", a: "You may return unworn, unwashed items within 30 days of delivery for a full refund. See our Return Policy page for details." },
  { q: "Can I change or cancel my order?", a: "Orders can be modified or cancelled within 1 hour of placement. Contact support as soon as possible." },
  { q: "Do you ship internationally?", a: "Yes, we ship to most countries worldwide. International shipping rates and times vary by destination." },
  { q: "How do I track my order?", a: "Once your order ships, you'll receive a confirmation email with tracking information. You can also view order status in your Dashboard." },
  { q: "Is my payment information secure?", a: "Yes. We use industry-standard SSL encryption and never store full payment details on our servers." },
  { q: "How do I contact customer support?", a: "Email us at support@store.example.com or use the contact form on our website. We typically respond within 24 hours." },
];

export default function FAQ() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Helmet>
        <title>FAQ — Store</title>
        <meta name="description" content="Frequently asked questions about shipping, returns, payments, and more." />
      </Helmet>
      <h1 className="text-3xl font-bold text-brand tracking-tight mb-8">Frequently Asked Questions</h1>
      <div className="space-y-6">
        {faqs.map((f, i) => (
          <details key={i} className="group border border-border rounded-xl overflow-hidden">
            <summary className="flex items-center justify-between px-5 py-4 text-sm font-medium text-brand cursor-pointer hover:bg-surface transition-colors list-none">
              {f.q}
              <svg className="w-4 h-4 text-muted group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-5 pb-4 text-sm text-muted leading-relaxed">{f.a}</div>
          </details>
        ))}
      </div>
    </div>
  );
}
