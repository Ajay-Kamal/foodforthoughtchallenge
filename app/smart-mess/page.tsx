"use client";

import { useRouter } from "next/navigation";
import SmartMessPage from "@/components/SmartMessPage";

export default function SmartMessPageRoute() {
  const router = useRouter();

  return (
    <SmartMessPage
      onBack={() => router.push("/")}
      onProceedWithMeal={(meal) => {
        try {
          const stored = JSON.parse(window.localStorage.getItem("fft-cart-addons") || "[]");
          const index = stored.findIndex((item: { id: string | number }) => item.id === meal.id);
          const next =
            index >= 0
              ? stored.map((item: typeof meal, i: number) =>
                  i === index ? { ...item, quantity: (item.quantity ?? 1) + 1 } : item,
                )
              : [...stored, meal];
          window.localStorage.setItem("fft-cart-addons", JSON.stringify(next));

          const cartItems = JSON.parse(window.localStorage.getItem("fft-cart-items") || "[]");
          const existing = cartItems.findIndex((item: { id: string | number }) => item.id === meal.id);
          const nextItems =
            existing >= 0
              ? cartItems.map((item: typeof meal, i: number) =>
                  i === existing ? { ...item, quantity: (item.quantity ?? 1) + 1 } : item,
                )
              : [...cartItems, meal];
          window.localStorage.setItem("fft-cart-items", JSON.stringify(nextItems));
        } catch {}
        router.push("/cart");
      }}
    />
  );
}
