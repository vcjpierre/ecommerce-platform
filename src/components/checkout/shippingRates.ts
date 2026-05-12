export interface ShippingRate {
  label: string;
  cost: number;
  days: string;
}

const rates: Record<string, Record<string, ShippingRate>> = {
  domestic: {
    standard: { label: "Standard", cost: 5.99, days: "5–8 business days" },
    express: { label: "Express", cost: 14.99, days: "2–3 business days" },
  },
  canada: {
    standard: { label: "Standard", cost: 12.99, days: "7–12 business days" },
    express: { label: "Express", cost: 29.99, days: "3–5 business days" },
  },
  international: {
    standard: { label: "Standard", cost: 24.99, days: "10–20 business days" },
    express: { label: "Express", cost: 49.99, days: "5–8 business days" },
  },
};

export type Region = keyof typeof rates;
export type Method = "standard" | "express";

export function getShippingRate(region: Region, method: Method): ShippingRate {
  return rates[region]?.[method] ?? rates.domestic.standard;
}

export function getShippingMethods(_region: Region): [Method, Method] {
  return ["standard", "express"];
}

export const regions: { value: Region; label: string }[] = [
  { value: "domestic", label: "United States" },
  { value: "canada", label: "Canada" },
  { value: "international", label: "International" },
];

export const FREE_SHIPPING_THRESHOLD = 100;
export function isFreeShippingEligible(region: Region, subtotal: number): boolean {
  return region === "domestic" && subtotal >= FREE_SHIPPING_THRESHOLD;
}
