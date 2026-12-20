"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RazorpayCheckout from "@/components/RazorpayCheckout";
import type { TrackedOrderItem } from "@/components/OrderTracking";
import { flowStore } from "../flow-store";

export default function CheckoutPage() {
  const router = useRouter();
  const [checkout, setCheckout] = useState<{ items: TrackedOrderItem[]; totalAmount: number } | null>(null);

  useEffect(() => {
    setCheckout(flowStore.checkout);
  }, []);

  if (!checkout) return null;

  return (
    <RazorpayCheckout
      items={checkout.items}
      totalAmount={checkout.totalAmount}
      onBack={() => router.push("/cart")}
      onPaymentSuccess={() => {
        flowStore.confirmedItems = checkout.items;
        router.push("/tracking");
      }}
    />
  );
}
