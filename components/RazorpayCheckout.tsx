"use client";

import { useEffect, useMemo, useState } from "react";

export interface RazorpayCheckoutItem {
  id: string | number;
  name: string;
  restaurant?: string;
  price: number;
  quantity?: number;
}

interface RazorpayCheckoutProps {
  items: RazorpayCheckoutItem[];
  totalAmount: number;
  onPaymentSuccess: () => void;
  onBack?: () => void;
  variant?: "full" | "embedded";
  title?: string;
}

type PaymentStatus = "ready" | "processing" | "success";
type PaymentMethod = "upi" | "card" | "netbanking" | "wallet";

const PAYMENT_METHODS = [
  { id: "upi" as const, label: "UPI", detail: "Google Pay, PhonePe, Paytm", icon: "UPI" },
  { id: "card" as const, label: "Cards", detail: "Visa, Mastercard, RuPay", icon: "▰" },
  { id: "netbanking" as const, label: "Netbanking", detail: "All major banks", icon: "⌂" },
  { id: "wallet" as const, label: "Wallets", detail: "Paytm, PhonePe & more", icon: "◉" },
] as const;

export default function RazorpayCheckout({
  items,
  totalAmount,
  onPaymentSuccess,
  onBack,
  variant = "full",
  title = "Food For Thought",
}: RazorpayCheckoutProps) {
  const [status, setStatus] = useState<PaymentStatus>("ready");
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("upi");

  const itemsKey = useMemo(
    () =>
      items
        .map((item) => `${item.id}:${item.quantity ?? 1}:${item.price}`)
        .join("|"),
    [items],
  );

  // Reset status whenever a new set of items or total is passed in
  useEffect(() => {
    setStatus("ready");
  }, [itemsKey, totalAmount]);

  // Ensure the full checkout view starts at the top so the header is never clipped
  useEffect(() => {
    if (variant === "full") {
      window.scrollTo(0, 0);
    }
  }, [variant]);

  const completeDemoPayment = () => {
    setStatus("processing");
    window.setTimeout(() => setStatus("success"), 1400);
  };

  const handleContinue = () => {
    setStatus("ready");
    onPaymentSuccess();
  };

  const methodSelector = (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#8993A4]">
        Choose payment method
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {PAYMENT_METHODS.map((method) => (
          <label
            key={method.id}
            className={`rzp-method-card cursor-pointer rounded-xl border p-3 transition ${
              selectedMethod === method.id
                ? "border-[#1769AA] bg-[#EEF7FF] shadow-[0_4px_14px_rgba(23,105,170,0.12)]"
                : "border-[#DFE3EB] bg-white hover:border-[#9FC8E8]"
            }`}
          >
            <input
              type="radio"
              name="razorpay-payment-method"
              value={method.id}
              checked={selectedMethod === method.id}
              onChange={() => setSelectedMethod(method.id)}
              className="sr-only"
            />
            <span className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#072654] text-[9px] font-extrabold text-white">
                {method.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-extrabold">{method.label}</span>
                <span className="block truncate text-[9px] text-[#8993A4]">{method.detail}</span>
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  const payButton = (
    <button
      type="button"
      onClick={completeDemoPayment}
      disabled={status !== "ready" || totalAmount <= 0}
      className="rzp-pay-button w-full rounded-xl bg-[#1769AA] px-5 py-4 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      Complete demo payment · ₹{totalAmount.toLocaleString("en-IN")}
    </button>
  );

  if (variant === "embedded") {
    return (
      <div className="space-y-3">
        {status === "success" ? (
          <div className="rzp-success-enter space-y-3 rounded-xl border border-[#C8EEDF] bg-[#F2FBF7] p-3 text-center">
            <p className="text-[13px] font-extrabold text-[#138A5B]">Demo payment complete ✓</p>
            <button
              type="button"
              onClick={handleContinue}
              className="w-full rounded-xl py-2.5 text-[13px] font-extrabold text-white"
              style={{ backgroundColor: "#FF5200" }}
            >
              Continue →
            </button>
          </div>
        ) : (
          <>
            {methodSelector}
            {payButton}
            {status === "processing" && (
              <div className="rounded-xl bg-[#FFF5EE] px-3 py-2 text-center text-xs font-bold text-[#C84300]">
                Processing demo payment…
              </div>
            )}
          </>
        )}
        <p className="text-center text-[10px] font-bold text-[#8993A4]">Demo only — no real payment or charge</p>
      </div>
    );
  }

  return (
    <main className="rzp-checkout-enter min-h-screen bg-[#F7F9FC] px-4 py-6 text-[#172B4D] sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        {onBack && (
          <button type="button" onClick={onBack} className="mb-5 rounded-lg px-2 py-2 text-sm font-bold">
            ← Back
          </button>
        )}
        <div className="overflow-hidden rounded-2xl border border-[#DFE3EB] bg-white shadow-[0_24px_70px_rgba(27,54,93,0.12)]">
          <header className="flex items-center justify-between bg-gradient-to-r from-[#072654] to-[#0E4B86] px-5 py-5 text-white sm:px-8">
            <div>
              <p className="text-xl font-extrabold">Razorpay</p>
              <p className="text-xs text-blue-100">Demo checkout</p>
            </div>
            <span className="rounded-full bg-[#0A3565] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest">
              Demo only
            </span>
          </header>

          <div className="grid md:grid-cols-[1.15fr_0.85fr]">
            <section className="flex min-h-[420px] flex-col justify-center p-5 sm:p-8">
              {status === "success" ? (
                <div role="status" className="rzp-success-enter text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCFCE7] text-3xl text-[#168A5B]">✓</div>
                  <h1 className="mt-5 text-2xl font-extrabold">Demo payment complete</h1>
                  <p className="mt-2 text-sm text-[#6B778C]">
                    ₹{totalAmount.toLocaleString("en-IN")} demo payment completed. No charge occurred.
                  </p>
                  <button type="button" onClick={handleContinue} className="mt-6 rounded-xl bg-[#1769AA] px-5 py-3 text-sm font-extrabold text-white">
                    Continue →
                  </button>
                </div>
              ) : status === "processing" ? (
                <div role="status" className="text-center">
                  <div className="rzp-spinner mx-auto h-12 w-12 rounded-full border-4 border-[#DCEEFF] border-t-[#1769AA]" />
                  <h1 className="mt-5 text-xl font-extrabold">Processing demo payment…</h1>
                </div>
              ) : (
                <>
                  <p className="text-xs font-semibold text-[#6B778C]">PAYING</p>
                  <h1 className="mt-1 text-2xl font-extrabold">{title}</h1>
                  <p className="mt-2 text-sm text-[#6B778C]">Choose a payment method for this simple demo checkout.</p>
                  <div className="mt-5">{methodSelector}</div>
                  <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-800">
                    Razorpay demo — no real payment or charge
                  </p>
                  <div className="mt-4">{payButton}</div>
                </>
              )}
            </section>

            <aside className="border-t border-[#E9EDF3] bg-[#F8FAFC] p-5 sm:p-8 md:border-l md:border-t-0">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8993A4]">Order summary</p>
              <ul className="mt-5 max-h-60 space-y-4 overflow-y-auto pr-1">
                {items.map((item, index) => (
                  <li key={`${item.id}-${index}`} className="flex justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-bold">{item.name}</span>
                      <span className="block text-[10px] text-[#8993A4]">{item.restaurant} · {item.quantity ?? 1}×</span>
                    </span>
                    <span className="text-xs font-bold">₹{(item.price * (item.quantity ?? 1)).toLocaleString("en-IN")}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-end justify-between border-t border-[#D8DEE8] pt-4">
                <span className="text-xs font-bold">Total to pay</span>
                <span className="text-2xl font-extrabold">₹{totalAmount.toLocaleString("en-IN")}</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}