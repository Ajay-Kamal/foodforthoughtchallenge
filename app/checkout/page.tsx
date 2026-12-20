"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RazorpayCheckout from "@/components/RazorpayCheckout";
import type { TrackedOrderItem } from "@/components/OrderTracking";

export default function CheckoutPage() {
  const router = useRouter();
  const [checkout, setCheckout] = useState<{ items: TrackedOrderItem[]; totalAmount: number } | null>(null);

  useEffect(() => {
    try {
      setCheckout(JSON.parse(window.localStorage.getItem("fft-checkout") || "null"));
    } catch {
      setCheckout(null);
    }
  }, []);

  if (!checkout) return null;

  return (
    <RazorpayCheckout
      items={checkout.items}
      totalAmount={checkout.totalAmount}
      onBack={() => router.push("/cart")}
      onPaymentSuccess={() => {
        window.localStorage.setItem("fft-confirmed-items", JSON.stringify(checkout.items));
        router.push("/tracking");
      }}
    />
  );
}
