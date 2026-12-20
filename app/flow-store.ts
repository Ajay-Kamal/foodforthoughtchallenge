import type { TrackedOrderItem } from "@/components/OrderTracking";

export type CheckoutState = {
  items: TrackedOrderItem[];
  totalAmount: number;
};

export const flowStore = {
  cart: {} as Record<number, number>,
  cartAddOns: [] as TrackedOrderItem[],
  cartItems: [] as TrackedOrderItem[],
  checkout: null as CheckoutState | null,
  confirmedItems: [] as TrackedOrderItem[],
  selectedAddOns: [] as unknown[],
};
