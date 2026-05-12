interface Props {
  quantity: number;
  unitPrice: number;
}

export default function BundleDiscount({ quantity, unitPrice }: Props) {
  const qualifies = quantity >= 3;
  const discountedPrice = qualifies ? unitPrice * 0.9 : unitPrice;
  const savings = qualifies ? (unitPrice - discountedPrice) * quantity : 0;

  if (!qualifies) {
    return (
      <div className="bg-surface rounded-lg p-4 border border-border">
        <p className="text-sm text-muted">
          Buy 3 or more to save <span className="font-semibold text-accent">10%</span> on each item
        </p>
      </div>
    );
  }

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <p className="text-sm font-semibold text-green-700">
        Bundle Discount Applied!
      </p>
      <p className="text-sm text-green-600 mt-1">
        You save ${savings.toFixed(2)} with our 3+ bundle deal
      </p>
    </div>
  );
}
