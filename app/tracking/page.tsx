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
    const encoded = new URLSearchParams(window.location.search).get("order");
    if (encoded) {
      try {
        const refreshedItems = JSON.parse(encoded) as TrackedOrderItem[];
        setItems(refreshedItems);
        flowStore.confirmedItems = refreshedItems;
        return;
      } catch {
        setItems([]);
      }
    }
    setItems(flowStore.confirmedItems);
  }, []);

  if (items.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F9FC] px-4">
        <div className="rounded-2xl border border-[#DFE3EB] bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-extrabold text-[#172B4D]">No active order found</h1>
          <p className="mt-2 text-sm text-[#6B778C]">Complete checkout to view order tracking.</p>
          <button type="button" onClick={() => router.push("/")} className="mt-5 rounded-xl bg-[#1769AA] px-5 py-3 text-sm font-extrabold text-white">
            Continue shopping
          </button>
        </div>
      </main>
    );
  }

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
