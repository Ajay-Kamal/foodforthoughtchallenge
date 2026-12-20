"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SwiggyCartPage from "@/components/SwiggyCartPage";
import type { TrackedOrderItem } from "@/components/OrderTracking";
import { flowStore } from "../flow-store";

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState<TrackedOrderItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const valid = flowStore.cartItems.filter(
      (item) => (item.quantity ?? 1) > 0,
    );
    setItems(valid);
    if (valid.length === 0) {
      router.replace("/");
    }
    setReady(true);
  }, [router]);

  const saveItems = (next: TrackedOrderItem[]) => {
    setItems(next);
    flowStore.cartItems = next;
  };

  if (!ready || items.length === 0) return null;

  return (
    <SwiggyCartPage
      restaurantName={items[0]?.restaurant || "The Saffron House"}
      items={items}
      onBack={() => router.push("/")}
      onChangeQty={(id, delta) => {
        const next = items
          .map((item) =>
            String(item.id) === String(id)
              ? { ...item, quantity: (item.quantity ?? 1) + delta }
              : item,
          )
          .filter((item) => (item.quantity ?? 0) > 0);
        saveItems(next);

        if (typeof id === "number") {
          const nextQuantity = next.find((item) => item.id === id)?.quantity ?? 0;
          if (nextQuantity > 0) flowStore.cart[id] = nextQuantity;
          else delete flowStore.cart[id];
        } else {
          flowStore.cartAddOns = next.filter(
            (item) => typeof item.id === "string",
          );
        }
        if (next.length === 0) router.replace("/");
      }}
      onAddSmartItem={(smartItem) => {
        const index = items.findIndex(
          (item) => String(item.id) === String(smartItem.id),
        );
        const next =
          index >= 0
            ? items.map((item, i) =>
                i === index
                  ? { ...item, quantity: (item.quantity ?? 1) + 1 }
                  : item,
              )
            : [...items, smartItem];
        saveItems(next);
        flowStore.cartAddOns = next.filter(
          (item) => typeof item.id === "string",
        );
      }}
      onProceedToPay={(finalItems, totalAmount) => {
        flowStore.checkout = { items: finalItems, totalAmount };
        router.push(
          `/checkout?order=${encodeURIComponent(JSON.stringify({ items: finalItems, totalAmount }))}`,
        );
      }}
    />
  );
}