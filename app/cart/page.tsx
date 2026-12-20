"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SwiggyCartPage from "@/components/SwiggyCartPage";
import type { TrackedOrderItem } from "@/components/OrderTracking";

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

    if (next.length === 0) {
      window.localStorage.setItem("fft-cart-items", "[]");
      window.localStorage.setItem("fft-cart", "{}");
      window.localStorage.setItem("fft-cart-addons", "[]");
      router.replace("/");
      return;
    }

    const nextCart: Record<number, number> = {};
    const nextAddOns: TrackedOrderItem[] = [];

    for (const item of next) {
      const qty = item.quantity ?? 1;
      if (qty <= 0) continue;
      if (typeof item.id === "number") {
        nextCart[item.id] = qty;
      } else {
        nextAddOns.push({ ...item, quantity: qty });
      }
    }

    window.localStorage.setItem("fft-cart-items", JSON.stringify(next));
    window.localStorage.setItem("fft-cart", JSON.stringify(nextCart));
    window.localStorage.setItem("fft-cart-addons", JSON.stringify(nextAddOns));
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
          .filter((item) => (item.quantity ?? 1) > 0);
        syncStorage(next);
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
            : [...items, { ...smartItem, quantity: smartItem.quantity ?? 1 }];
        syncStorage(next);
      }}
      onProceedToPay={(finalItems, totalAmount) => {
        window.localStorage.setItem(
          "fft-checkout",
          JSON.stringify({ items: finalItems, totalAmount }),
        );
        router.push("/checkout");
      }}
    />
  );
}