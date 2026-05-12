import type { Order } from "../types";
import type { CartItem } from "../types";

const statuses: Order["status"][] = ["pending", "processing", "shipped", "delivered", "cancelled"];
const firstNames = ["Alice", "Bob", "Carol", "Dave", "Eve", "Frank"];
const lastNames = ["Smith", "Jones", "Lee", "Brown", "Wilson", "Taylor"];

function randomItems(): CartItem[] {
  const n = 1 + Math.floor(Math.random() * 4);
  return Array.from({ length: n }, (_, i) => ({
    productId: 100 + i,
    name: `Sample Product ${i + 1}`,
    price: 19.99 + i * 15,
    originalPrice: Math.random() > 0.5 ? 29.99 + i * 18 : undefined,
    image: `https://picsum.photos/seed/order${i}/400/500`,
    size: ["S", "M", "L"][i % 3],
    quantity: 1 + Math.floor(Math.random() * 3),
  }));
}

const orders: Order[] = Array.from({ length: 24 }, (_, i) => {
  const items = randomItems();
  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const discount = i % 4 === 0 ? subtotal * 0.1 : 0;
  const shippingCost = i % 3 === 0 ? 5.99 : i % 3 === 1 ? 14.99 : 0;
  const status = statuses[i % statuses.length];
  const createdAt = new Date(Date.now() - i * 3 * 86400000).toISOString();
  return {
    id: `ORD-${String(1000 + i).padStart(4, "0")}`,
    userId: `user_${(i % 3) + 1}`,
    items,
    shipping: {
      firstName: firstNames[i % firstNames.length],
      lastName: lastNames[i % lastNames.length],
      address: `${100 + i} Main St`,
      city: "Portland",
      state: "OR",
      zip: "97201",
      country: "US",
    },
    payment: ["card", "wallet", "cod"][i % 3],
    status,
    subtotal,
    discount,
    shippingCost,
    total: subtotal - discount + shippingCost,
    createdAt,
    tracking: status === "shipped" || status === "delivered"
      ? [{ location: "Portland, OR", date: createdAt, description: "Package shipped" }]
      : undefined,
    returnRequest: undefined,
  };
});

export default orders;

export function getOrdersByUser(userId: string): Order[] {
  return orders.filter((o) => o.userId === userId);
}

export function getOrderById(id: string): Order | undefined {
  return orders.find((o) => o.id === id);
}

export function updateOrderStatus(id: string, status: Order["status"]) {
  const o = orders.find((o) => o.id === id);
  if (o) o.status = status;
}
