import { useParams, Link } from "react-router-dom";
import { getOrderById } from "../../data/orders";
import OrderTimeline from "../../components/products/OrderTimeline";
import InvoiceButton from "../../components/products/InvoiceButton";
import ReturnForm from "../../components/support/ReturnForm";

export default function OrderDetail() {
  const { id } = useParams();
  const order = id ? getOrderById(id) : undefined;

  if (!order) {
    return (
      <div className="text-center py-12">
        <p className="text-muted">Order not found.</p>
        <Link to="/dashboard/orders" className="text-accent hover:underline text-sm mt-2 inline-block">Back to Orders</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-2 text-sm text-muted mb-5">
        <div className="flex items-center gap-2">
          <Link to="/dashboard/orders" className="hover:text-brand">Orders</Link>
          <span>/</span>
          <span className="text-brand">{order.id}</span>
        </div>
        <InvoiceButton order={order} />
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-brand">{order.id}</h2>
        <span className={`text-sm font-semibold capitalize ${
          order.status === "delivered" ? "text-green-600" :
          order.status === "cancelled" ? "text-red-500" :
          order.status === "shipped" ? "text-blue-600" :
          "text-yellow-600"
        }`}>{order.status}</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <div className="bg-surface rounded-xl p-5 border border-border space-y-2">
          <h3 className="text-sm font-semibold text-brand">Shipping Address</h3>
          <p className="text-sm text-muted">
            {order.shipping.firstName} {order.shipping.lastName}<br />
            {order.shipping.address}<br />
            {order.shipping.city}, {order.shipping.state} {order.shipping.zip}
          </p>
        </div>

        <div className="bg-surface rounded-xl p-5 border border-border space-y-2">
          <h3 className="text-sm font-semibold text-brand">Payment</h3>
          <p className="text-sm text-muted capitalize">
            {order.payment === "card" ? "Credit / Debit Card" :
             order.payment === "wallet" ? "Digital Wallet" : "Cash on Delivery"}
          </p>
          <p className="text-sm text-muted">
            Placed on {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <OrderTimeline order={order} />
        <ReturnForm order={order} />
      </div>

      <div className="border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left">
            <tr>
              <th className="px-4 py-3 font-medium text-muted">Item</th>
              <th className="px-4 py-3 font-medium text-muted">Size</th>
              <th className="px-4 py-3 font-medium text-muted">Qty</th>
              <th className="px-4 py-3 font-medium text-muted text-right">Price</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, i) => (
              <tr key={i} className="border-t border-border">
                <td className="px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-12 rounded overflow-hidden bg-white border border-border shrink-0 dark:bg-slate-800 dark:border-slate-700">
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <span className="font-medium text-brand">{item.name}</span>
                </td>
                <td className="px-4 py-3 text-muted">{item.size}</td>
                <td className="px-4 py-3 text-muted">{item.quantity}</td>
                <td className="px-4 py-3 text-right font-semibold text-brand">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col items-end gap-1 text-sm">
        <div className="flex gap-8">
          <span className="text-muted">Subtotal</span>
          <span className="font-medium text-brand w-24 text-right">${order.subtotal.toFixed(2)}</span>
        </div>
        {order.discount > 0 && (
          <div className="flex gap-8">
            <span className="text-green-600">Discount</span>
            <span className="font-medium text-green-600 w-24 text-right">-${order.discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex gap-8">
          <span className="text-muted">Shipping</span>
          <span className="font-medium text-brand w-24 text-right">
            {order.shippingCost === 0 ? "FREE" : `$${order.shippingCost.toFixed(2)}`}
          </span>
        </div>
        <hr className="w-full border-border my-1" />
        <div className="flex gap-8 text-base">
          <span className="font-semibold text-brand">Total</span>
          <span className="font-bold text-brand w-24 text-right">${order.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
