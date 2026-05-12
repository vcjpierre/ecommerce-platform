import { Helmet } from "react-helmet-async";

export default function ReturnPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Helmet>
        <title>Return Policy — Store</title>
        <meta name="description" content="Our 30-day return policy. Learn how to return or exchange items purchased on Store." />
      </Helmet>
      <h1 className="text-3xl font-bold text-brand tracking-tight mb-6">Return Policy</h1>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">30-Day Satisfaction Guarantee</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        We want you to love your purchase. If you are not completely satisfied, you may return unworn, unwashed items within 30 days of delivery for a full refund.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">Conditions</h2>
      <ul className="text-sm text-muted leading-relaxed mb-4 list-disc pl-5 space-y-1">
        <li>Items must be unworn, unwashed, and in original condition with tags attached.</li>
        <li>Footwear must be returned in the original box.</li>
        <li>Sale items marked "Final Sale" are non-returnable.</li>
      </ul>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">How to Initiate a Return</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Visit your Order Details page in your Dashboard and click "Request a Return." Submit your reason and we will review your request within 2–3 business days.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">Refunds</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Refunds are processed to the original payment method within 5–7 business days of receiving the returned item. Shipping costs are non-refundable unless the return is due to our error.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">Exchanges</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        We do not offer direct exchanges. Please return your item for a refund and place a new order.
      </p>
    </div>
  );
}
