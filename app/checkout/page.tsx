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
    const encoded = new URLSearchParams(window.location.search).get("order");
    if (encoded) {
      try {
        setCheckout(JSON.parse(encoded));
        return;
      } catch {
        setCheckout(null);
      }
    }
    setCheckout(flowStore.checkout);
  }, []);

  if (!checkout) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F9FC] px-4">
        <div className="rounded-2xl border border-[#DFE3EB] bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-extrabold text-[#172B4D]">No checkout found</h1>
          <p className="mt-2 text-sm text-[#6B778C]">Return to the cart to start checkout again.</p>
          <button type="button" onClick={() => router.push("/cart")} className="mt-5 rounded-xl bg-[#1769AA] px-5 py-3 text-sm font-extrabold text-white">
            Go to cart
          </button>
        </div>
      </main>
    );
  }

  return (
    <RazorpayCheckout
      items={checkout.items}
      totalAmount={checkout.totalAmount}
      onBack={() => router.push("/cart")}
      onPaymentSuccess={() => {
        flowStore.confirmedItems = checkout.items;
        router.push(`/tracking?order=${encodeURIComponent(JSON.stringify(checkout.items))}`);
      }}
    />
  );
}
