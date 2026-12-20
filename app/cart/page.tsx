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
    try {
      const parsed: TrackedOrderItem[] = JSON.parse(
        window.localStorage.getItem("fft-cart-items") || "[]",
      );
      const valid = Array.isArray(parsed)
        ? parsed.filter((item) => (item.quantity ?? 1) > 0)
        : [];
      setItems(valid);

      if (valid.length === 0) {
        window.localStorage.setItem("fft-cart-items", "[]");
        window.localStorage.setItem("fft-cart", "{}");
        window.localStorage.setItem("fft-cart-addons", "[]");
        router.replace("/");
      }
    } catch {
      setItems([]);
      router.replace("/");
    }
    setReady(true);
  }, [router]);

  const syncStorage = (next: TrackedOrderItem[]) => {
    setItems(next);
    window.localStorage.setItem("fft-cart-items", JSON.stringify(next));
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
          const cart = JSON.parse(window.localStorage.getItem("fft-cart") || "{}");
          const nextQuantity = next.find((item) => item.id === id)?.quantity ?? 0;
          if (nextQuantity > 0) cart[id] = nextQuantity;
          else delete cart[id];
          window.localStorage.setItem("fft-cart", JSON.stringify(cart));
        } else {
          window.localStorage.setItem(
            "fft-cart-addons",
            JSON.stringify(next.filter((item) => typeof item.id === "string")),
          );
        }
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
        window.localStorage.setItem(
          "fft-cart-addons",
          JSON.stringify(next.filter((item) => typeof item.id === "string")),
        );
      }}
      onProceedToPay={(finalItems, totalAmount) => {
        window.localStorage.setItem("fft-checkout", JSON.stringify({ items: finalItems, totalAmount }));
        router.push("/checkout");
      }}
    />
  );
}