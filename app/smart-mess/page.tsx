"use client";

import { useRouter } from "next/navigation";
import SmartMessPage from "@/components/SmartMessPage";
import { flowStore } from "../flow-store";

export default function SmartMessPageRoute() {
  const router = useRouter();

  return (
    <SmartMessPage
      onBack={() => router.push("/")}
      onProceedWithMeal={(meal) => {
        const stored = flowStore.cartAddOns;
        const index = stored.findIndex((item) => item.id === meal.id);
        const next =
          index >= 0
            ? stored.map((item, i) =>
                i === index ? { ...item, quantity: (item.quantity ?? 1) + 1 } : item,
              )
            : [...stored, meal];
        flowStore.cartAddOns = next;

        const existing = flowStore.cartItems.findIndex((item) => item.id === meal.id);
        flowStore.cartItems =
          existing >= 0
            ? flowStore.cartItems.map((item, i) =>
                i === existing ? { ...item, quantity: (item.quantity ?? 1) + 1 } : item,
              )
            : [...flowStore.cartItems, meal];
        router.push("/cart");
      }}
    />
  );
}
