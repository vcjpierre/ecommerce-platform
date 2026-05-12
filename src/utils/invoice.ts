import type { Order } from "../types";

export function generateInvoiceHTML(order: Order): string {
  const itemsRows = order.items
    .map(
      (item) => `
    <tr>
      <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:14px">${item.name}</td>
      <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:14px;text-align:center">${item.size}</td>
      <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:14px;text-align:center">${item.quantity}</td>
      <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:14px;text-align:right">$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>`
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Invoice ${order.id}</title></head>
<body style="font-family:'Inter',system-ui,sans-serif;max-width:640px;margin:40px auto;padding:0 20px;color:#1a1a2e">
  <div style="border-bottom:2px solid #1a1a2e;padding-bottom:16px;margin-bottom:24px">
    <h1 style="font-size:24px;margin:0">STORE</h1>
    <p style="margin:4px 0 0;color:#64748b;font-size:14px">Invoice &bull; ${order.id}</p>
  </div>
  <p style="font-size:14px;color:#64748b">Date: ${new Date(order.createdAt).toLocaleDateString()}</p>
  <div style="margin:24px 0">
    <h3 style="font-size:14px;font-weight:600">Ship To</h3>
    <p style="font-size:14px;color:#64748b;margin:4px 0">
      ${order.shipping.firstName} ${order.shipping.lastName}<br>
      ${order.shipping.address}<br>
      ${order.shipping.city}, ${order.shipping.state} ${order.shipping.zip}
    </p>
  </div>
  <table style="width:100%;border-collapse:collapse;margin:24px 0">
    <thead><tr style="background:#f8f9fa">
      <th style="padding:8px;text-align:left;font-size:12px;color:#64748b">Item</th>
      <th style="padding:8px;text-align:center;font-size:12px;color:#64748b">Size</th>
      <th style="padding:8px;text-align:center;font-size:12px;color:#64748b">Qty</th>
      <th style="padding:8px;text-align:right;font-size:12px;color:#64748b">Price</th>
    </tr></thead>
    <tbody>${itemsRows}</tbody>
  </table>
  <div style="border-top:2px solid #1a1a2e;padding-top:12px;text-align:right;font-size:14px">
    ${order.discount > 0 ? `<p>Discount: -$${order.discount.toFixed(2)}</p>` : ""}
    <p>Shipping: ${order.shippingCost === 0 ? "FREE" : "$" + order.shippingCost.toFixed(2)}</p>
    <p style="font-size:18px;font-weight:700">Total: $${order.total.toFixed(2)}</p>
  </div>
  <p style="margin-top:32px;font-size:12px;color:#94a3b8;text-align:center">Thank you for your order!</p>
</body>
</html>`;
}

export function downloadInvoice(order: Order) {
  const html = generateInvoiceHTML(order);
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${order.id}-invoice.html`;
  a.click();
  URL.revokeObjectURL(url);
}
