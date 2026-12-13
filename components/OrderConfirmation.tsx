"use client";

import { useEffect, useState } from "react";

export interface OrderedItem {
  id: string | number;
  name: string;
  restaurant: string;
  price: number;
  image: string;
  quantity?: number;
  isVeg?: boolean;
}

interface OrderConfirmationProps {
  items: OrderedItem[];
  estimatedDelivery?: string;
  addOnWindowSeconds?: number;
  onBack: () => void;
  onExploreAddOns: () => void;
  onSkipAndTrack: () => void;
}

export default function OrderConfirmation({
  items,
  estimatedDelivery = "30–35 minutes",
  addOnWindowSeconds = 300,
  onBack,
  onExploreAddOns,
  onSkipAndTrack,
}: OrderConfirmationProps) {
  const [secondsLeft, setSecondsLeft] = useState(addOnWindowSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  const isExpired = secondsLeft === 0;

  return (
    <div className="min-h-screen bg-[#F1F2F6] text-[#1C1C1C]">
      {/* Swiggy-style top bar */}
      <header className="sticky top-0 z-10 border-b border-[#E9EAEE] bg-white">
        <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#1C1C1C] transition hover:bg-[#F1F2F6]"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-base font-bold tracking-tight text-[#1C1C1C]">
              Order confirmed
            </h1>
          </div>

          <button
            type="button"
            aria-label="More options"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#3D4152] transition hover:bg-[#F1F2F6]"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="5" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="12" cy="19" r="1.8" />
            </svg>
          </button>
        </div>
      </header>

      <main className="mx-auto flex max-w-md flex-col gap-4 px-4 py-4 pb-10">
        {/* Swiggy mint savings/status pill */}
        <div className="flex items-center gap-2 rounded-xl border border-[#BBEAD9] bg-[#E6F8F1] px-3.5 py-2.5 text-sm font-semibold text-[#138A5B]">
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l2.1 6.4L20.5 10l-6.4 1.6L12 18l-2.1-6.4L3.5 10l6.4-1.6L12 2z" />
          </svg>
          <span>Zero extra delivery fee on Smart Add-Ons!</span>
        </div>

        {/* Success + Ordered Item Card (Swiggy white card style) */}
        <section className="rounded-2xl border border-[#EAECEF] bg-white p-5 shadow-xs">
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E6F8F1] text-[#1BA672]">
              <svg
                className="h-7 w-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9.5" />
                <path d="m8.5 12.5 2.3 2.3 4.7-5.1" />
              </svg>
            </div>

            <h2 className="text-xl font-extrabold tracking-tight text-[#1C1C1C]">
              Order placed successfully!
            </h2>
            <p className="mt-1 text-sm font-medium text-[#686B78]">
              Estimated delivery:{" "}
              <span className="font-semibold text-[#1C1C1C]">
                {estimatedDelivery}
              </span>
            </p>
          </div>

          {/* Dashed divider like Swiggy cart */}
          <div className="my-4 border-t border-dashed border-[#D8DBE2]" />

          {/* Ordered items list */}
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3.5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 shrink-0 rounded-xl border border-[#EAECEF] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    {item.isVeg !== undefined && (
                      <span
                        className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
                          item.isVeg ? "border-[#1BA672]" : "border-[#E43B4F]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            item.isVeg ? "bg-[#1BA672]" : "bg-[#E43B4F]"
                          }`}
                        />
                      </span>
                    )}
                    <p className="truncate text-sm font-bold text-[#1C1C1C]">
                      {item.name}
                    </p>
                  </div>
                  <p className="truncate text-xs font-medium text-[#686B78]">
                    {item.restaurant}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#1C1C1C]">
                    ₹{item.price * (item.quantity ?? 1)}
                    {item.quantity && item.quantity > 1 && (
                      <span className="ml-1.5 text-xs font-medium text-[#686B78]">
                        ({item.quantity} items)
                      </span>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Smart Add-On Card (Swiggy Orange) */}
        <section className="rounded-2xl bg-gradient-to-br from-[#FF6A1A] to-[#FC8019] p-5 text-white shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-wider uppercase text-white/95">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.1 6.4L20.5 10l-6.4 1.6L12 18l-2.1-6.4L3.5 10l6.4-1.6L12 2z" />
            </svg>
            <span>SMART ADD-ON</span>
          </div>

          <h3 className="mt-2 text-lg font-extrabold leading-snug">
            Something missing from your meal?
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-white/90">
            Add starters, desserts and drinks without paying another delivery fee.
          </p>

          {/* Countdown timer */}
          <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1 text-sm font-bold tabular-nums">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9v4l2 2" />
              <path d="M9 2h6" />
            </svg>
            <span>{isExpired ? "00:00 · Window closed" : `${minutes}:${seconds}`}</span>
          </div>

          <button
            type="button"
            disabled={isExpired}
            onClick={onExploreAddOns}
            className="mt-4 w-full rounded-xl bg-white py-3 text-sm font-extrabold text-[#FC8019] shadow-xs transition hover:bg-[#FFF8F3] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Explore Add-Ons
          </button>
        </section>

        {/* Skip and track link */}
        <button
          type="button"
          onClick={onSkipAndTrack}
          className="mt-1 w-full rounded-xl py-2.5 text-center text-sm font-semibold text-[#686B78] transition hover:bg-white hover:text-[#1C1C1C]"
        >
          Skip and track my order
        </button>
      </main>
    </div>
  );
}