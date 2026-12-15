"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { TrackedOrderItem } from "./OrderTracking";

export type MessPlanType = "order-today" | "weekly" | "monthly";
export type MealSlot = "Breakfast" | "Lunch" | "Dinner";

interface SavedMessPlan {
  planType: MessPlanType;
  startDate: string; // YYYY-MM-DD
  validUntil?: string; // YYYY-MM-DD (inclusive end date for weekly/monthly)
  renewalDate?: string; // YYYY-MM-DD (date when renewal popup re-appears)
  budget: number;
  dailyBudget: number;
  spent: number;
  // Order Today advance-booking fields
  deliveryDate: string;
  deliveryTime: string;
  mealSlot: MealSlot;
  address: string;
}

interface MessMeal {
  id: string;
  name: string;
  restaurant: string;
  subtitle: string;
  price: number;
  isVeg: boolean;
  slots: MealSlot[];
  fastDelivery: boolean;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  availableFrom: string;
  image: string;
}

interface SmartMessPageProps {
  onBack: () => void;
  onProceedWithMeal: (meal: TrackedOrderItem) => void;
}

const STORAGE_KEY = "swiggy_smart_mess_plan_v1";

const MESS_MEALS: MessMeal[] = [
  {
    id: "mess-student-mini-thali",
    name: "Student Mini Thali",
    restaurant: "Annapurna Mess Kitchen",
    subtitle: "Same restaurant partner",
    price: 79,
    isVeg: true,
    slots: ["Lunch", "Dinner"],
    fastDelivery: true,
    badge: "★ Best Value",
    badgeBg: "#FFF0E6",
    badgeColor: "#FF5200",
    availableFrom: "11:30 AM – 10:00 PM",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mess-budget-veg-combo",
    name: "Budget Veg Combo",
    restaurant: "Campus Tiffin House",
    subtitle: "Mess Special",
    price: 69,
    isVeg: true,
    slots: ["Lunch", "Dinner"],
    fastDelivery: true,
    badge: "Under Budget",
    badgeBg: "#E6F8F1",
    badgeColor: "#138A5B",
    availableFrom: "12:00 PM – 09:30 PM",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mess-chicken-rice-bowl",
    name: "Chicken Rice Bowl",
    restaurant: "Hostel Spice Hub",
    subtitle: "Popular with students",
    price: 99,
    isVeg: false,
    slots: ["Lunch", "Dinner"],
    fastDelivery: true,
    badge: "Popular",
    badgeBg: "#FFF0E6",
    badgeColor: "#EA580C",
    availableFrom: "12:00 PM – 10:30 PM",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mess-paneer-roti-meal",
    name: "Paneer Roti Meal",
    restaurant: "Ghar Ka Khana Mess",
    subtitle: "Weekly plan eligible",
    price: 89,
    isVeg: true,
    slots: ["Lunch", "Dinner"],
    fastDelivery: false,
    badge: "Weekly Plan",
    badgeBg: "#EEF2FF",
    badgeColor: "#4338CA",
    availableFrom: "12:00 PM – 10:00 PM",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mess-poha-chai",
    name: "Indori Poha & Masala Chai",
    restaurant: "Morning Bell Kitchen",
    subtitle: "Early morning slot",
    price: 49,
    isVeg: true,
    slots: ["Breakfast"],
    fastDelivery: true,
    badge: "Under Budget",
    badgeBg: "#E6F8F1",
    badgeColor: "#138A5B",
    availableFrom: "06:30 AM – 11:00 AM",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mess-aloo-paratha",
    name: "2 Aloo Paratha & Curd",
    restaurant: "Punjabi Dhaba Mess",
    subtitle: "Hot breakfast combo",
    price: 65,
    isVeg: true,
    slots: ["Breakfast"],
    fastDelivery: true,
    badge: "★ Best Value",
    badgeBg: "#FFF0E6",
    badgeColor: "#FF5200",
    availableFrom: "06:30 AM – 11:30 AM",
    image:
      "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mess-masala-dosa",
    name: "Crispy Masala Dosa",
    restaurant: "Udupi Student Cafe",
    subtitle: "Fresh sambar & chutney",
    price: 75,
    isVeg: true,
    slots: ["Breakfast", "Dinner"],
    fastDelivery: true,
    badge: "Popular",
    badgeBg: "#FFF0E6",
    badgeColor: "#EA580C",
    availableFrom: "06:30 AM – 10:00 PM",
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mess-egg-bhurji-toast",
    name: "Egg Bhurji & 4 Toast",
    restaurant: "Campus Protein Kitchen",
    subtitle: "High-protein morning meal",
    price: 85,
    isVeg: false,
    slots: ["Breakfast"],
    fastDelivery: true,
    badge: "High Protein",
    badgeBg: "#FEF3C7",
    badgeColor: "#B45309",
    availableFrom: "06:30 AM – 11:00 AM",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=400&q=80",
  },
];

const DELIVERY_TIME_SLOTS = [
  "07:00 AM",
  "08:00 AM",
  "09:00 AM",
  "12:30 PM",
  "01:30 PM",
  "07:30 PM",
  "08:30 PM",
];

function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function addDays(iso: string, days: number): string {
  const d = parseISODate(iso);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

function addOneMonth(iso: string): string {
  const d = parseISODate(iso);
  const targetDay = d.getDate();
  d.setMonth(d.getMonth() + 1);
  // Clamp end-of-month overflow (e.g. Jan 31 -> Feb 28/29)
  if (d.getDate() < targetDay) {
    d.setDate(0);
  }
  return toISODate(d);
}

function formatReadableDate(iso: string): string {
  const d = parseISODate(iso);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function SmartMessPage({
  onBack,
  onProceedWithMeal,
}: SmartMessPageProps) {
  const todayISO = useMemo(() => toISODate(new Date()), []);
  const tomorrowISO = useMemo(() => addDays(todayISO, 1), [todayISO]);

  // Active persisted plan
  const [activePlan, setActivePlan] = useState<SavedMessPlan | null>(null);
  const [showPlanModal, setShowPlanModal] = useState(true);
  const [renewalReason, setRenewalReason] = useState<string | null>(null);

  // Modal draft state
  const [draftPlanType, setDraftPlanType] =
    useState<MessPlanType>("order-today");
  const [draftStartDate, setDraftStartDate] = useState(todayISO);
  const [draftDeliveryDate, setDraftDeliveryDate] = useState(tomorrowISO);
  const [draftDeliveryTime, setDraftDeliveryTime] = useState("07:00 AM");
  const [draftMealSlot, setDraftMealSlot] = useState<MealSlot>("Breakfast");
  const [draftBudget, setDraftBudget] = useState(100);
  const [draftAddress, setDraftAddress] = useState(
    "Hostel Block B, Amity University Chhattisgarh",
  );

  // Page filters & selected meal
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [selectedMealId, setSelectedMealId] = useState<string>(
    MESS_MEALS[0].id,
  );

  // Check saved plan & renewal expiration on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setShowPlanModal(true);
        return;
      }
      const parsed: SavedMessPlan = JSON.parse(raw);

      // Weekly & Monthly auto-expire on renewalDate; Order Today never triggers recurring renewal
      if (
        (parsed.planType === "monthly" || parsed.planType === "weekly") &&
        parsed.renewalDate &&
        todayISO >= parsed.renewalDate
      ) {
        setActivePlan(parsed);
        setDraftPlanType(parsed.planType);
        setDraftStartDate(todayISO);
        setDraftBudget(parsed.budget);
        setRenewalReason(
          `Your ${parsed.planType === "monthly" ? "Monthly" : "Weekly"} Plan ended on ${formatReadableDate(parsed.validUntil ?? parsed.renewalDate)}. Renew or switch plans below.`,
        );
        setShowPlanModal(true);
      } else {
        setActivePlan(parsed);
        setDraftPlanType(parsed.planType);
        setDraftBudget(parsed.budget);
        setDraftDeliveryDate(parsed.deliveryDate || tomorrowISO);
        setDraftDeliveryTime(parsed.deliveryTime || "07:00 AM");
        setDraftMealSlot(parsed.mealSlot || "Lunch");
        setDraftAddress(
          parsed.address || "Hostel Block B, Amity University Chhattisgarh",
        );
        setShowPlanModal(false);
      }
    } catch {
      setShowPlanModal(true);
    }
  }, [todayISO, tomorrowISO]);

  // Adjust sensible default budget when toggling plan type in modal
  const handleSelectDraftPlan = (type: MessPlanType) => {
    setDraftPlanType(type);
    if (type === "order-today") {
      setDraftBudget(100);
    } else if (type === "weekly") {
      setDraftBudget(750);
    } else {
      setDraftBudget(3000);
    }
  };

  // Preview validity dates inside modal
  const previewRenewalDate =
    draftPlanType === "monthly"
      ? addOneMonth(draftStartDate)
      : draftPlanType === "weekly"
        ? addDays(draftStartDate, 7)
        : undefined;

  const previewValidUntil = previewRenewalDate
    ? addDays(previewRenewalDate, -1)
    : undefined;

  const handleConfirmPlan = () => {
    const cleanBudget = Math.max(40, Number(draftBudget) || 100);
    const dailyBudget =
      draftPlanType === "monthly"
        ? Math.round(cleanBudget / 30)
        : draftPlanType === "weekly"
          ? Math.round(cleanBudget / 7)
          : cleanBudget;

    const nextPlan: SavedMessPlan = {
      planType: draftPlanType,
      startDate: draftStartDate,
      validUntil: previewValidUntil,
      renewalDate: previewRenewalDate,
      budget: cleanBudget,
      dailyBudget,
      spent:
        draftPlanType === "monthly"
          ? Math.round(cleanBudget * 0.42)
          : draftPlanType === "weekly"
            ? Math.round(cleanBudget * 0.28)
            : 0,
      deliveryDate: draftDeliveryDate,
      deliveryTime: draftDeliveryTime,
      mealSlot: draftMealSlot,
      address:
        draftAddress.trim() || "Hostel Block B, Amity University Chhattisgarh",
    };

    setActivePlan(nextPlan);
    setRenewalReason(null);
    setShowPlanModal(false);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPlan));
    } catch {
      // Ignore storage quota errors
    }

    // Auto-pick a matching meal for the chosen slot & budget
    const firstMatch = MESS_MEALS.find((m) =>
      draftPlanType === "order-today"
        ? m.slots.includes(draftMealSlot) && m.price <= cleanBudget
        : m.price <= dailyBudget + 20,
    );
    if (firstMatch) setSelectedMealId(firstMatch.id);
  };

  const openPlanSelector = (preselect?: MessPlanType) => {
    if (preselect) handleSelectDraftPlan(preselect);
    setRenewalReason(null);
    setShowPlanModal(true);
  };

  // Filter recommended meals based on active plan + quick filter chips
  const filteredMeals = useMemo(() => {
    return MESS_MEALS.filter((meal) => {
      if (activePlan?.planType === "order-today") {
        if (!meal.slots.includes(activePlan.mealSlot)) return false;
        if (meal.price > activePlan.budget) return false;
      }
      if (selectedFilter === "Under ₹70") return meal.price <= 70;
      if (selectedFilter === "Under ₹100") return meal.price <= 100;
      if (selectedFilter === "Veg") return meal.isVeg;
      if (selectedFilter === "Non-Veg") return !meal.isVeg;
      if (selectedFilter === "Breakfast")
        return meal.slots.includes("Breakfast");
      if (selectedFilter === "Dinner") return meal.slots.includes("Dinner");
      if (selectedFilter === "Fast Delivery") return meal.fastDelivery;
      return true;
    });
  }, [activePlan, selectedFilter]);

  const selectedMeal =
    MESS_MEALS.find((m) => m.id === selectedMealId) ??
    filteredMeals[0] ??
    MESS_MEALS[0];

  const currentDailyBudget = activePlan?.dailyBudget ?? 90;
  const totalBudget = activePlan?.budget ?? 3000;
  const spentAmount = activePlan?.spent ?? 1260;
  const remainingBudget = Math.max(0, totalBudget - spentAmount);
  const usedPercent = Math.min(
    100,
    Math.round((spentAmount / Math.max(1, totalBudget)) * 100),
  );
  const addOnBudgetLeft = Math.max(0, currentDailyBudget - selectedMeal.price);

  const filterChips = [
    "All",
    "Under ₹70",
    "Under ₹100",
    "Veg",
    "Non-Veg",
    "Breakfast",
    "Dinner",
    "Fast Delivery",
  ];

  return (
    <div className="relative min-h-screen bg-[#F5F6F8] text-[#02060C] flex flex-col">
      {/* Main Page Content — blurred when plan selection modal is active */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          showPlanModal ? "blur-md pointer-events-none select-none" : ""
        }`}
      >
        {/* Top Swiggy Navbar */}
        <header className="sticky top-0 z-30 bg-white border-b border-black/5">
          <div className="max-w-[1280px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center shadow-xs"
                style={{ backgroundColor: "#FF5200" }}
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
              </span>
              <span className="text-[22px] font-extrabold tracking-tight text-[#FF5200]">
                Swiggy
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-2 text-[14px] font-semibold text-[#3D4152]">
              <button
                type="button"
                onClick={onBack}
                className="px-3.5 py-2 rounded-xl hover:bg-black/5 transition cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-3.5 py-2 rounded-xl hover:bg-black/5 transition cursor-pointer"
              >
                Search
              </button>
              <span
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold"
                style={{ backgroundColor: "#FFF0E6", color: "#FF5200" }}
              >
                <span>Smart Mess</span>
                <span
                  className="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider leading-none"
                  style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                >
                  NEW
                </span>
              </span>
              <button
                type="button"
                onClick={onBack}
                className="px-3.5 py-2 rounded-xl hover:bg-black/5 transition cursor-pointer"
              >
                Instamart
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-3.5 py-2 rounded-xl hover:bg-black/5 transition cursor-pointer"
              >
                Dineout
              </button>
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => openPlanSelector()}
                className="px-3.5 py-1.5 rounded-full border border-[#FF5200]/30 text-[12px] font-bold cursor-pointer hover:bg-[#FFF5EE] transition"
                style={{ color: "#FF5200" }}
              >
                Change Plan
              </button>
              <div className="w-9 h-9 rounded-full bg-[#E9EBF0] flex items-center justify-center text-[#3D4152]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT 8 COLS */}
            <div className="lg:col-span-8 space-y-5">
              {/* Smart Mess Hero Banner */}
              <section
                className="relative overflow-hidden rounded-2xl border border-black/5 p-5 sm:p-6 flex items-center justify-between gap-4"
                style={{
                  background:
                    "linear-gradient(135deg, #FFFDFB 0%, #FFF4EC 65%, #FFE7D6 100%)",
                }}
              >
                <div className="flex items-center gap-4 relative z-10">
                  {/* Tiffin Icon */}
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
                    style={{ backgroundColor: "#FF5200" }}
                  >
                    <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                      <rect
                        x="6"
                        y="16"
                        width="36"
                        height="22"
                        rx="6"
                        fill="#FFFFFF"
                      />
                      <rect
                        x="10"
                        y="20"
                        width="13"
                        height="14"
                        rx="3"
                        fill="#FEF3C7"
                      />
                      <rect
                        x="25"
                        y="20"
                        width="13"
                        height="14"
                        rx="3"
                        fill="#FFEDD5"
                      />
                      <path
                        d="M17 16V12C17 9.8 18.8 8 21 8H27C29.2 8 31 9.8 31 12V16"
                        stroke="#FFFFFF"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div>
                    <h1 className="text-[26px] sm:text-[30px] font-black tracking-tight text-[#02060C] leading-tight">
                      Smart Mess
                    </h1>
                    <p className="text-[13.5px] font-medium text-[#5C6070] mt-0.5">
                      Affordable student meal plans from nearby restaurants
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#282C3F]">
                        <span>📍</span>
                        <span>
                          {activePlan?.address ||
                            "Amity University Chhattisgarh"}
                        </span>
                      </span>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold"
                        style={{ backgroundColor: "#FFE8D9", color: "#FF5200" }}
                      >
                        Student Mode
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Choose a Meal Plan + Budget / Schedule Row */}
              <section className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-white rounded-2xl border border-black/5 p-5 shadow-2xs">
                {/* Plan Switcher */}
                <div className="md:col-span-6 flex flex-col justify-between gap-3">
                  <div>
                    <h2 className="text-[15px] font-extrabold text-[#02060C]">
                      Choose a meal plan
                    </h2>
                    {activePlan && activePlan.planType !== "order-today" && (
                      <p className="text-[11.5px] font-semibold text-[#1BA672] mt-0.5">
                        Active: {formatReadableDate(activePlan.startDate)} –{" "}
                        {formatReadableDate(
                          activePlan.validUntil ?? activePlan.startDate,
                        )}
                      </p>
                    )}
                    {activePlan?.planType === "order-today" && (
                      <p className="text-[11.5px] font-semibold text-[#FF5200] mt-0.5">
                        One-time booking • No recurring renewal
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "order-today", label: "Order Today" },
                        { id: "weekly", label: "Weekly Plan" },
                        { id: "monthly", label: "Monthly Plan" },
                      ] as const
                    ).map((p) => {
                      const active =
                        (activePlan?.planType ?? "order-today") === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => openPlanSelector(p.id)}
                          className="px-2.5 py-2.5 rounded-xl border text-[12px] font-bold transition cursor-pointer text-center"
                          style={
                            active
                              ? {
                                  borderColor: "#FF5200",
                                  backgroundColor: "#FFF5EE",
                                  color: "#FF5200",
                                }
                              : {
                                  borderColor: "rgba(0,0,0,0.1)",
                                  backgroundColor: "#FFFFFF",
                                  color: "#282C3F",
                                }
                          }
                        >
                          {p.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget or Single-Day Schedule Card */}
                <div className="md:col-span-6 md:border-l md:border-black/10 md:pl-5 flex flex-col justify-between gap-2.5">
                  {activePlan?.planType === "order-today" ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-bold text-[#686B78]">
                          Scheduled Single-Day Meal
                        </span>
                        <button
                          type="button"
                          onClick={() => openPlanSelector("order-today")}
                          className="text-[12px] font-extrabold cursor-pointer"
                          style={{ color: "#FF5200" }}
                        >
                          Edit
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[12.5px]">
                        <div className="rounded-xl bg-[#F8F8FA] p-2.5">
                          <div className="text-[10.5px] font-semibold text-[#686B78]">
                            Date &amp; Time
                          </div>
                          <div className="font-extrabold text-[#02060C] mt-0.5">
                            {formatReadableDate(activePlan.deliveryDate)} ·{" "}
                            {activePlan.deliveryTime}
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#F8F8FA] p-2.5">
                          <div className="text-[10.5px] font-semibold text-[#686B78]">
                            Meal &amp; Budget
                          </div>
                          <div className="font-extrabold text-[#02060C] mt-0.5">
                            {activePlan.mealSlot} • Up to ₹{activePlan.budget}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <div className="text-[12.5px] font-bold text-[#3D4152]">
                            {activePlan?.planType === "weekly"
                              ? "My weekly budget"
                              : "My monthly budget"}
                          </div>
                          <div className="text-[24px] font-black text-[#02060C] leading-tight">
                            ₹{totalBudget}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-[12px]">
                          <div>
                            <div className="text-[#686B78]">Spent</div>
                            <div className="font-extrabold text-[#02060C]">
                              ₹{spentAmount}
                            </div>
                          </div>
                          <div>
                            <div className="text-[#686B78]">Remaining</div>
                            <div className="font-extrabold text-[#02060C]">
                              ₹{remainingBudget}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div className="flex-1 h-2.5 rounded-full bg-[#ECEEF2] overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${usedPercent}%`,
                              backgroundColor: "#FF5200",
                            }}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-[#686B78]">
                          {usedPercent}% used
                        </span>
                      </div>

                      <div
                        className="rounded-xl px-3 py-1.5 text-[12px] font-bold flex items-center justify-between"
                        style={{ backgroundColor: "#FFF2E8", color: "#B83B00" }}
                      >
                        <span>
                          Today&apos;s meal budget: ₹{currentDailyBudget}
                        </span>
                        {activePlan?.renewalDate && (
                          <span className="text-[11px] font-semibold">
                            Renews {formatReadableDate(activePlan.renewalDate)}
                          </span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </section>

              {/* Recommended for you + Filters */}
              <section className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[16px] font-extrabold text-[#02060C] mr-2">
                    Recommended for you
                  </h2>
                  {filterChips.map((chip) => {
                    const active = selectedFilter === chip;
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setSelectedFilter(chip)}
                        className="px-3 py-1.5 rounded-full border text-[12px] font-bold transition cursor-pointer"
                        style={
                          active
                            ? {
                                borderColor: "#FF5200",
                                backgroundColor: "#FFF0E6",
                                color: "#FF5200",
                              }
                            : {
                                borderColor: "rgba(0,0,0,0.1)",
                                backgroundColor: "#FFFFFF",
                                color: "#3D4152",
                              }
                        }
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>

                {filteredMeals.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                    {filteredMeals.map((meal) => {
                      const isSelected = selectedMeal.id === meal.id;
                      return (
                        <article
                          key={meal.id}
                          className={`rounded-2xl bg-white border p-3 flex flex-col justify-between shadow-2xs transition ${
                            isSelected
                              ? "border-[#FF5200] ring-2 ring-[#FF5200]/15"
                              : "border-black/8 hover:border-[#FF5200]/40"
                          }`}
                        >
                          <div>
                            <div className="relative h-32 w-full rounded-xl overflow-hidden bg-[#F4F5F7]">
                              <img
                                src={meal.image}
                                alt={meal.name}
                                className="w-full h-full object-cover"
                              />
                              <span
                                className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-extrabold shadow-xs"
                                style={{
                                  backgroundColor: meal.badgeBg,
                                  color: meal.badgeColor,
                                }}
                              >
                                {meal.badge}
                              </span>
                            </div>

                            <div className="mt-2.5 flex items-start gap-1.5">
                              <span
                                className="mt-0.5 w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0"
                                style={{
                                  borderColor: meal.isVeg
                                    ? "#1BA672"
                                    : "#E43B4F",
                                }}
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{
                                    backgroundColor: meal.isVeg
                                      ? "#1BA672"
                                      : "#E43B4F",
                                  }}
                                />
                              </span>
                              <div className="min-w-0">
                                <h3 className="text-[13.5px] font-extrabold text-[#02060C] leading-snug truncate">
                                  {meal.name}
                                </h3>
                                <p className="text-[11px] font-medium text-[#686B78] truncate">
                                  {meal.restaurant}
                                </p>
                              </div>
                            </div>

                            <div className="mt-1.5 flex items-center justify-between">
                              <span className="text-[15px] font-black text-[#02060C]">
                                ₹{meal.price}
                              </span>
                              <span className="text-[10px] font-semibold text-[#686B78]">
                                {meal.slots.join(" / ")}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedMealId(meal.id)}
                            className="mt-3 w-full py-2 rounded-xl border text-[12.5px] font-extrabold transition cursor-pointer"
                            style={
                              isSelected
                                ? {
                                    backgroundColor: "#FF5200",
                                    borderColor: "#FF5200",
                                    color: "#FFFFFF",
                                  }
                                : {
                                    backgroundColor: "#FFF5EE",
                                    borderColor: "#FF5200",
                                    color: "#FF5200",
                                  }
                            }
                          >
                            {isSelected ? "Selected ✓" : "Choose Meal"}
                          </button>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-2xl bg-white border border-black/5 p-8 text-center space-y-2">
                    <p className="text-[14px] font-bold text-[#02060C]">
                      No meals match this budget/filter right now.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFilter("All");
                        if (activePlan?.planType === "order-today") {
                          openPlanSelector("order-today");
                        }
                      }}
                      className="px-4 py-2 rounded-xl text-[12.5px] font-extrabold cursor-pointer"
                      style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                    >
                      Adjust Budget or Filters
                    </button>
                  </div>
                )}
              </section>

              {/* Smart Add-On Info Strip */}
              <section className="rounded-2xl bg-white border border-black/5 p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "#FFF0E6", color: "#FF5200" }}
                  >
                    ⚡
                  </span>
                  <div>
                    <div className="text-[14px] font-extrabold text-[#02060C]">
                      Smart Add-On available after ordering
                    </div>
                    <div className="text-[12px] text-[#686B78]">
                      Add more to your meal in 5 minutes — snacks, desserts and
                      more.
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onProceedWithMeal({
                      id: selectedMeal.id,
                      name: selectedMeal.name,
                      restaurant: selectedMeal.restaurant,
                      price: selectedMeal.price,
                      image: selectedMeal.image,
                      quantity: 1,
                    })
                  }
                  className="px-4 py-2 rounded-xl border text-[12.5px] font-extrabold cursor-pointer"
                  style={{
                    borderColor: "#FF5200",
                    backgroundColor: "#FFF5EE",
                    color: "#FF5200",
                  }}
                >
                  See Add-Ons ›
                </button>
              </section>
            </div>

            {/* RIGHT 4 COLS */}
            <aside className="lg:col-span-4 space-y-4">
              {/* Today's Smart Plan Summary Card */}
              <div className="rounded-2xl bg-white border border-black/5 p-5 shadow-xs space-y-4">
                <div className="flex items-center gap-2">
                  <span style={{ color: "#FF5200" }}>📅</span>
                  <h2 className="text-[17px] font-extrabold text-[#02060C]">
                    Today&apos;s Smart Plan
                  </h2>
                </div>

                {/* Selected Meal Preview */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-black/8 bg-[#FAFAFC] p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={selectedMeal.image}
                      alt={selectedMeal.name}
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[#686B78]">
                        {activePlan?.planType === "order-today"
                          ? activePlan.mealSlot
                          : selectedMeal.slots[0]}
                      </div>
                      <div className="text-[14px] font-extrabold text-[#02060C] truncate">
                        {selectedMeal.name}
                      </div>
                      <div className="text-[11px] text-[#686B78] truncate">
                        {selectedMeal.restaurant}
                      </div>
                    </div>
                  </div>
                  <span className="text-[16px] font-black text-[#02060C] shrink-0">
                    ₹{selectedMeal.price}
                  </span>
                </div>

                {/* Plan Meta Details */}
                <div className="space-y-2.5 text-[13px]">
                  {activePlan?.planType === "order-today" && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#686B78]">Scheduled slot</span>
                      <span className="font-bold text-[#02060C]">
                        {formatReadableDate(activePlan.deliveryDate)},{" "}
                        {activePlan.deliveryTime}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#686B78]">Add-on budget left</span>
                    <span
                      className="font-extrabold"
                      style={{ color: "#1BA672" }}
                    >
                      ₹{addOnBudgetLeft}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#686B78]">Delivery</span>
                    <span
                      className="font-extrabold"
                      style={{ color: "#1BA672" }}
                    >
                      Included for mess plan
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#686B78]">Pickup</span>
                    <span
                      className="font-extrabold"
                      style={{ color: "#1BA672" }}
                    >
                      Smart Verify code enabled
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onProceedWithMeal({
                      id: selectedMeal.id,
                      name: selectedMeal.name,
                      restaurant: selectedMeal.restaurant,
                      price: selectedMeal.price,
                      image: selectedMeal.image,
                      quantity: 1,
                    })
                  }
                  className="w-full py-3.5 rounded-xl text-[15px] font-extrabold shadow-sm hover:opacity-95 transition cursor-pointer"
                  style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                >
                  Continue with Meal Plan
                </button>
              </div>

              {/* How it works Card */}
              <div className="rounded-2xl bg-white border border-black/5 p-5 shadow-xs space-y-4">
                <div className="flex items-center gap-2">
                  <span style={{ color: "#FF5200" }}>⚡</span>
                  <h3 className="text-[15.5px] font-extrabold text-[#02060C]">
                    How it works
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    { icon: "👛", label: "Set Budget" },
                    { icon: "📅", label: "Pick Plan" },
                    { icon: "🍽️", label: "Get Affordable Meals" },
                  ].map((step) => (
                    <div
                      key={step.label}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span
                        className="w-11 h-11 rounded-full flex items-center justify-center text-lg"
                        style={{ backgroundColor: "#FFF2E8" }}
                      >
                        {step.icon}
                      </span>
                      <span className="text-[11.5px] font-bold text-[#282C3F] leading-tight">
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      {/* FIRST-TIME / RENEWAL "CHOOSE A MEAL PLAN" MODAL OVERLAY */}
      {showPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-[600px] rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-black/10 space-y-5 max-h-[92vh] overflow-y-auto">
            {activePlan && !renewalReason && (
              <button
                type="button"
                onClick={() => setShowPlanModal(false)}
                aria-label="Close"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F4F5F7] hover:bg-[#E7E9EE] flex items-center justify-center text-[#3D4152] cursor-pointer"
              >
                ✕
              </button>
            )}

            {/* Modal Header */}
            <div className="flex items-center gap-3.5">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-2xl shadow-xs"
                style={{ backgroundColor: "#FFF0E6" }}
              >
                🍱
              </div>
              <div>
                <h2 className="text-[22px] font-black text-[#02060C] leading-tight">
                  Choose a Meal Plan
                </h2>
                <p className="text-[13px] font-medium text-[#686B78]">
                  Affordable meals. Your budget. Your schedule.
                </p>
              </div>
            </div>

            {renewalReason && (
              <div
                className="rounded-xl px-3.5 py-2.5 text-[12.5px] font-bold border"
                style={{
                  backgroundColor: "#FFF5EE",
                  borderColor: "#FFD7BA",
                  color: "#B83B00",
                }}
              >
                ⏰ {renewalReason}
              </div>
            )}

            {/* 3 Plan Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(
                [
                  {
                    id: "order-today",
                    title: "Order Today",
                    desc: "Schedule a single meal in advance",
                  },
                  {
                    id: "weekly",
                    title: "Weekly Plan",
                    desc: "Personalized meals for 7 days",
                  },
                  {
                    id: "monthly",
                    title: "Monthly Plan",
                    desc: "Personalized meals for one month",
                  },
                ] as const
              ).map((opt) => {
                const selected = draftPlanType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectDraftPlan(opt.id)}
                    className="rounded-2xl border p-3.5 text-left transition cursor-pointer flex flex-col justify-between gap-1.5"
                    style={
                      selected
                        ? {
                            borderColor: "#FF5200",
                            backgroundColor: "#FFF8F3",
                          }
                        : {
                            borderColor: "rgba(0,0,0,0.12)",
                            backgroundColor: "#FFFFFF",
                          }
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[13.5px] font-extrabold"
                        style={{ color: selected ? "#FF5200" : "#02060C" }}
                      >
                        {opt.title}
                      </span>
                      <span
                        className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                        style={{
                          borderColor: selected ? "#FF5200" : "#D1D5DB",
                        }}
                      >
                        {selected && (
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: "#FF5200" }}
                          />
                        )}
                      </span>
                    </div>
                    <p className="text-[11.5px] font-medium text-[#686B78] leading-snug">
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Form Fields */}
            {draftPlanType === "order-today" ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[12px] font-bold text-[#282C3F] mb-1.5">
                      Preferred delivery date
                    </label>
                    <input
                      type="date"
                      min={todayISO}
                      value={draftDeliveryDate}
                      onChange={(e) => setDraftDeliveryDate(e.target.value)}
                      className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-[13px] font-semibold text-[#02060C] outline-none focus:border-[#FF5200]"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold text-[#282C3F] mb-1.5">
                      Preferred delivery time
                    </label>
                    <select
                      value={draftDeliveryTime}
                      onChange={(e) => setDraftDeliveryTime(e.target.value)}
                      className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-[13px] font-semibold text-[#02060C] outline-none focus:border-[#FF5200] bg-white"
                    >
                      {DELIVERY_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[12px] font-bold text-[#282C3F] mb-1.5">
                      Meal type
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["Breakfast", "Lunch", "Dinner"] as const).map(
                        (slot) => {
                          const active = draftMealSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setDraftMealSlot(slot)}
                              className="py-2 rounded-xl border text-[12px] font-bold cursor-pointer transition"
                              style={
                                active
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
                              {slot}
                            </button>
                          );
                        },
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold text-[#282C3F] mb-1.5">
                      Meal budget (₹)
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={40}
                        max={500}
                        value={draftBudget}
                        onChange={(e) =>
                          setDraftBudget(Number(e.target.value))
                        }
                        className="w-20 rounded-xl border border-black/15 px-2.5 py-2 text-[13px] font-bold text-[#02060C] outline-none focus:border-[#FF5200]"
                      />
                      {[70, 100, 150].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setDraftBudget(amt)}
                          className="px-2.5 py-2 rounded-xl border text-[11.5px] font-bold cursor-pointer"
                          style={
                            draftBudget === amt
                              ? {
                                  borderColor: "#FF5200",
                                  backgroundColor: "#FFF5EE",
                                  color: "#FF5200",
                                }
                              : {
                                  borderColor: "rgba(0,0,0,0.12)",
                                  color: "#3D4152",
                                }
                          }
                        >
                          ₹{amt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#282C3F] mb-1.5">
                    Delivery address
                  </label>
                  <input
                    type="text"
                    value={draftAddress}
                    onChange={(e) => setDraftAddress(e.target.value)}
                    placeholder="Enter hostel, PG, or home delivery address"
                    className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-[13px] font-medium text-[#02060C] outline-none focus:border-[#FF5200]"
                  />
                </div>

                <div
                  className="rounded-xl px-3.5 py-2.5 text-[12.5px] font-semibold"
                  style={{ backgroundColor: "#FFF5EE", color: "#9A3412" }}
                >
                  🕒 One-time scheduled meal. No subscription required.
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[12px] font-bold text-[#282C3F] mb-1.5">
                      Plan start date
                    </label>
                    <input
                      type="date"
                      min={todayISO}
                      value={draftStartDate}
                      onChange={(e) => setDraftStartDate(e.target.value)}
                      className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-[13px] font-semibold text-[#02060C] outline-none focus:border-[#FF5200]"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold text-[#282C3F] mb-1.5">
                      {draftPlanType === "monthly"
                        ? "Monthly budget (₹)"
                        : "Weekly budget (₹)"}
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={300}
                        value={draftBudget}
                        onChange={(e) =>
                          setDraftBudget(Number(e.target.value))
                        }
                        className="w-24 rounded-xl border border-black/15 px-2.5 py-2 text-[13px] font-bold text-[#02060C] outline-none focus:border-[#FF5200]"
                      />
                      {(draftPlanType === "monthly"
                        ? [2000, 3000, 4500]
                        : [500, 750, 1000]
                      ).map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setDraftBudget(amt)}
                          className="px-2 py-2 rounded-xl border text-[11px] font-bold cursor-pointer"
                          style={
                            draftBudget === amt
                              ? {
                                  borderColor: "#FF5200",
                                  backgroundColor: "#FFF5EE",
                                  color: "#FF5200",
                                }
                              : {
                                  borderColor: "rgba(0,0,0,0.12)",
                                  color: "#3D4152",
                                }
                          }
                        >
                          ₹{amt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#282C3F] mb-1.5">
                    Delivery address
                  </label>
                  <input
                    type="text"
                    value={draftAddress}
                    onChange={(e) => setDraftAddress(e.target.value)}
                    placeholder="Enter hostel, PG, or home delivery address"
                    className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-[13px] font-medium text-[#02060C] outline-none focus:border-[#FF5200]"
                  />
                </div>

                {previewValidUntil && previewRenewalDate && (
                  <div
                    className="rounded-xl px-3.5 py-2.5 text-[12.5px] font-semibold"
                    style={{ backgroundColor: "#E6F8F1", color: "#138A5B" }}
                  >
                    ✓ Valid from{" "}
                    <strong>{formatReadableDate(draftStartDate)}</strong> to{" "}
                    <strong>{formatReadableDate(previewValidUntil)}</strong>.
                    Renewal prompt will appear on{" "}
                    <strong>{formatReadableDate(previewRenewalDate)}</strong>.
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={handleConfirmPlan}
              className="w-full py-3.5 rounded-xl text-[15px] font-extrabold shadow-sm hover:opacity-95 transition cursor-pointer"
              style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
            >
              Continue &amp; Explore Meals →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}