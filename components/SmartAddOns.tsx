"use client";

import { useEffect, useState } from "react";
import type { OrderedItem } from "./OrderConfirmation";

export interface AddOnItem {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  image: string;
  isVeg: boolean;
  source: "same" | "route";
  routeNote?: string;
}

interface SmartAddOnsProps {
  primaryRestaurant: string;
  initialSeconds?: number;
  onBack: () => void;
  onConfirmAddOns: (addedItems: OrderedItem[]) => void;
}

function getRecommendations(primaryRestaurant: string): AddOnItem[] {
  return [
    // Same Restaurant recommendations
    {
      id: "same-1",
      name: "Chicken 65",
      restaurant: primaryRestaurant,
      price: 89,
      image:
        "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=400&q=80",
      isVeg: false,
      source: "same",
    },
    {
      id: "same-2",
      name: "Gulab Jamun (2 pcs)",
      restaurant: primaryRestaurant,
      price: 39,
      image:
        "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=400&q=80",
      isVeg: true,
      source: "same",
    },
    {
      id: "same-3",
      name: "Fresh Lime Soda",
      restaurant: primaryRestaurant,
      price: 49,
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80",
      isVeg: true,
      source: "same",
    },
    {
      id: "same-4",
      name: "Garlic Breadsticks & Dip",
      restaurant: primaryRestaurant,
      price: 99,
      image:
        "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=400&q=80",
      isVeg: true,
      source: "same",
    },

    // On Your Route recommendations (eligible nearby spots along delivery route)
    {
      id: "route-1",
      name: "Belgian Choco Brownie",
      restaurant: "Dough & Co.",
      price: 79,
      image:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80",
      isVeg: true,
      source: "route",
      routeNote: "350m on route · +2 mins",
    },
    {
      id: "route-2",
      name: "Masala Chai Flask",
      restaurant: "Chai & Chapters",
      price: 59,
      image:
        "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=400&q=80",
      isVeg: true,
      source: "route",
      routeNote: "500m on route · +2 mins",
    },
    {
      id: "route-3",
      name: "Peri-Peri Crispy Fries",
      restaurant: "Burger Social",
      price: 69,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80",
      isVeg: true,
      source: "route",
      routeNote: "600m on route · +3 mins",
    },
    {
      id: "route-4",
      name: "Cold Brew Coffee",
      restaurant: "Green Theory",
      price: 85,
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80",
      isVeg: true,
      source: "route",
      routeNote: "400m on route · +1 min",
    },
  ];
}

export default function SmartAddOns({
  primaryRestaurant,
  initialSeconds = 300,
  onBack,
  onConfirmAddOns,
}: SmartAddOnsProps) {
  const [activeTab, setActiveTab] = useState<"same" | "route">("same");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  const allItems = getRecommendations(primaryRestaurant);
  const visibleItems = allItems.filter((item) => item.source === activeTab);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  const progressPct = Math.max(0, (secondsLeft / initialSeconds) * 100);
  const isExpired = secondsLeft === 0;

  function updateQty(id: string, delta: number) {
    setQuantities((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  }

  const selectedItems = allItems.filter((item) => quantities[item.id] > 0);
  const totalCount = selectedItems.reduce(
    (sum, item) => sum + (quantities[item.id] ?? 0),
    0,
  );
  const totalPrice = selectedItems.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] ?? 0),
    0,
  );

  function handlePay() {
    if (selectedItems.length === 0 || isExpired) return;
    const formatted: OrderedItem[] = selectedItems.map((item) => ({
      id: item.id,
      name: item.name,
      restaurant: item.restaurant,
      price: item.price,
      image: item.image,
      quantity: quantities[item.id],
      isVeg: item.isVeg,
    }));
    onConfirmAddOns(formatted);
  }

  return (
    <div className="min-h-screen bg-[#F1F2F6] pb-32 text-[#1C1C1C]">
      {/* Swiggy-style top bar */}
      <header className="sticky top-0 z-20 border-b border-[#E9EAEE] bg-white">
        <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1C1C1C] transition hover:bg-[#F1F2F6]"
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
            <div>
              <h1 className="text-base font-bold leading-tight text-[#1C1C1C]">
                Smart Add-On
              </h1>
              <p className="text-xs font-medium text-[#686B78]">
                Home | Indiranagar, Bengaluru
              </p>
            </div>
          </div>

          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF3EB] text-[#FC8019]">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.1 6.4L20.5 10l-6.4 1.6L12 18l-2.1-6.4L3.5 10l6.4-1.6L12 2z" />
            </svg>
          </span>
        </div>
      </header>

      <main className="mx-auto flex max-w-md flex-col gap-3.5 px-4 pt-4">
        {/* Swiggy Orange Countdown Banner */}
        <section className="rounded-2xl bg-gradient-to-r from-[#FF6A1A] to-[#FC8019] p-4 text-white shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold leading-snug">
                Complete your meal!
              </h2>
              <p className="mt-0.5 text-xs font-medium text-white/90">
                Limited-time add-on window
              </p>
            </div>
            <div className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1 text-sm font-bold tabular-nums">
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
              <span>{isExpired ? "00:00" : `${minutes}:${seconds}`}</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/30">
            <div
              className="h-full rounded-full bg-white transition-all duration-1000 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </section>

        {/* Swiggy Mint Free Delivery Pill */}
        <div className="flex items-center gap-2 rounded-xl border border-[#BBEAD9] bg-[#E6F8F1] px-3.5 py-2.5 text-xs font-bold text-[#138A5B]">
          <svg
            className="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="5.5" cy="17.5" r="3.5" />
            <circle cx="18.5" cy="17.5" r="3.5" />
            <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2" />
          </svg>
          <span>₹0 additional delivery fee on all picks below</span>
        </div>

        {/* Swiggy "COMPLETE YOUR MEAL" White Card */}
        <section className="rounded-2xl border border-[#EAECEF] bg-white p-4 shadow-xs">
          <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#686B78] uppercase">
            COMPLETE YOUR MEAL
          </p>

          {/* Swiggy-style Segmented Pill Switcher (Same Restaurant | On Your Route) */}
          <div className="mt-3 grid grid-cols-2 rounded-full bg-[#F1F2F6] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("same")}
              style={
                activeTab === "same"
                  ? { backgroundColor: "#02060C", color: "#FFFFFF" }
                  : { backgroundColor: "transparent", color: "#535665" }
              }
              className="cursor-pointer rounded-full py-2 text-xs font-bold transition"
            >
              Same Restaurant
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("route")}
              style={
                activeTab === "route"
                  ? { backgroundColor: "#02060C", color: "#FFFFFF" }
                  : { backgroundColor: "transparent", color: "#535665" }
              }
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition"
            >
              <span>On Your Route</span>
              <span
                className="rounded-full px-1.5 py-0.5 text-[9px] font-extrabold uppercase"
                style={{
                  backgroundColor:
                    activeTab === "route" ? "#FC8019" : "#FFE7D6",
                  color: activeTab === "route" ? "#FFFFFF" : "#D95D00",
                }}
              >
                NEW
              </span>
            </button>
          </div>

          <p className="mt-3 text-xs font-medium text-[#686B78]">
            {activeTab === "same"
              ? `Perfect combinations from ${primaryRestaurant}`
              : "Eligible nearby restaurants along your delivery route"}
          </p>

          {/* Items list */}
          <div className="mt-3 divide-y divide-dashed divide-[#E5E7EB]">
            {visibleItems.map((item) => {
              const qty = quantities[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 py-3.5 first:pt-1 last:pb-1"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl border border-[#EAECEF] object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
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
                      <p className="truncate text-sm font-bold text-[#1C1C1C]">
                        {item.name}
                      </p>
                    </div>

                    <p className="mt-0.5 truncate text-xs font-medium text-[#686B78]">
                      {item.restaurant}
                    </p>

                    {item.routeNote && (
                      <p className="mt-0.5 text-[11px] font-semibold text-[#FC8019]">
                        {item.routeNote}
                      </p>
                    )}

                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-sm font-bold text-[#1C1C1C]">
                        ₹{item.price}
                      </span>
                      <span className="text-[11px] font-semibold text-[#1BA672]">
                        No extra delivery fee
                      </span>
                    </div>
                  </div>

                  {/* Swiggy ADD+ / Stepper */}
                  {qty === 0 ? (
                    <button
                      type="button"
                      disabled={isExpired}
                      onClick={() => updateQty(item.id, 1)}
                      style={{ color: "#1BA672", backgroundColor: "#FFFFFF" }}
                      className="shrink-0 cursor-pointer rounded-xl border border-[#D4D5D9] px-3.5 py-1.5 text-xs font-extrabold shadow-2xs transition hover:border-[#1BA672] hover:bg-[#F3FCF8] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      ADD +
                    </button>
                  ) : (
                    <div className="flex shrink-0 items-center gap-2 rounded-xl border border-[#1BA672] bg-white px-2 py-1 text-xs font-extrabold shadow-2xs">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        style={{ color: "#1BA672" }}
                        className="cursor-pointer px-1 text-sm font-bold"
                        aria-label={`Remove one ${item.name}`}
                      >
                        −
                      </button>
                      <span className="min-w-3 text-center text-[#1BA672]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        style={{ color: "#1BA672" }}
                        className="cursor-pointer px-1 text-sm font-bold"
                        aria-label={`Add one ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Sticky Swiggy Bottom Payment Bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#E5E7EB] bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="mx-auto max-w-md px-4 py-3">
          <div className="mb-2.5 flex items-center justify-between text-xs">
            <span className="font-medium text-[#686B78]">
              {totalCount} additional {totalCount === 1 ? "item" : "items"}
            </span>
            <span className="font-medium text-[#686B78]">
              Extra delivery fee:{" "}
              <strong className="font-bold text-[#1BA672]">₹0</strong>
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-lg font-extrabold leading-none text-[#1C1C1C]">
                ₹{totalPrice}
              </p>
              <p className="mt-1 text-[10px] font-medium text-[#686B78]">
                Illustrative tax-inclusive price
              </p>
            </div>

            <button
              type="button"
              disabled={totalCount === 0 || isExpired}
              onClick={handlePay}
              style={{
                backgroundColor:
                  totalCount > 0 && !isExpired ? "#1BA672" : "#D4D5D9",
                color: "#FFFFFF",
              }}
              className="flex-1 cursor-pointer rounded-xl py-3 text-sm font-extrabold transition active:scale-[0.99] disabled:cursor-not-allowed"
            >
              {isExpired
                ? "Add-On Window Closed"
                : `Pay ₹${totalPrice} & Add to Order`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}