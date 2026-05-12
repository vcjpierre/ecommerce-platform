export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  images: string[];
  sizes: string[];
  rating: number;
  description: string;
  createdAt: string;
  stock?: number;
}

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  size: string;
  quantity: number;
}

export interface Review {
  id: number;
  productId: number;
  author: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
}

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface TrackingEvent {
  location: string;
  date: string;
  description: string;
}

export interface ReturnRequest {
  reason: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  shipping: ShippingInfo;
  payment: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  createdAt: string;
  tracking?: TrackingEvent[];
  returnRequest?: ReturnRequest;
}

export interface WishlistItem {
  productId: number;
  addedAt: string;
}

export interface UserProfile {
  email: string;
  name: string;
  role: "user" | "admin";
}

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
}

export type SortOption = "newest" | "price-asc" | "price-desc" | "name";
