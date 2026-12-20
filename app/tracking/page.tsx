"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import OrderTracking, {
  type SmartAddOnItem,
  type TrackedOrderItem,
} from "@/components/OrderTracking";

export default function TrackingPage() {
  const router = useRouter();
  const [items, setItems] = useState<TrackedOrderItem[]>([]);

  useEffect(() => {
    try {
      setItems(JSON.parse(window.localStorage.getItem("fft-confirmed-items") || "[]"));
    } catch {
      setItems([]);
    }
  }, []);

  if (items.length === 0) return null;

  return (
    <OrderTracking
      items={items}
      onBack={() => router.push("/")}
      onOpenAddOns={(selectedAddOns: { item: SmartAddOnItem; qty: number }[]) => {
        window.localStorage.setItem("fft-selected-addons", JSON.stringify(selectedAddOns));
        router.push("/add-ons");
      }}
    />
  );
}
