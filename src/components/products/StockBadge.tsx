interface Props {
  stock?: number;
}

export default function StockBadge({ stock }: Props) {
  if (stock === undefined || stock === null) return null;

  if (stock === 0)
    return (
      <span className="inline-block bg-red-100 text-red-600 text-xs font-semibold px-2.5 py-1 rounded">
        Out of Stock
      </span>
    );

  if (stock <= 5)
    return (
      <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-2.5 py-1 rounded">
        Low Stock — Only {stock} left
      </span>
    );

  return (
    <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded">
      In Stock
    </span>
  );
}
