"use client";

import React, { useEffect, useState } from "react";
import type { SmartAddOnItem, TrackedOrderItem } from "./OrderTracking";
import RazorpayCheckout from "./RazorpayCheckout";

interface CheckoutAddOnCatalogItem extends SmartAddOnItem {
  filterCategory: "Beverages" | "Snacks" | "Desserts" | "Combos";
  badgeBg: string;
  badgeText: string;
}

interface SmartAddOnCheckoutProps {
  mainItems: TrackedOrderItem[];
  initialAddOns: { item: SmartAddOnItem; qty: number }[];
  onBack: () => void;
  onGoHome: () => void;
  onProceedToFinal: (finalAddOns: { item: SmartAddOnItem; qty: number }[]) => void;
}

const NEARBY_CATALOG: CheckoutAddOnCatalogItem[] = [
  {
    id: "route-cold-coffee",
    name: "Cold Coffee",
    subtitle: "Cafe Brew House",
    category: "route",
    filterCategory: "Beverages",
    badgeBg: "#FCE7F3",
    badgeText: "#831843",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "route-veg-sandwich",
    name: "Veg Sandwich",
    subtitle: "The Snack Spot",
    category: "route",
    filterCategory: "Snacks",
    badgeBg: "#FEF3C7",
    badgeText: "#92400E",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "route-french-fries",
    name: "French Fries",
    subtitle: "Fresh Bites",
    category: "route",
    filterCategory: "Snacks",
    badgeBg: "#DCFCE7",
    badgeText: "#166534",
    price: 69,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "route-choco-brownie",
    name: "Chocolate Brownie",
    subtitle: "Dessert Den",
    category: "route",
    filterCategory: "Desserts",
    badgeBg: "#F3E8FF",
    badgeText: "#6B21A8",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "checkout-mango-combo",
    name: "Fries & Coffee Combo",
    subtitle: "Cafe Brew House",
    category: "route",
    filterCategory: "Combos",
    badgeBg: "#FFF0E6",
    badgeText: "#B83B00",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=300&q=80",
  },
];

const FILTER_TABS = ["All", "Beverages", "Snacks", "Desserts", "Combos"] as const;

export default function SmartAddOnCheckout({
  mainItems,
  initialAddOns,
  onBack,
  onGoHome,
  onProceedToFinal,
}: SmartAddOnCheckoutProps) {
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof FILTER_TABS)[number]>("All");
  const [cartEntries, setCartEntries] = useState<
    { item: SmartAddOnItem; qty: number }[]
  >(initialAddOns);
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    setCartEntries(initialAddOns);
    setShowPayment(false);
  }, [initialAddOns]);

  const mainRestaurant = mainItems[0]?.restaurant || "Golden Juice Centre";
  const mainNames = mainItems.map((i) => i.name).join(", ");
  const mainQty = mainItems.reduce((sum, i) => sum + (i.quantity ?? 1), 0);
  const mainTotal = mainItems.reduce(
    (sum, i) => sum + i.price * (i.quantity ?? 1),
    0,
  );

  const addOnTotal = cartEntries.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0,
  );

  const visibleCatalog =
    selectedFilter === "All"
      ? NEARBY_CATALOG.slice(0, 4)
      : NEARBY_CATALOG.filter((c) => c.filterCategory === selectedFilter);

  if (showPayment) {
    return (
      <RazorpayCheckout
        key={`addon-pay-${addOnTotal}-${cartEntries.map((e) => `${e.item.id}:${e.qty}`).join(",")}`}
        title="Food For Thought Add-Ons"
        items={cartEntries.map(({ item, qty }) => ({
          id: item.id,
          name: item.name,
          restaurant:
            item.category === "same" ? mainRestaurant : item.subtitle,
          price: item.price,
          quantity: qty,
        }))}
        totalAmount={addOnTotal}
        onBack={() => setShowPayment(false)}
        onPaymentSuccess={() => {
          setShowPayment(false);
          onProceedToFinal(cartEntries);
        }}
      />
    );
  }

  const addCatalogItem = (catalogItem: SmartAddOnItem) => {
    setCartEntries((prev) => {
      const idx = prev.findIndex((e) => e.item.id === catalogItem.id);
      if (idx >= 0) {
        return prev.map((e, i) =>
          i === idx ? { ...e, qty: e.qty + 1 } : e,
        );
      }
      return [...prev, { item: catalogItem, qty: 1 }];
    });
  };

  const updateEntryQty = (id: string, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((e) => (e.item.id === id ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0),
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#02060C] flex flex-col">
      {/* Top Swiggy Navbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-black/5">
        <div className="max-w-[1280px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              className="flex items-center gap-2 cursor-pointer shrink-0"
            >
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center shadow-xs"
                style={{ backgroundColor: "#FF5200" }}
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
              </span>
              <span className="text-[21px] font-extrabold tracking-tight text-[#FF5200]">
                Swiggy
              </span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/10 bg-[#FAFAFC] text-[12.5px] font-semibold text-[#3D4152] cursor-pointer"
            >
              <span style={{ color: "#FF5200" }}>📍</span>
              <span className="truncate max-w-[160px]">
                Indiranagar, Bengaluru
              </span>
              <span className="text-[#686B78]">⌄</span>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 flex-1 max-w-md px-4 py-2 rounded-full bg-[#F4F5F7] border border-black/5 text-[13px] text-[#686B78]">
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              readOnly
              onClick={onGoHome}
              placeholder="Search for restaurants, dishes and more"
              className="w-full bg-transparent outline-none cursor-pointer text-[#3D4152]"
            />
          </div>

          <div className="flex items-center gap-4 text-[13px] font-semibold text-[#3D4152]">
            <button
              type="button"
              onClick={onGoHome}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#FF5200] cursor-pointer"
            >
              <span>⚙</span> Offers
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#FF5200] cursor-pointer"
            >
              <span>?</span> Help
            </button>
            <button
              type="button"
              aria-label="Notifications"
              className="relative w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span
                className="absolute top-1 right-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: "#FF5200" }}
              />
            </button>
            <div className="w-8 h-8 rounded-full bg-[#E9EBF0] flex items-center justify-center text-[13px] font-extrabold text-[#282C3F]">
              P
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-5 space-y-5">
        {/* Page Header */}
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="w-9 h-9 rounded-full bg-white border border-black/10 hover:bg-[#F1F2F6] flex items-center justify-center transition cursor-pointer shadow-2xs"
          >
            <svg
              className="w-4 h-4 text-[#02060C]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-[20px] font-extrabold text-[#02060C] leading-tight">
              Smart Add-On
            </h1>
            <p className="text-[13px] font-medium text-[#686B78]">
              Add more items to your existing order • Get them in the same
              delivery •{" "}
              <strong className="text-[#02060C]">No extra delivery charge</strong>
            </p>
          </div>
        </div>

        {/* Green Order Placed & Paid Banner */}
        <section
          className="rounded-2xl border px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          style={{ backgroundColor: "#F2FBF7", borderColor: "#C8EEDF" }}
        >
          <div className="flex items-center gap-3.5">
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: "#1BA672", color: "#FFFFFF" }}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </span>
            <div>
              <div className="text-[15.5px] font-extrabold text-[#138A5B]">
                Order Placed &amp; Paid ✓
              </div>
              <div className="text-[12.5px] font-medium text-[#3D4152]">
                ID: #SG7825430 &nbsp;|&nbsp; {mainRestaurant}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <div className="flex items-center gap-3">
              <img
                src={
                  mainItems[0]?.image ||
                  "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=120&q=80"
                }
                alt={mainNames}
                className="w-11 h-11 rounded-xl object-cover border border-black/10 shrink-0"
              />
              <div className="text-[13.5px] font-bold text-[#02060C]">
                {mainNames} <span className="font-medium">×{mainQty}</span>
                <span className="mx-2.5 text-[#CBD5E1]">|</span>
                <span>₹{mainTotal}</span>
              </div>
            </div>
            <span
              className="px-3.5 py-1 rounded-lg text-[12px] font-extrabold"
              style={{ backgroundColor: "#DCFCE7", color: "#15803D" }}
            >
              Paid
            </span>
          </div>
        </section>

        {/* Main 2-Column Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 8 Cols: Add-Ons from Nearby Restaurants */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-black/5 shadow-xs p-5 space-y-5">
            <div>
              <h2 className="text-[17px] font-extrabold text-[#02060C]">
                Add-Ons from Nearby Restaurants
              </h2>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 mt-3">
                {FILTER_TABS.map((tab) => {
                  const active = selectedFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setSelectedFilter(tab)}
                      className={`px-4 py-1.5 rounded-full text-[12.5px] font-bold border transition cursor-pointer ${
                        active
                          ? "border-[#FF5200] bg-[#FFF5EE] text-[#FF5200]"
                          : "border-black/10 bg-white text-[#3D4152] hover:bg-black/5"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 Add-On Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
              {visibleCatalog.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-black/10 bg-white p-3 flex flex-col justify-between shadow-2xs hover:border-[#FF5200]/40 transition"
                >
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold mb-2.5"
                      style={{
                        backgroundColor: item.badgeBg,
                        color: item.badgeText,
                      }}
                    >
                      {item.subtitle}
                    </span>

                    <div className="h-24 w-full rounded-xl overflow-hidden bg-[#F8F8FA] mb-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="text-[13.5px] font-extrabold text-[#02060C] leading-snug">
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-3 pt-1">
                    <span className="text-[14px] font-extrabold text-[#02060C]">
                      ₹{item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => addCatalogItem(item)}
                      className="px-3 py-1 rounded-lg border text-[12px] font-extrabold hover:bg-[#FFF5EE] transition cursor-pointer"
                      style={{ borderColor: "#FF5200", color: "#FF5200" }}
                    >
                      Add +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Smart Add-On Benefits Strip */}
            <div
              className="rounded-xl p-4 border border-[#FFE4CC]"
              style={{ backgroundColor: "#FFF8F2" }}
            >
              <div className="flex items-center gap-2 mb-2.5">
                <span style={{ color: "#FF5200" }}>⚡</span>
                <span className="text-[13.5px] font-extrabold text-[#7C2D12]">
                  Smart Add-On Benefits
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[12.5px] font-semibold text-[#282C3F]">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#1BA672] font-bold">✓</span>
                  <span>Added to your current order</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#1BA672] font-bold">✓</span>
                  <span>No extra delivery charge</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#1BA672] font-bold">✓</span>
                  <span>Same delivery partner &amp; time</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Add-On Summary Card */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-black/5 shadow-xs p-5 space-y-4">
            <h2 className="text-[17px] font-extrabold text-[#02060C]">
              Add-On Summary
            </h2>

            {cartEntries.length > 0 ? (
              <div className="space-y-3.5">
                {cartEntries.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-11 h-11 rounded-xl object-cover shrink-0 bg-[#F4F5F7]"
                      />
                      <div className="min-w-0">
                        <div className="text-[13px] font-bold text-[#02060C] truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] font-medium text-[#686B78] truncate">
                          {item.category === "same"
                            ? mainRestaurant
                            : item.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-2 px-2 py-1 rounded-lg border border-black/15 text-[12px] font-bold">
                        <button
                          type="button"
                          onClick={() => updateEntryQty(item.id, -1)}
                          className="text-[#FF5200] cursor-pointer px-0.5"
                        >
                          −
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateEntryQty(item.id, 1)}
                          className="text-[#FF5200] cursor-pointer px-0.5"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-[13.5px] font-extrabold text-[#02060C] w-11 text-right">
                        ₹{item.price * qty}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[13px] text-[#686B78] py-3">
                Select any add-on from the left to include it in this delivery.
              </p>
            )}

            {/* Totals Breakdown */}
            <div className="border-t border-black/10 pt-3.5 space-y-2 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[#3D4152] font-medium">Add-On Total</span>
                <span className="font-bold text-[#02060C]">₹{addOnTotal}</span>
              </div>
              <div className="flex items-center justify-between text-[#686B78]">
                <span>GST (Included) ⓘ</span>
                <span>₹8.00</span>
              </div>
              <div
                className="flex items-center justify-between px-3 py-2 rounded-lg"
                style={{ backgroundColor: "#F2FBF7" }}
              >
                <span className="font-semibold text-[#138A5B]">
                  Additional Delivery Fee
                </span>
                <span className="font-bold">
                  <span className="line-through text-[#9CA3AF] mr-1.5">₹40</span>
                  <span style={{ color: "#1BA672" }}>₹0</span>
                </span>
              </div>
            </div>

            <div className="border-t border-black/10 pt-3 flex items-center justify-between">
              <span className="text-[14px] font-extrabold text-[#02060C]">
                Amount to Pay{" "}
                <span className="text-[12px] font-medium text-[#686B78]">
                  (Add-Ons Only)
                </span>
              </span>
              <span className="text-[18px] font-extrabold text-[#02060C]">
                ₹{addOnTotal}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowPayment(true)}
              disabled={addOnTotal <= 0}
              className="w-full py-3.5 px-4 rounded-xl text-[14px] font-extrabold shadow-sm hover:opacity-95 transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
              style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
            >
              Pay ₹{addOnTotal} &amp; Add to Existing Order →
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}