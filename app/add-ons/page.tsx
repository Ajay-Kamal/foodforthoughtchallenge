"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SmartAddOnCheckout from "@/components/SmartAddOnCheckout";
import type { SmartAddOnItem, TrackedOrderItem } from "@/components/OrderTracking";
import { flowStore } from "../flow-store";

export default function AddOnsPage() {
  const router = useRouter();
  const [mainItems, setMainItems] = useState<TrackedOrderItem[]>([]);
  const [initialAddOns, setInitialAddOns] = useState<
    { item: SmartAddOnItem; qty: number }[]
  >([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMainItems(flowStore.confirmedItems);
    setInitialAddOns(
      flowStore.selectedAddOns as { item: SmartAddOnItem; qty: number }[],
    );
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <SmartAddOnCheckout
      mainItems={mainItems}
      initialAddOns={initialAddOns}
      onBack={() => router.push("/tracking")}
      onGoHome={() => router.push("/")}
      onProceedToFinal={(finalAddOns) => {
        const confirmed = [
          ...mainItems,
          ...finalAddOns.map(({ item, qty }) => ({
            id: item.id,
            name: item.name,
            restaurant:
              item.category === "same"
                ? (mainItems[0]?.restaurant ?? "Same Restaurant")
                : item.subtitle,
            price: item.price,
            image: item.image,
            quantity: qty,
          })),
        ];
        flowStore.confirmedItems = confirmed;
        flowStore.selectedAddOns = [];
        router.push("/tracking");
      }}
    />
  );
}