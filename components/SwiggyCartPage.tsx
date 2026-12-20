"use client";

import React, { useEffect, useState } from "react";
import type { TrackedOrderItem } from "./OrderTracking";

interface CartAddOnOption {
  id: string;
  name: string;
  price: number;
  isVeg: boolean;
  restaurant?: string;
  image: string;
}

interface RouteRestaurant {
  id: string;
  name: string;
  cuisines: string;
  rating: string;
  reviews: string;
  distance: string;
  extraTime: string;
  logoBg: string;
  logoTextColor: string;
  logoLabel: string;
  items: CartAddOnOption[];
}

interface SwiggyCartPageProps {
  restaurantName: string;
  items: TrackedOrderItem[];
  isMessPlan?: boolean;
  onBack: () => void;
  onChangeQty: (id: string | number, delta: number) => void;
  onAddSmartItem: (item: TrackedOrderItem) => void;
  onProceedToPay: (
    finalItems: TrackedOrderItem[],
    totalAmount: number,
  ) => void;
}

const SAME_RESTAURANT_ITEMS: CartAddOnOption[] = [
  {
    id: "meal-pepsi",
    name: "Pepsi Reusable Bottle",
    price: 99,
    isVeg: true,
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: "meal-choco-lava",
    name: "Choco Lava Cake",
    price: 129,
    isVeg: true,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: "meal-cold-coffee",
    name: "Classic Cold Coffee",
    price: 79,
    isVeg: true,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: "meal-peri-fries",
    name: "Peri Peri Fries",
    price: 89,
    isVeg: true,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=240&q=80",
  },
];

const ROUTE_RESTAURANTS: RouteRestaurant[] = [
  {
    id: "cafe-brew-house",
    name: "Cafe Brew House",
    cuisines: "Coffee • Beverages • Snacks",
    rating: "4.5",
    reviews: "(1.2K+)",
    distance: "+1.2 km",
    extraTime: "+4 mins",
    logoBg: "#7F1D1D",
    logoTextColor: "#FFFFFF",
    logoLabel: "CB",
    items: [
      {
        id: "route-cold-coffee",
        name: "Cold Coffee",
        price: 79,
        isVeg: true,
        restaurant: "Cafe Brew House",
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-brownie",
        name: "Chocolate Brownie",
        price: 59,
        isVeg: true,
        restaurant: "Cafe Brew House",
        image:
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-fries",
        name: "French Fries",
        price: 69,
        isVeg: true,
        restaurant: "Cafe Brew House",
        image:
          "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=240&q=80",
      },
    ],
  },
  {
    id: "the-snack-spot",
    name: "The Snack Spot",
    cuisines: "Snacks • Sandwich • Rolls",
    rating: "4.4",
    reviews: "(2.8K+)",
    distance: "+1.8 km",
    extraTime: "+5 mins",
    logoBg: "#FACC15",
    logoTextColor: "#111827",
    logoLabel: "SS",
    items: [
      {
        id: "route-veg-sandwich",
        name: "Veg Sandwich",
        price: 89,
        isVeg: true,
        restaurant: "The Snack Spot",
        image:
          "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-paneer-roll",
        name: "Paneer Roll",
        price: 99,
        isVeg: true,
        restaurant: "The Snack Spot",
        image:
          "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-masala-fries",
        name: "Masala Fries",
        price: 69,
        isVeg: true,
        restaurant: "The Snack Spot",
        image:
          "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=240&q=80",
      },
    ],
  },
  {
    id: "fresh-bites",
    name: "Fresh Bites",
    cuisines: "Juices • Bowls • Healthy",
    rating: "4.6",
    reviews: "(3.1K+)",
    distance: "+2.0 km",
    extraTime: "+6 mins",
    logoBg: "#166534",
    logoTextColor: "#FFFFFF",
    logoLabel: "FB",
    items: [
      {
        id: "route-mango-juice",
        name: "Mango Juice",
        price: 118,
        isVeg: true,
        restaurant: "Fresh Bites",
        image:
          "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-fruit-bowl",
        name: "Fruit Bowl",
        price: 129,
        isVeg: true,
        restaurant: "Fresh Bites",
        image:
          "https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-gulab-jamun",
        name: "Gulab Jamun",
        price: 39,
        isVeg: true,
        restaurant: "Fresh Bites",
        image:
          "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=240&q=80",
      },
    ],
  },
];

const MEAL_TABS = ["Same Restaurant", "On Your Route"] as const;

export default function SwiggyCartPage({
  restaurantName,
  items,
  isMessPlan = false,
  onBack,
  onChangeQty,
  onAddSmartItem,
  onProceedToPay,
}: SwiggyCartPageProps) {
  const [mealTab, setMealTab] =
    useState<(typeof MEAL_TABS)[number]>("Same Restaurant");
  const [deliveryTab, setDeliveryTab] = useState<"delivery" | "tip">("delivery");
  const [deliveryType, setDeliveryType] = useState<
    "express" | "standard" | "eco"
  >("standard");
  const [tipAmount, setTipAmount] = useState(0);
  const [cutleryNeeded, setCutleryNeeded] = useState(false);
  const [showCookingInput, setShowCookingInput] = useState(false);
  const [cookingNote, setCookingNote] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [billExpanded, setBillExpanded] = useState(false);

  // Close the cart automatically whenever all items are removed
  useEffect(() => {
    if (items.length === 0) {
      onBack();
    }
  }, [items.length, onBack]);

  if (items.length === 0) {
    return null;
  }

  const isMessOrder =
    isMessPlan ||
    items.some(
      (item) =>
        String(item.id).startsWith("mess-") ||
        item.restaurant?.toLowerCase().includes("smart mess") ||
        item.name?.toLowerCase().includes("mess plan"),
    );

  const itemTotal = items.reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 1),
    0,
  );
  const hasItems = items.length > 0 && itemTotal > 0;
  const deliveryFee = hasItems && deliveryType === "express" ? 24 : 0;
  const couponDiscount = hasItems && couponApplied ? 40 : 0;
  const gstAndCharges = hasItems
    ? Math.max(10, Math.round(itemTotal * 0.05))
    : 0;
  const toPay = hasItems
    ? Math.max(
        0,
        itemTotal + deliveryFee + gstAndCharges + tipAmount - couponDiscount,
      )
    : 0;

  const getItemQty = (id: string) =>
    items.find((item) => item.id === id)?.quantity ?? 0;

  return (
    <div className="min-h-screen bg-[#F1F2F6] text-[#02060C] flex flex-col pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-black/5">
        <div className="max-w-[780px] mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back"
              className="w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center transition cursor-pointer shrink-0"
            >
              <svg
                className="w-5 h-5 text-[#282C3F]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-[#686B78] truncate">
                {restaurantName}
              </div>
              <div className="flex items-center gap-1.5 text-[13.5px] font-bold text-[#02060C] truncate">
                <span>🏠</span>
                <span>Home</span>
                <span className="text-[#9CA3AF] font-normal">|</span>
                <span className="font-medium text-[#686B78] truncate">
                  Indiranagar, Bengaluru
                </span>
                <span className="text-[#686B78] text-xs">⌄</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="More options"
            className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center text-[#3D4152] cursor-pointer"
          >
            ⋮
          </button>
        </div>
      </header>

      {/* Main Scrollable Cart Body */}
      <main className="flex-1 max-w-[780px] w-full mx-auto px-4 py-4 space-y-4">
        {/* 1. Cart Items Card */}
        <section className="bg-white rounded-2xl p-4 sm:p-5 shadow-2xs border border-black/5 space-y-4">
          <div className="space-y-4">
            {items.map((item) => {
              const qty = item.quantity ?? 1;
              return (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="mt-1 w-4 h-4 rounded-xs border border-[#1BA672] flex items-center justify-center shrink-0">
                      <span className="w-2 h-2 rounded-full bg-[#1BA672]" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[15px] font-bold text-[#02060C] leading-snug">
                        {item.name}
                      </div>
                      <div className="text-[12px] font-medium text-[#686B78] mt-0.5">
                        {item.restaurant} · Customize ⌄
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 shrink-0">
                    <div className="flex items-center gap-3 px-2.5 py-1 rounded-xl border border-black/15 bg-white shadow-2xs text-[13.5px] font-extrabold">
                      <button
                        type="button"
                        onClick={() => onChangeQty(item.id, -1)}
                        style={{ color: "#1BA672" }}
                        className="cursor-pointer px-0.5"
                      >
                        −
                      </button>
                      <span className="text-[#02060C]">{qty}</span>
                      <button
                        type="button"
                        onClick={() => onChangeQty(item.id, 1)}
                        style={{ color: "#1BA672" }}
                        className="cursor-pointer px-0.5"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-[14.5px] font-bold text-[#02060C] w-14 text-right">
                      ₹{item.price * qty}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Chips Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onBack}
              className="px-3.5 py-2 rounded-xl border border-black/15 text-[12.5px] font-semibold text-[#282C3F] hover:bg-black/5 transition cursor-pointer"
            >
              + Add Items
            </button>
            <button
              type="button"
              onClick={() => setShowCookingInput((prev) => !prev)}
              className="px-3.5 py-2 rounded-xl border border-black/15 text-[12.5px] font-semibold text-[#282C3F] hover:bg-black/5 transition cursor-pointer"
            >
              ✎ {cookingNote ? "Cooking request added" : "Cooking requests"}
            </button>
            <label className="px-3.5 py-2 rounded-xl border border-black/15 text-[12.5px] font-semibold text-[#282C3F] hover:bg-black/5 transition cursor-pointer flex items-center gap-2">
              <input
                type="checkbox"
                checked={cutleryNeeded}
                onChange={(e) => setCutleryNeeded(e.target.checked)}
                className="accent-[#1BA672] w-4 h-4 cursor-pointer"
              />
              <span>Cutlery Needed</span>
            </label>
          </div>

          {showCookingInput && (
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={cookingNote}
                onChange={(e) => setCookingNote(e.target.value)}
                placeholder="e.g. Make it less spicy, extra ketchup"
                className="flex-1 text-[13px] px-3 py-2 rounded-xl border border-black/15 outline-none focus:border-[#1BA672]"
              />
              <button
                type="button"
                onClick={() => setShowCookingInput(false)}
                className="px-4 py-2 rounded-xl text-[12.5px] font-bold cursor-pointer"
                style={{ backgroundColor: "#1BA672", color: "#FFFFFF" }}
              >
                Save
              </button>
            </div>
          )}
        </section>

        {/* 2. COMPLETE YOUR MEAL / SMART ADD-ONS (Hidden for Mess Plan orders) */}
        {!isMessOrder && (
          <section className="bg-white rounded-2xl p-4 sm:p-5 shadow-2xs border border-black/5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[12px] font-extrabold tracking-[0.12em] text-[#686B78] uppercase">
                COMPLETE YOUR MEAL · SMART ADD-ONS
              </h2>
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                style={{ backgroundColor: "#E6F8F1", color: "#138A5B" }}
              >
                ₹0 extra delivery fee
              </span>
            </div>

            {/* 2-Option Segmented Pill Tabs */}
            <div className="grid grid-cols-2 bg-[#F4F5F7] p-1 rounded-full gap-1">
              {MEAL_TABS.map((tab) => {
                const active = mealTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setMealTab(tab)}
                    className="py-2.5 px-3 rounded-full text-[13.5px] font-bold transition cursor-pointer flex items-center justify-center gap-2"
                    style={
                      active
                        ? { backgroundColor: "#02060C", color: "#FFFFFF" }
                        : { backgroundColor: "transparent", color: "#282C3F" }
                    }
                  >
                    <span>{tab}</span>
                    {tab === "On Your Route" && (
                      <span
                        className="px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase tracking-wider leading-none shadow-2xs"
                        style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                      >
                        NEW
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Option 1: Same Restaurant */}
            {mealTab === "Same Restaurant" ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {SAME_RESTAURANT_ITEMS.map((addon) => {
                  const qty = getItemQty(addon.id);
                  return (
                    <div key={addon.id} className="flex flex-col">
                      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#F4F5F7]">
                        <img
                          src={addon.image}
                          alt={addon.name}
                          className="w-full h-full object-cover"
                        />
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() =>
                              onAddSmartItem({
                                id: addon.id,
                                name: addon.name,
                                restaurant: restaurantName,
                                price: addon.price,
                                image: addon.image,
                                quantity: 1,
                              })
                            }
                            aria-label={`Add ${addon.name}`}
                            className="absolute top-2 right-2 w-8 h-8 rounded-xl bg-white shadow-md border border-black/10 flex items-center justify-center hover:scale-105 transition cursor-pointer"
                            style={{ backgroundColor: "#FFFFFF", color: "#1BA672" }}
                          >
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.8"
                              strokeLinecap="round"
                            >
                              <line x1="12" y1="5" x2="12" y2="19" />
                              <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                          </button>
                        ) : (
                          <div
                            className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-1 rounded-xl shadow-md border border-black/10 text-[12px] font-extrabold"
                            style={{ backgroundColor: "#FFFFFF", color: "#1BA672" }}
                          >
                            <button
                              type="button"
                              onClick={() => onChangeQty(addon.id, -1)}
                              className="cursor-pointer px-0.5 leading-none"
                            >
                              −
                            </button>
                            <span className="text-[#02060C]">{qty}</span>
                            <button
                              type="button"
                              onClick={() => onChangeQty(addon.id, 1)}
                              className="cursor-pointer px-0.5 leading-none"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="mt-2 flex items-start gap-1.5">
                        <span className="mt-0.5 w-3.5 h-3.5 rounded-xs border border-[#1BA672] flex items-center justify-center shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1BA672]" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[13px] font-semibold text-[#02060C] leading-snug line-clamp-2">
                            {addon.name}
                          </div>
                          <div className="text-[13.5px] font-extrabold text-[#282C3F] mt-1">
                            ₹{addon.price}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Option 2: On Your Route */
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "#FFF1EB", color: "#FF5200" }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <div className="text-[14px] font-bold text-[#02060C]">
                      Restaurants on your route
                    </div>
                    <div className="text-[12px] text-[#686B78]">
                      Add items from nearby spots along your delivery path with ₹0 extra delivery fee.
                    </div>
                  </div>
                </div>

                {ROUTE_RESTAURANTS.map((rest) => (
                  <div
                    key={rest.id}
                    className="rounded-xl border border-black/8 bg-[#FAFAFC] p-3.5 space-y-3"
                  >
                    {/* Restaurant Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-[13px] font-extrabold shrink-0"
                          style={{
                            backgroundColor: rest.logoBg,
                            color: rest.logoTextColor,
                          }}
                        >
                          {rest.logoLabel}
                        </div>
                        <div>
                          <div className="text-[14px] font-bold text-[#02060C]">
                            {rest.name}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#686B78] mt-0.5">
                            <span
                              className="px-1.5 py-0.5 rounded text-[10.5px] font-bold"
                              style={{
                                backgroundColor: "#1BA672",
                                color: "#FFFFFF",
                              }}
                            >
                              ★ {rest.rating}
                            </span>
                            <span>{rest.reviews}</span>
                            <span>• {rest.cuisines}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                          style={{ backgroundColor: "#E6F8F1", color: "#138A5B" }}
                        >
                          On your route
                        </span>
                        <span className="text-[11px] font-semibold text-[#686B78]">
                          {rest.distance} | {rest.extraTime}
                        </span>
                      </div>
                    </div>

                    {/* Restaurant Items */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {rest.items.map((item) => {
                        const qty = getItemQty(item.id);
                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-black/8 bg-white p-2"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-12 h-12 rounded-lg object-cover shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="text-[12.5px] font-semibold text-[#02060C] truncate">
                                  {item.name}
                                </div>
                                <div className="text-[12.5px] font-extrabold text-[#282C3F]">
                                  ₹{item.price}
                                </div>
                              </div>
                            </div>

                            {qty === 0 ? (
                              <button
                                type="button"
                                onClick={() =>
                                  onAddSmartItem({
                                    id: item.id,
                                    name: item.name,
                                    restaurant: rest.name,
                                    price: item.price,
                                    image: item.image,
                                    quantity: 1,
                                  })
                                }
                                className="shrink-0 px-2.5 py-1 rounded-lg border text-[12px] font-bold cursor-pointer transition hover:opacity-90"
                                style={{
                                  borderColor: "#FF5200",
                                  backgroundColor: "#FFF5EE",
                                  color: "#FF5200",
                                }}
                              >
                                + Add
                              </button>
                            ) : (
                              <div
                                className="shrink-0 flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[12px] font-extrabold"
                                style={{
                                  borderColor: "#1BA672",
                                  backgroundColor: "#E6F8F1",
                                  color: "#1BA672",
                                }}
                              >
                                <button
                                  type="button"
                                  onClick={() => onChangeQty(item.id, -1)}
                                  className="cursor-pointer"
                                >
                                  −
                                </button>
                                <span className="text-[#02060C]">{qty}</span>
                                <button
                                  type="button"
                                  onClick={() => onChangeQty(item.id, 1)}
                                  className="cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 3. SAVINGS CORNER */}
        <section className="bg-white rounded-2xl p-4 sm:p-5 shadow-2xs border border-black/5">
          <div className="text-[12px] font-extrabold tracking-[0.12em] text-[#686B78] uppercase mb-3">
            SAVINGS CORNER
          </div>
          <button
            type="button"
            onClick={() => setCouponApplied((prev) => !prev)}
            className="w-full flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[13px]"
                style={{ backgroundColor: "#FF5200" }}
              >
                %
              </span>
              <div className="text-left">
                <div className="text-[14.5px] font-bold text-[#02060C]">
                  {couponApplied
                    ? "SWIGGY40 Applied (₹40 saved)"
                    : "Apply Coupon"}
                </div>
                {couponApplied && (
                  <div className="text-[12px] font-semibold text-[#1BA672]">
                    Tap to remove coupon
                  </div>
                )}
              </div>
            </div>
            <span className="text-[#3D4152] text-lg font-bold">›</span>
          </button>
        </section>

        {/* 4. Delivery Type / Tip Card */}
        <section className="bg-white rounded-2xl p-4 sm:p-5 shadow-2xs border border-black/5 space-y-4">
          <div className="grid grid-cols-2 bg-[#F4F5F7] p-1 rounded-full gap-1">
            <button
              type="button"
              onClick={() => setDeliveryTab("delivery")}
              className="py-2 rounded-full text-[13.5px] font-bold transition cursor-pointer"
              style={
                deliveryTab === "delivery"
                  ? { backgroundColor: "#02060C", color: "#FFFFFF" }
                  : { backgroundColor: "transparent", color: "#282C3F" }
              }
            >
              Delivery Type
            </button>
            <button
              type="button"
              onClick={() => setDeliveryTab("tip")}
              className="py-2 rounded-full text-[13.5px] font-bold transition cursor-pointer"
              style={
                deliveryTab === "tip"
                  ? { backgroundColor: "#02060C", color: "#FFFFFF" }
                  : { backgroundColor: "transparent", color: "#282C3F" }
              }
            >
              Tip
            </button>
          </div>

          {deliveryTab === "delivery" ? (
            <div className="divide-y divide-black/10">
              {/* Express */}
              <label className="py-3.5 flex items-start justify-between gap-3 cursor-pointer">
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="deliveryType"
                    checked={deliveryType === "express"}
                    onChange={() => setDeliveryType("express")}
                    className="mt-1 accent-[#FF5200] w-4 h-4 cursor-pointer"
                  />
                  <div>
                    <div
                      className="text-[14.5px] font-bold"
                      style={{
                        color:
                          deliveryType === "express" ? "#FF5200" : "#02060C",
                      }}
                    >
                      Express ⚡{" "}
                      <span className="text-[#9CA3AF] line-through font-medium ml-1">
                        ₹29
                      </span>{" "}
                      <span>₹24</span>
                    </div>
                    <div className="text-[12.5px] text-[#686B78] mt-0.5">
                      Fastest delivery, directly to you!
                    </div>
                  </div>
                </div>
                <span
                  className="text-[13.5px] font-bold shrink-0"
                  style={{
                    color: deliveryType === "express" ? "#FF5200" : "#02060C",
                  }}
                >
                  25-30 mins
                </span>
              </label>

              {/* Standard */}
              <label className="py-3.5 flex items-start justify-between gap-3 cursor-pointer">
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="deliveryType"
                    checked={deliveryType === "standard"}
                    onChange={() => setDeliveryType("standard")}
                    className="mt-1 accent-[#FF5200] w-4 h-4 cursor-pointer"
                  />
                  <div>
                    <div
                      className="text-[14.5px] font-bold"
                      style={{
                        color:
                          deliveryType === "standard" ? "#FF5200" : "#02060C",
                      }}
                    >
                      Standard
                    </div>
                    <div className="text-[12.5px] text-[#686B78] mt-0.5">
                      Minimal order grouping
                    </div>
                  </div>
                </div>
                <span
                  className="text-[13.5px] font-bold shrink-0"
                  style={{
                    color: deliveryType === "standard" ? "#FF5200" : "#02060C",
                  }}
                >
                  35-40 mins
                </span>
              </label>

              {/* Eco Saver */}
              <label className="py-3.5 flex items-start justify-between gap-3 cursor-pointer">
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="deliveryType"
                    checked={deliveryType === "eco"}
                    onChange={() => setDeliveryType("eco")}
                    className="mt-1 accent-[#FF5200] w-4 h-4 cursor-pointer"
                  />
                  <div>
                    <div
                      className="text-[14.5px] font-bold"
                      style={{
                        color: deliveryType === "eco" ? "#FF5200" : "#02060C",
                      }}
                    >
                      Eco Saver
                    </div>
                    <div className="text-[12.5px] text-[#686B78] mt-0.5">
                      Lesser CO2 by order grouping
                    </div>
                  </div>
                </div>
                <span
                  className="text-[13.5px] font-bold shrink-0"
                  style={{
                    color: deliveryType === "eco" ? "#FF5200" : "#02060C",
                  }}
                >
                  40-50 mins
                </span>
              </label>
            </div>
          ) : (
            <div className="py-2 space-y-3">
              <p className="text-[13px] text-[#686B78]">
                Thank your delivery partner by leaving them a tip. 100% goes to
                them.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[0, 20, 30, 50].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setTipAmount(amt)}
                    className="px-4 py-2 rounded-xl border text-[13px] font-bold transition cursor-pointer"
                    style={
                      tipAmount === amt
                        ? {
                            borderColor: "#FF5200",
                            backgroundColor: "#FFF5EE",
                            color: "#FF5200",
                          }
                        : {
                            borderColor: "rgba(0,0,0,0.12)",
                            color: "#282C3F",
                          }
                    }
                  >
                    {amt === 0 ? "No Tip" : `₹${amt}`}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 5. To Pay Summary Card */}
        <section className="bg-white rounded-2xl p-4 sm:p-5 shadow-2xs border border-black/5">
          <button
            type="button"
            onClick={() => setBillExpanded((prev) => !prev)}
            className="w-full flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[14px]"
                style={{ backgroundColor: "#1BA672" }}
              >
                🧾
              </span>
              <div className="text-left">
                <div className="text-[15.5px] font-extrabold text-[#02060C]">
                  To Pay ₹{toPay}
                </div>
                <div className="text-[12.5px] font-semibold text-[#1BA672]">
                  Incl. all taxes &amp; charges
                </div>
              </div>
            </div>
            <svg
              className={`w-5 h-5 text-[#3D4152] transition-transform ${
                billExpanded ? "rotate-180" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {billExpanded && (
            <div className="mt-4 pt-3.5 border-t border-black/10 space-y-2 text-[13.5px] text-[#3D4152]">
              <div className="flex justify-between">
                <span>Item Total</span>
                <span className="font-semibold">₹{itemTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-semibold text-[#1BA672]">
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#1BA672]">
                  <span>Coupon Discount (SWIGGY40)</span>
                  <span className="font-semibold">−₹{couponDiscount}</span>
                </div>
              )}
              {tipAmount > 0 && (
                <div className="flex justify-between">
                  <span>Delivery Tip</span>
                  <span className="font-semibold">₹{tipAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>GST &amp; Restaurant Charges</span>
                <span className="font-semibold">₹{gstAndCharges}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-black/10 text-[15px] font-extrabold text-[#02060C]">
                <span>Total To Pay</span>
                <span>₹{toPay}</span>
              </div>
            </div>
          )}
        </section>

        {/* Cancellation Policy */}
        <div className="px-1 pt-1 text-[12px] text-[#9CA3AF] leading-relaxed">
          <div className="font-bold">Cancellation policy:</div>
          <div>
            Please double-check your order and address details. Orders are
            non-refundable once placed.
          </div>
        </div>
      </main>

      {/* Sticky Bottom Payment Bar */}
      <footer className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-black/10 shadow-[0_-6px_24px_rgba(2,6,12,0.08)]">
        <div className="max-w-[780px] mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setBillExpanded(true)}
            className="text-left cursor-pointer"
          >
            <div className="text-[19px] font-extrabold text-[#02060C] leading-tight">
              ₹{toPay}
            </div>
            <div
              className="text-[12.5px] font-bold"
              style={{ color: "#1BA672" }}
            >
              View Detailed Bill
            </div>
          </button>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => onProceedToPay(items, toPay)}
            className="flex-1 max-w-[360px] py-3.5 px-6 rounded-xl text-[15.5px] font-extrabold shadow-sm hover:opacity-95 disabled:opacity-50 transition cursor-pointer"
            style={{ backgroundColor: "#1BA672", color: "#FFFFFF" }}
          >
            Proceed to Pay
          </button>
        </div>
      </footer>
    </div>
  );
}