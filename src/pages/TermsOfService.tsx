import { Helmet } from "react-helmet-async";

export default function TermsOfService() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Helmet>
        <title>Terms of Service — Store</title>
        <meta name="description" content="Terms and conditions for using Store's e-commerce platform." />
      </Helmet>
      <h1 className="text-3xl font-bold text-brand tracking-tight mb-6">Terms of Service</h1>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">1. Acceptance of Terms</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        By accessing or using Store, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">2. Account Registration</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">3. Orders and Payments</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        All orders are subject to availability and confirmation. We reserve the right to cancel any order due to pricing errors or stock unavailability. Payment is due at the time of purchase.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">4. Shipping and Delivery</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Delivery times are estimates and not guaranteed. We are not responsible for delays caused by carriers or customs.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">5. Returns and Refunds</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Returns are accepted within 30 days of delivery as outlined in our Return Policy. Refunds are processed to the original payment method.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">6. Limitation of Liability</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Store shall not be liable for any indirect, incidental, or consequential damages arising from your use of our services.
      </p>

      <h2 className="text-lg font-semibold text-brand mt-8 mb-3">7. Changes to Terms</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        We reserve the right to update these terms at any time. Continued use of the service constitutes acceptance of the updated terms.
      </p>

      <p className="text-sm text-muted mt-12">
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
  );
}
