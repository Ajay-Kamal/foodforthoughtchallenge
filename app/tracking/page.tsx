"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import OrderTracking, {
  type SmartAddOnItem,
  type TrackedOrderItem,
} from "@/components/OrderTracking";
import { flowStore } from "../flow-store";

export default function TrackingPage() {
  const router = useRouter();
  const [items, setItems] = useState<TrackedOrderItem[]>([]);

  useEffect(() => {
    setItems(flowStore.confirmedItems);
  }, []);

  if (items.length === 0) return null;

  return (
    <OrderTracking
      items={items}
      onBack={() => router.push("/")}
      onOpenAddOns={(selectedAddOns: { item: SmartAddOnItem; qty: number }[]) => {
        flowStore.selectedAddOns = selectedAddOns;
        router.push("/add-ons");
      }}
    />
  );
}
