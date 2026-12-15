"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { TrackedOrderItem } from "./OrderTracking";

export type MealPlanType = "today" | "weekly" | "monthly";
export type MealSlot = "Breakfast" | "Lunch" | "Dinner";

interface MealSlotConfig {
  slot: MealSlot;
  min: string; // 24h HH:mm
  max: string; // 24h HH:mm
  windowLabel: string;
  image: string;
}

const MEAL_SLOTS: MealSlotConfig[] = [
  {
    slot: "Breakfast",
    min: "07:00",
    max: "10:00",
    windowLabel: "7:00 AM – 10:00 AM",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=160&q=80",
  },
  {
    slot: "Lunch",
    min: "12:00",
    max: "15:00",
    windowLabel: "12:00 PM – 3:00 PM",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=160&q=80",
  },
  {
    slot: "Dinner",
    min: "19:00",
    max: "23:00",
    windowLabel: "7:00 PM – 11:00 PM",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=160&q=80",
  },
];

interface SavedMessPlan {
  planType: MealPlanType;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  renewalDate: string; // YYYY-MM-DD
  selectedMeals: MealSlot[];
  mealTimes: Record<MealSlot, string>; // student-chosen HH:mm per slot
  address: string;
  mealBudget: number;
}

interface MessMeal {
  id: string;
  name: string;
  restaurant: string;
  subtitle: string;
  price: number;
  isVeg: boolean;
  slot: MealSlot;
  image: string;
}

interface MealSection {
  slot: MealSlot;
  title: string;
  subtitle: string;
  bgColor: string;
  borderColor: string;
  titleColor: string;
  meals: MessMeal[];
}

interface SmartMessPageProps {
  onBack: () => void;
  onProceedWithMeal: (meal: TrackedOrderItem) => void;
}

const STORAGE_KEY = "swiggy_smart_mess_plan_v2";

const MEAL_SECTIONS: MealSection[] = [
  {
    slot: "Breakfast",
    title: "Breakfast Recommendations",
    subtitle: "Start your day with affordable, wholesome meals",
    bgColor: "#FFF6EC",
    borderColor: "#FCE5CC",
    titleColor: "#8C3B00",
    meals: [
      {
        id: "mess-idli-sambar",
        name: "Idli Sambar",
        restaurant: "Udupi Hostel Express",
        subtitle: "Mess special",
        price: 49,
        isVeg: true,
        slot: "Breakfast",
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-masala-dosa",
        name: "Masala Dosa",
        restaurant: "Udupi Hostel Express",
        subtitle: "Student favourite",
        price: 69,
        isVeg: true,
        slot: "Breakfast",
        image:
          "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-poha",
        name: "Poha",
        restaurant: "Morning Bell Mess",
        subtitle: "Mess special",
        price: 49,
        isVeg: true,
        slot: "Breakfast",
        image:
          "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-upma",
        name: "Upma",
        restaurant: "Morning Bell Mess",
        subtitle: "Student favourite",
        price: 49,
        isVeg: true,
        slot: "Breakfast",
        image:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=320&q=80",
      },
    ],
  },
  {
    slot: "Lunch",
    title: "Lunch Recommendations",
    subtitle: "Hearty, homely lunches at student-friendly prices",
    bgColor: "#FFF2EB",
    borderColor: "#FCDCCB",
    titleColor: "#8C2D00",
    meals: [
      {
        id: "mess-veg-thali",
        name: "Veg Thali",
        restaurant: "Campus Kitchen Partner",
        subtitle: "Mess special",
        price: 99,
        isVeg: true,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-dal-rice",
        name: "Dal Rice",
        restaurant: "Annapurna Mess Express",
        subtitle: "Student favourite",
        price: 79,
        isVeg: true,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-rajma-rice",
        name: "Rajma Rice",
        restaurant: "Punjab Campus Tiffins",
        subtitle: "Student favourite",
        price: 79,
        isVeg: true,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-chole-rice",
        name: "Chole Rice",
        restaurant: "Punjab Campus Tiffins",
        subtitle: "Student favourite",
        price: 99,
        isVeg: true,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=320&q=80",
      },
    ],
  },
  {
    slot: "Dinner",
    title: "Dinner Recommendations",
    subtitle: "Comforting dinners to end your day right",
    bgColor: "#F3F0FA",
    borderColor: "#E4DDF5",
    titleColor: "#332266",
    meals: [
      {
        id: "mess-roti-sabzi",
        name: "Roti Sabzi",
        restaurant: "Homestyle Tiffins",
        subtitle: "Mess special",
        price: 79,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-veg-noodles",
        name: "Veg Noodles",
        restaurant: "Campus Wok Mess",
        subtitle: "Student favourite",
        price: 69,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-paneer-meal",
        name: "Paneer Meal",
        restaurant: "Homestyle Tiffins",
        subtitle: "Student favourite",
        price: 99,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-veg-biryani",
        name: "Veg Biryani",
        restaurant: "The Saffron Mess",
        subtitle: "Student favourite",
        price: 99,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=320&q=80",
      },
    ],
  },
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
  const dt = parseISODate(iso);
  dt.setDate(dt.getDate() + days);
  return toISODate(dt);
}

function addOneMonth(iso: string): string {
  const dt = parseISODate(iso);
  const originalDay = dt.getDate();
  dt.setMonth(dt.getMonth() + 1);
  if (dt.getDate() < originalDay) {
    dt.setDate(0);
  }
  return toISODate(dt);
}

function formatReadableDate(iso: string): string {
  if (!iso) return "";
  return parseISODate(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatShortDayDate(iso: string): string {
  if (!iso) return "";
  return parseISODate(iso).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function formatTime12h(time24: string): string {
  if (!time24 || !time24.includes(":")) return "";
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return "";
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

function timeToMinutes(time24: string): number {
  const [h, m] = time24.split(":").map(Number);
  return h * 60 + m;
}

function isTimeWithinSlot(time24: string, slot: MealSlot): boolean {
  if (!time24 || !time24.includes(":")) return false;
  const cfg = MEAL_SLOTS.find((s) => s.slot === slot);
  if (!cfg) return false;
  const val = timeToMinutes(time24);
  return val >= timeToMinutes(cfg.min) && val <= timeToMinutes(cfg.max);
}

function computePlanDates(planType: MealPlanType, startDate: string) {
  if (planType === "monthly") {
    const renewalDate = addOneMonth(startDate);
    const endDate = addDays(renewalDate, -1);
    return { endDate, renewalDate };
  }
  if (planType === "weekly") {
    const renewalDate = addDays(startDate, 7);
    const endDate = addDays(startDate, 6);
    return { endDate, renewalDate };
  }
  return { endDate: startDate, renewalDate: "" };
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
  const [isRenewalPrompt, setIsRenewalPrompt] = useState(false);

  // Modal draft state
  const [draftPlanType, setDraftPlanType] = useState<MealPlanType>("today");
  const [draftDate, setDraftDate] = useState<string>(tomorrowISO);
  const [draftAddress, setDraftAddress] = useState<string>(
    "Hostel Block B, Amity University Chhattisgarh",
  );
  const [draftSelectedMeals, setDraftSelectedMeals] = useState<MealSlot[]>([
    "Breakfast",
    "Lunch",
    "Dinner",
  ]);
  // Starts empty so delivery time is strictly chosen by the student
  const [draftMealTimes, setDraftMealTimes] = useState<
    Record<MealSlot, string>
  >({
    Breakfast: "",
    Lunch: "",
    Dinner: "",
  });
  const [draftBudget, setDraftBudget] = useState<number>(150);
  const [isCustomBudget, setIsCustomBudget] = useState<boolean>(false);
  const [timeValidationError, setTimeValidationError] = useState<string>("");

  // Selected meal per slot for "Today's Plan"
  const [selectedMealsBySlot, setSelectedMealsBySlot] = useState<
    Record<MealSlot, MessMeal>
  >({
    Breakfast: MEAL_SECTIONS[0].meals[0], // Idli Sambar ₹49
    Lunch: MEAL_SECTIONS[1].meals[0], // Veg Thali ₹99
    Dinner: MEAL_SECTIONS[2].meals[0], // Roti Sabzi ₹79
  });

  // Page filter pills
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  // Load saved plan and check Monthly/Weekly renewal date
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setShowPlanModal(true);
        setIsRenewalPrompt(false);
        return;
      }

      const parsed = JSON.parse(raw) as SavedMessPlan;
      if (!parsed || !parsed.planType || !Array.isArray(parsed.selectedMeals)) {
        setShowPlanModal(true);
        return;
      }

      if (parsed.planType === "today") {
        setActivePlan(parsed);
        setShowPlanModal(false);
        setIsRenewalPrompt(false);
        return;
      }

      const needsRenewal = Boolean(
        parsed.renewalDate && todayISO >= parsed.renewalDate,
      );

      if (needsRenewal) {
        setActivePlan(parsed);
        setDraftPlanType(parsed.planType);
        setDraftDate(todayISO);
        setDraftAddress(parsed.address);
        setDraftSelectedMeals(
          parsed.selectedMeals.length > 0 ? parsed.selectedMeals : ["Lunch"],
        );
        setDraftMealTimes(
          parsed.mealTimes || { Breakfast: "", Lunch: "", Dinner: "" },
        );
        setDraftBudget(parsed.mealBudget);
        setIsCustomBudget(![70, 100, 150].includes(parsed.mealBudget));
        setIsRenewalPrompt(true);
        setShowPlanModal(true);
      } else {
        setActivePlan(parsed);
        setShowPlanModal(false);
        setIsRenewalPrompt(false);
      }
    } catch {
      setShowPlanModal(true);
    }
  }, [todayISO]);

  const openModalToChangePlan = (preselect?: MealPlanType) => {
    const planToSelect = preselect ?? activePlan?.planType ?? "today";
    setDraftPlanType(planToSelect);
    setDraftDate(
      planToSelect === "today"
        ? activePlan?.planType === "today"
          ? activePlan.startDate
          : tomorrowISO
        : activePlan?.startDate || todayISO,
    );
    if (activePlan) {
      setDraftAddress(activePlan.address);
      setDraftSelectedMeals(activePlan.selectedMeals);
      setDraftMealTimes(activePlan.mealTimes);
      setDraftBudget(activePlan.mealBudget);
      setIsCustomBudget(![70, 100, 150].includes(activePlan.mealBudget));
    }
    setTimeValidationError("");
    setIsRenewalPrompt(false);
    setShowPlanModal(true);
  };

  const toggleMealSlot = (slot: MealSlot) => {
    setTimeValidationError("");
    setDraftSelectedMeals((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot],
    );
  };

  const handleTimeChange = (slot: MealSlot, value: string) => {
    setTimeValidationError("");
    setDraftMealTimes((prev) => ({
      ...prev,
      [slot]: value,
    }));
  };

  const handleConfirmPlanModal = () => {
    if (draftSelectedMeals.length === 0) {
      setTimeValidationError("Please select at least one meal slot.");
      return;
    }

    for (const slot of draftSelectedMeals) {
      const cfg = MEAL_SLOTS.find((s) => s.slot === slot)!;
      const chosen = draftMealTimes[slot];
      if (!chosen) {
        setTimeValidationError(
          `Please choose your ${slot} delivery time (${cfg.windowLabel}).`,
        );
        return;
      }
      if (!isTimeWithinSlot(chosen, slot)) {
        setTimeValidationError(
          `${slot} delivery time must be within ${cfg.windowLabel}.`,
        );
        return;
      }
    }

    const startDate = draftDate || todayISO;
    const { endDate, renewalDate } = computePlanDates(draftPlanType, startDate);

    const newPlan: SavedMessPlan = {
      planType: draftPlanType,
      startDate,
      endDate,
      renewalDate,
      selectedMeals: draftSelectedMeals,
      mealTimes: draftMealTimes,
      address:
        draftAddress.trim() || "Hostel Block B, Amity University Chhattisgarh",
      mealBudget: Math.max(40, Number(draftBudget) || 100),
    };

    setActivePlan(newPlan);
    setShowPlanModal(false);
    setIsRenewalPrompt(false);
    setTimeValidationError("");
    setActiveFilters([]);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newPlan));
    } catch {
      // Ignore storage quota errors
    }
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter],
    );
  };

  const currentPlanType: MealPlanType = activePlan?.planType ?? "today";
  const activeSlots: MealSlot[] =
    activePlan && activePlan.selectedMeals.length > 0
      ? activePlan.selectedMeals
      : draftSelectedMeals;

  // Budget stats calculations
  const dailyBudget = activePlan?.mealBudget ?? 150;
  const totalBudget =
    currentPlanType === "monthly"
      ? dailyBudget * 20
      : currentPlanType === "weekly"
        ? dailyBudget * 7
        : 3000;
  const spentAmount =
    currentPlanType === "monthly"
      ? Math.round(totalBudget * 0.42)
      : currentPlanType === "weekly"
        ? Math.round(totalBudget * 0.35)
        : 1260;
  const remainingAmount = Math.max(0, totalBudget - spentAmount);
  const usedPercent =
    totalBudget > 0
      ? Math.min(100, Math.round((spentAmount / totalBudget) * 100))
      : 42;

  // Plan total across ONLY the student's selected meal slots
  const planTotal = activeSlots.reduce(
    (sum, slot) => sum + selectedMealsBySlot[slot].price,
    0,
  );
  const savedAmount = Math.max(15, Math.round(planTotal * 0.1));

  // Filter sections strictly according to modal checkboxes + optional meal-type filter pills
  const mealTypeFilterPills = activeFilters.filter((f): f is MealSlot =>
    ["Breakfast", "Lunch", "Dinner"].includes(f),
  );

  const visibleSections = useMemo(() => {
    return MEAL_SECTIONS.filter((section) => {
      if (!activeSlots.includes(section.slot)) return false;
      if (
        mealTypeFilterPills.length > 0 &&
        !mealTypeFilterPills.includes(section.slot)
      ) {
        return false;
      }
      return true;
    }).map((section) => ({
      ...section,
      meals: section.meals.filter((meal) => {
        if (activeFilters.includes("Under ₹70") && meal.price > 70)
          return false;
        if (activeFilters.includes("Under ₹100") && meal.price > 100)
          return false;
        if (activeFilters.includes("Veg") && !meal.isVeg) return false;
        if (activeFilters.includes("Non-Veg") && meal.isVeg) return false;
        return true;
      }),
    }));
  }, [activeSlots, activeFilters, mealTypeFilterPills]);

  const effectiveDraftDate = draftDate || todayISO;
  const previewDates = useMemo(
    () => computePlanDates(draftPlanType, effectiveDraftDate),
    [draftPlanType, effectiveDraftDate],
  );

  const handleConfirmTodaysPlan = () => {
    const chosenNames = activeSlots
      .map((slot) => selectedMealsBySlot[slot].name)
      .join(" + ");
    const firstMeal = selectedMealsBySlot[activeSlots[0] || "Breakfast"];
    const planLabel =
      currentPlanType === "monthly"
        ? "Monthly Mess"
        : currentPlanType === "weekly"
          ? "Weekly Mess"
          : `Smart Mess · ${activeSlots.join(", ")}`;

    onProceedWithMeal({
      id: `mess-plan-${activeSlots.join("-").toLowerCase()}`,
      name: `${chosenNames} (${planLabel})`,
      restaurant: firstMeal.restaurant,
      price: planTotal,
      image: firstMeal.image,
      quantity: 1,
    });
  };

  const renderSlotIcon = (slot: MealSlot, size = "w-4 h-4") => {
    if (slot === "Breakfast") {
      return (
        <svg
          className={`${size} text-[#FF6B00] shrink-0`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M12 3v3M4.93 7.93l2.12 2.12M19.07 7.93l-2.12 2.12M3 16h18M7 16a5 5 0 0110 0" />
        </svg>
      );
    }
    if (slot === "Lunch") {
      return (
        <svg
          className={`${size} text-[#D9480F] shrink-0`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M4 3v7a3 3 0 006 0V3M7 3v18M18 3v18M15 3v6a3 3 0 003 3" />
        </svg>
      );
    }
    return (
      <svg
        className={`${size} text-[#4C3594] shrink-0`}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
      </svg>
    );
  };

  // Donut progress ring math
  const ringRadius = 15;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset =
    ringCircumference - (usedPercent / 100) * ringCircumference;

  return (
    <div className="min-h-screen bg-[#F7F7F9] text-[#1C1C1C] relative">
      {/* Main Smart Mess Page (blurred while Choose a Meal Plan modal is open) */}
      <div
        className={`transition-all duration-300 ${
          showPlanModal
            ? "blur-md pointer-events-none select-none overflow-hidden max-h-screen"
            : ""
        }`}
      >
        {/* Top Swiggy Navbar */}
        <header className="sticky top-0 z-30 bg-white border-b border-black/5">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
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
              <span
                className="text-[22px] font-extrabold tracking-tight"
                style={{ color: "#FF5200" }}
              >
                Swiggy
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-2 text-[14px] font-semibold text-[#3D4152]">
              <button
                type="button"
                onClick={onBack}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl hover:bg-black/5 transition cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
                </svg>
                Home
              </button>
              <button
                type="button"
                onClick={onBack}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl hover:bg-black/5 transition cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
                Search
              </button>
              <button
                type="button"
                onClick={() => openModalToChangePlan()}
                className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold cursor-pointer"
                style={{ backgroundColor: "#FFF0E6", color: "#FF5200" }}
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
                </svg>
                Smart Mess
              </button>
              <button
                type="button"
                onClick={onBack}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl hover:bg-black/5 transition cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 7h12l-1 13H7L6 7z" />
                  <path d="M9 7V5a3 3 0 0 1 6 0v2" />
                </svg>
                Instamart
              </button>
              <button
                type="button"
                onClick={onBack}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl hover:bg-black/5 transition cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3v7" />
                </svg>
                Dineout
              </button>
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Notifications"
                className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 transition cursor-pointer"
              >
                <svg
                  className="w-5 h-5 text-[#3D4152]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <span
                  className="absolute top-1.5 right-2 w-2 h-2 rounded-full"
                  style={{ backgroundColor: "#FF5200" }}
                />
              </button>
              <button
                type="button"
                onClick={onBack}
                title="Back to Swiggy"
                className="w-9 h-9 rounded-full bg-[#E9EBF0] flex items-center justify-center text-[#3D4152] hover:bg-gray-300 transition cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Container */}
        <main className="max-w-[1280px] mx-auto px-4 sm:px-8 py-6 space-y-5">
          {/* Top Grid: Left (Header + Budget Strip + 3 Plan Cards) & Right (Today's Plan) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left 8 Columns */}
            <div className="lg:col-span-8 space-y-4">
              {/* Smart Mess Title + Real Thali Badge + Budget Strip */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-[#FF5200] to-[#FFB38A] shadow-md">
                    <img
                      src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=240&q=85"
                      alt="Smart Mess Thali"
                      className="w-full h-full rounded-full object-cover border-2 border-white"
                    />
                  </div>
                  <span
                    className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full border-2 border-white flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm-7 10h14M6 16a6 6 0 0112 0M4 19h16"
                      />
                    </svg>
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="text-[28px] sm:text-[32px] font-extrabold text-[#1C1C1C] tracking-tight leading-none">
                      Smart Mess
                    </h1>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF0E6] text-[#C84300] text-xs font-extrabold">
                      🎓 For Students
                    </span>
                    <button
                      type="button"
                      onClick={() => openModalToChangePlan()}
                      className="text-xs font-bold text-[#FF5200] hover:underline cursor-pointer ml-auto"
                    >
                      Edit Schedule / Meals
                    </button>
                  </div>
                  <p className="text-sm text-[#686B78] mt-1">
                    Affordable student meal plans from nearby restaurants
                  </p>

                  {/* Horizontal Budget Stats Bar */}
                  <div className="mt-3.5 bg-[#FFF9F5] border border-[#FCE7D9] rounded-2xl px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-3 items-center">
                    <div className="flex items-center gap-2.5 sm:border-r sm:border-orange-200/70 sm:pr-3">
                      <span className="w-8 h-8 rounded-lg bg-[#FFF0E6] text-[#FF5200] flex items-center justify-center shrink-0">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <rect x="2" y="6" width="20" height="14" rx="3" />
                          <path d="M16 13h4" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold text-[#686B78] leading-tight">
                          {currentPlanType === "weekly"
                            ? "Weekly Food Budget"
                            : "Monthly Food Budget"}
                        </p>
                        <p className="text-lg font-extrabold text-[#1C1C1C]">
                          ₹{totalBudget.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 sm:border-r sm:border-orange-200/70 sm:pr-3">
                      <svg
                        className="w-10 h-10 -rotate-90 shrink-0"
                        viewBox="0 0 40 40"
                      >
                        <circle
                          cx="20"
                          cy="20"
                          r={ringRadius}
                          fill="none"
                          stroke="#D6EFE4"
                          strokeWidth="5"
                        />
                        <circle
                          cx="20"
                          cy="20"
                          r={ringRadius}
                          fill="none"
                          stroke="#1BA672"
                          strokeWidth="5"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringDashOffset}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div>
                        <p className="text-[11px] font-semibold text-[#686B78] leading-tight">
                          Spent
                        </p>
                        <p className="text-lg font-extrabold text-[#1C1C1C]">
                          ₹{spentAmount.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>

                    <div className="sm:border-r sm:border-orange-200/70 sm:pr-3">
                      <p className="text-[11px] font-semibold text-[#686B78] leading-tight">
                        Remaining
                      </p>
                      <p className="text-lg font-extrabold text-[#1BA672]">
                        ₹{remainingAmount.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-[#FFF0E6] text-[#FF5200] flex items-center justify-center shrink-0">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <rect x="3" y="4" width="18" height="17" rx="3" />
                          <path d="M8 2v4M16 2v4M3 10h18" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold text-[#686B78] leading-tight">
                          Today&apos;s Meal Budget
                        </p>
                        <p className="text-lg font-extrabold text-[#1C1C1C]">
                          ₹{dailyBudget}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Plan Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    {
                      id: "today" as const,
                      title: "Order Today",
                      subtitle: "Choose meals for today",
                      badge: "",
                    },
                    {
                      id: "weekly" as const,
                      title: "Weekly Plan",
                      subtitle: "Set meals for 7 days & save up to 10%",
                      badge: "",
                    },
                    {
                      id: "monthly" as const,
                      title: "Monthly Plan",
                      subtitle: "30-day meal plan & save up to 20%",
                      badge: "Best Value",
                    },
                  ]
                ).map((card) => {
                  const active = currentPlanType === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => openModalToChangePlan(card.id)}
                      className={`rounded-2xl p-3.5 border text-left transition flex items-center justify-between gap-2.5 cursor-pointer ${
                        active
                          ? "border-[#FF5200] bg-[#FFF4EE] shadow-xs"
                          : "border-gray-200/90 bg-white hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[#FF5200] shrink-0">
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <rect x="3" y="4" width="18" height="17" rx="3" />
                            <path d="M8 2v4M16 2v4M3 10h18" />
                          </svg>
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-sm font-extrabold text-[#1C1C1C]">
                              {card.title}
                            </span>
                            {card.badge && (
                              <span
                                className="px-2 py-0.5 rounded-full text-[10px] font-extrabold leading-none"
                                style={{
                                  backgroundColor: "#FF5200",
                                  color: "#FFFFFF",
                                }}
                              >
                                {card.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#686B78] mt-0.5 leading-snug">
                            {card.subtitle}
                          </p>
                        </div>
                      </div>

                      <svg
                        className="w-4 h-4 text-[#686B78] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                      >
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 4 Columns: Today's Plan Summary Card */}
            <aside className="lg:col-span-4 bg-white rounded-3xl p-5 border border-black/5 shadow-[0_8px_28px_rgba(2,6,12,0.06)] space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-[#1C1C1C]">
                  Today&apos;s Plan
                </h2>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F4F5F7] text-[#3D4152]">
                  {formatShortDayDate(activePlan?.startDate || tomorrowISO)}
                </span>
              </div>

              {/* Selected Meal Slots List */}
              <div className="rounded-2xl bg-[#FFF9F5] border border-[#FCE7D9] p-3.5 space-y-2.5">
                {activeSlots.map((slot) => {
                  const meal = selectedMealsBySlot[slot];
                  const chosenTime = activePlan?.mealTimes[slot];
                  return (
                    <div
                      key={slot}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {renderSlotIcon(slot)}
                        <span className="font-extrabold text-[#1C1C1C] w-[66px] shrink-0">
                          {slot}
                        </span>
                        <span className="text-[#3D4152] font-medium truncate">
                          {meal.name}
                          {chosenTime ? (
                            <span className="text-[10px] text-[#686B78] ml-1">
                              ({formatTime12h(chosenTime)})
                            </span>
                          ) : null}
                        </span>
                      </div>
                      <span className="font-extrabold text-[#1C1C1C] shrink-0">
                        ₹{meal.price}
                      </span>
                    </div>
                  );
                })}

                <div className="border-t border-orange-200/70 pt-2.5 flex items-center justify-between text-sm font-extrabold text-[#1C1C1C]">
                  <span>Plan Total</span>
                  <span>₹{planTotal}</span>
                </div>
              </div>

              {/* Savings Pill */}
              <div className="rounded-xl bg-[#E8F8F0] px-3 py-2 text-center text-xs font-extrabold text-[#168A5B]">
                🏷️ ₹{savedAmount} saved with Smart Mess!
              </div>

              {/* Confirm CTA */}
              <button
                type="button"
                onClick={handleConfirmTodaysPlan}
                className="w-full py-3 rounded-xl text-sm font-extrabold shadow-sm hover:opacity-95 transition cursor-pointer"
                style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
              >
                {currentPlanType === "monthly"
                  ? "Confirm Monthly Plan"
                  : currentPlanType === "weekly"
                    ? "Confirm Weekly Plan"
                    : "Confirm Today's Plan"}
              </button>
            </aside>
          </div>

          {/* Filter Pills Row */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setActiveFilters([])}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-orange-200 text-xs font-extrabold text-[#FF5200] hover:bg-[#FFF4EE] transition cursor-pointer"
            >
              <span>⚙</span> Filters
              {activeFilters.length > 0 && ` (${activeFilters.length})`}
            </button>

            {[
              { id: "Under ₹70", label: "Under ₹70" },
              { id: "Under ₹100", label: "Under ₹100" },
              { id: "Veg", label: "🌿 Veg" },
              { id: "Non-Veg", label: "🍗 Non-Veg" },
              { id: "Breakfast", label: "🌅 Breakfast" },
              { id: "Lunch", label: "🍴 Lunch" },
              { id: "Dinner", label: "🌙 Dinner" },
            ]
              .filter(
                (pill) =>
                  !["Breakfast", "Lunch", "Dinner"].includes(pill.id) ||
                  activeSlots.includes(pill.id as MealSlot),
              )
              .map((pill) => {
                const selected = activeFilters.includes(pill.id);
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => toggleFilter(pill.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold border transition cursor-pointer ${
                      selected
                        ? "border-[#FF5200] bg-[#FFF4EE] text-[#FF5200]"
                        : "border-gray-200/90 bg-white text-[#3D4152] hover:bg-gray-50"
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
          </div>

          {/* Meal-Specific Recommendation Bands (Filtered strictly by selected checkboxes / meal type) */}
          <div className="space-y-4">
            {visibleSections.map((section) => (
              <section
                key={section.slot}
                className="rounded-3xl p-4 sm:p-5 border"
                style={{
                  backgroundColor: section.bgColor,
                  borderColor: section.borderColor,
                }}
              >
                <div className="flex flex-wrap items-baseline gap-2.5 mb-3.5">
                  <div className="flex items-center gap-2">
                    {renderSlotIcon(section.slot, "w-5 h-5")}
                    <h2
                      className="text-base sm:text-lg font-extrabold tracking-tight"
                      style={{ color: section.titleColor }}
                    >
                      {section.title}
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-[#686B78]">
                    {section.subtitle}
                  </span>
                </div>

                {section.meals.length === 0 ? (
                  <div className="bg-white/80 rounded-2xl p-4 text-center text-xs font-bold text-[#686B78]">
                    No {section.slot.toLowerCase()} meals match the active
                    filters.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {section.meals.map((meal) => {
                      const isSelected =
                        selectedMealsBySlot[section.slot].id === meal.id;
                      return (
                        <div
                          key={meal.id}
                          className={`bg-white rounded-2xl p-3 border transition flex items-center gap-3 ${
                            isSelected
                              ? "border-[#FF5200] ring-2 ring-[#FF5200]/15 shadow-sm"
                              : "border-black/8 hover:border-[#FF5200]/40"
                          }`}
                        >
                          <img
                            src={meal.image}
                            alt={meal.name}
                            className="w-[72px] h-[68px] rounded-xl object-cover shrink-0 bg-gray-100"
                          />

                          <div className="flex-1 min-w-0">
                            <h3 className="text-[14px] font-extrabold text-[#1C1C1C] leading-snug truncate">
                              {meal.name}
                            </h3>
                            <p className="text-[11px] font-medium text-[#686B78] truncate">
                              {meal.subtitle}
                            </p>

                            <div className="mt-2 flex items-center justify-between gap-2">
                              <span className="text-[14px] font-extrabold text-[#1C1C1C]">
                                ₹{meal.price}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedMealsBySlot((prev) => ({
                                    ...prev,
                                    [section.slot]: meal,
                                  }))
                                }
                                className="shrink-0 rounded-lg font-extrabold border transition cursor-pointer whitespace-nowrap"
                                style={
                                  isSelected
                                    ? {
                                        backgroundColor: "#FF5200",
                                        color: "#FFFFFF",
                                        borderColor: "#FF5200",
                                        padding: "5px 10px",
                                        fontSize: "11px",
                                        lineHeight: "1.2",
                                      }
                                    : {
                                        backgroundColor: "#FFFFFF",
                                        color: "#FF5200",
                                        borderColor: "#FFB794",
                                        padding: "5px 10px",
                                        fontSize: "11px",
                                        lineHeight: "1.2",
                                      }
                                }
                              >
                                {isSelected ? "Selected ✓" : "Choose Meal"}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            ))}
          </div>
        </main>
      </div>

      {/* Choose a Meal Plan Modal */}
      {showPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-[2px] overflow-y-auto">
          <div className="bg-white w-full max-w-[720px] rounded-[28px] shadow-2xl border border-gray-100 p-6 sm:p-7 my-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
                  style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                >
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6a1.75 1.75 0 100-3.5A1.75 1.75 0 0012 6zm-8 10h16M5 16a7 7 0 0114 0M3 19h18"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-[#1C1C1C] tracking-tight">
                    {isRenewalPrompt
                      ? "Renew or Change Your Meal Plan"
                      : "Choose a Meal Plan"}
                  </h2>
                  <p className="text-sm text-[#686B78] mt-0.5">
                    {isRenewalPrompt
                      ? "Your previous meal plan period has ended. Pick a plan to continue."
                      : "Affordable meals. Your budget. Your schedule."}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (activePlan && !isRenewalPrompt) {
                    setShowPlanModal(false);
                  } else {
                    onBack();
                  }
                }}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-[#F1F2F6] hover:bg-gray-200 flex items-center justify-center text-[#1C1C1C] font-bold transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {/* 3 Plan Option Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
              {(
                [
                  {
                    id: "today" as const,
                    title: "Order Today",
                    subtitle: "One-time meal",
                  },
                  {
                    id: "weekly" as const,
                    title: "Weekly Plan",
                    subtitle: "Meals for 7 days",
                  },
                  {
                    id: "monthly" as const,
                    title: "Monthly Plan",
                    subtitle: "Meals for 30 days",
                  },
                ]
              ).map((plan) => {
                const selected = draftPlanType === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => {
                      setDraftPlanType(plan.id);
                      if (plan.id !== "today") {
                        setDraftDate(todayISO);
                      } else {
                        setDraftDate(tomorrowISO);
                      }
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition flex items-center justify-between gap-2 cursor-pointer ${
                      selected
                        ? "border-[#FF5200] bg-[#FFF4EE] shadow-xs"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[#FF5200] shrink-0">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <rect x="3" y="4" width="18" height="17" rx="3" />
                          <path d="M8 2v4M16 2v4M3 10h18" />
                        </svg>
                      </span>
                      <div>
                        <p
                          className={`text-sm font-extrabold leading-tight ${
                            selected ? "text-[#C84300]" : "text-[#1C1C1C]"
                          }`}
                        >
                          {plan.title}
                        </p>
                        <p className="text-xs text-[#686B78] mt-0.5">
                          {plan.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selected ? "border-[#FF5200]" : "border-gray-300"
                      }`}
                    >
                      {selected && (
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: "#FF5200" }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Preferred Delivery Date & Delivery Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
              <div>
                <label className="text-xs font-bold text-[#1C1C1C] flex items-center gap-1.5 mb-1.5">
                  <svg
                    className="w-4 h-4 text-[#FF5200]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="4" width="18" height="17" rx="3" />
                    <path d="M8 2v4M16 2v4M3 10h18" />
                  </svg>
                  {draftPlanType === "today"
                    ? "Preferred delivery date"
                    : "Plan start date"}
                </label>
                <input
                  type="date"
                  min={todayISO}
                  value={draftDate}
                  onChange={(e) => setDraftDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-[#1C1C1C] focus:outline-none focus:border-[#FF5200]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#1C1C1C] flex items-center gap-1.5 mb-1.5">
                  <svg
                    className="w-4 h-4 text-[#FF5200]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z"
                    />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                  Delivery address
                </label>
                <input
                  type="text"
                  value={draftAddress}
                  onChange={(e) => setDraftAddress(e.target.value)}
                  placeholder="Hostel Block / Campus Address"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-[#1C1C1C] focus:outline-none focus:border-[#FF5200]"
                />
              </div>
            </div>

            {/* Select meal(s) and student-chosen delivery time */}
            <div className="mt-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <label className="text-sm font-extrabold text-[#1C1C1C]">
                  Select meal(s) and delivery time{" "}
                  <span className="text-[#E53935]">*</span>
                </label>
                <span className="text-[11px] font-semibold text-[#686B78]">
                  Choose your exact time within each limit
                </span>
              </div>

              <div className="space-y-2.5">
                {MEAL_SLOTS.map((item) => {
                  const isChecked = draftSelectedMeals.includes(item.slot);
                  const chosenTime = draftMealTimes[item.slot];
                  const hasInvalidTime =
                    isChecked &&
                    Boolean(chosenTime) &&
                    !isTimeWithinSlot(chosenTime, item.slot);

                  return (
                    <div
                      key={item.slot}
                      className={`rounded-2xl px-3.5 py-2.5 border transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isChecked
                          ? "bg-[#FFF5EE] border-[#FFDCC8]"
                          : "bg-[#F8F9FA] border-gray-200/80 opacity-75"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleMealSlot(item.slot)}
                        className="flex items-center gap-3 text-left cursor-pointer sm:min-w-[185px]"
                      >
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border-2 transition shrink-0 ${
                            isChecked
                              ? "border-[#FF5200]"
                              : "border-gray-300 bg-white"
                          }`}
                          style={
                            isChecked
                              ? { backgroundColor: "#FF5200", color: "#FFFFFF" }
                              : undefined
                          }
                        >
                          {isChecked && (
                            <svg
                              className="w-3.5 h-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </span>

                        <img
                          src={item.image}
                          alt={item.slot}
                          className="w-10 h-10 rounded-full object-cover border border-white shadow-xs shrink-0"
                        />

                        <span className="text-base font-extrabold text-[#1C1C1C]">
                          {item.slot}
                        </span>
                      </button>

                      <div className="hidden sm:block w-px h-8 bg-[#F4B896]" />

                      <div className="flex flex-1 flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3D4152]">
                          <svg
                            className="w-4 h-4 text-[#FF5200] shrink-0"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 7v5l3 2"
                            />
                          </svg>
                          <div>
                            <p className="leading-tight font-bold text-[#1C1C1C]">
                              Delivery time
                            </p>
                            <p className="text-[11px] text-[#686B78] font-medium">
                              Limit: {item.windowLabel}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-end">
                          <input
                            type="time"
                            min={item.min}
                            max={item.max}
                            disabled={!isChecked}
                            value={chosenTime}
                            onChange={(e) =>
                              handleTimeChange(item.slot, e.target.value)
                            }
                            aria-label={`${item.slot} delivery time (${item.windowLabel})`}
                            className={`px-3 py-2 rounded-xl border bg-white text-sm font-bold text-[#1C1C1C] focus:outline-none min-w-[148px] ${
                              !isChecked
                                ? "border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50"
                                : hasInvalidTime
                                  ? "border-red-500 text-red-600 focus:border-red-600"
                                  : "border-gray-200 focus:border-[#FF5200]"
                            }`}
                          />
                          {hasInvalidTime && (
                            <span className="text-[10px] font-bold text-red-600 mt-0.5">
                              Must be {item.windowLabel}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {timeValidationError && (
                <p className="mt-2 text-xs font-bold text-red-600">
                  {timeValidationError}
                </p>
              )}
            </div>

            {/* Meal Budget Row */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-[#FF5200]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <ellipse cx="12" cy="6" rx="7" ry="3" />
                  <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
                  <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
                </svg>
                <span className="text-sm font-extrabold text-[#1C1C1C]">
                  Meal budget (₹)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {[70, 100, 150].map((amt) => {
                  const active = !isCustomBudget && draftBudget === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setIsCustomBudget(false);
                        setDraftBudget(amt);
                      }}
                      className={`px-4 py-1.5 rounded-xl text-sm font-bold border transition cursor-pointer ${
                        active
                          ? "border-[#FF5200] bg-[#FFF4EE] text-[#FF5200]"
                          : "border-gray-200 bg-white text-[#1C1C1C] hover:border-gray-300"
                      }`}
                    >
                      ₹{amt}
                    </button>
                  );
                })}

                {isCustomBudget ? (
                  <div className="flex items-center border border-[#FF5200] bg-[#FFF4EE] rounded-xl px-2.5 py-1">
                    <span className="text-sm font-bold text-[#FF5200] mr-1">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={40}
                      max={500}
                      value={draftBudget || ""}
                      onChange={(e) =>
                        setDraftBudget(
                          e.target.value === "" ? 0 : Number(e.target.value),
                        )
                      }
                      className="w-16 bg-transparent text-sm font-bold text-[#1C1C1C] focus:outline-none"
                      autoFocus
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsCustomBudget(true)}
                    className="px-3.5 py-1.5 rounded-xl text-sm font-bold border border-gray-200 bg-white text-[#1C1C1C] hover:border-gray-300 transition cursor-pointer"
                  >
                    Custom ✎
                  </button>
                )}
              </div>
            </div>

            {/* Info Banner */}
            <div className="mt-4 bg-[#FFF4EE] rounded-2xl px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-[#A83800]">
              <span className="w-5 h-5 rounded-full border-2 border-[#FF5200] text-[#FF5200] flex items-center justify-center text-xs font-black shrink-0">
                i
              </span>
              <span>
                {draftPlanType === "today"
                  ? "One-time scheduled meal. No subscription required."
                  : draftPlanType === "weekly"
                    ? `Active for 7 days (${formatReadableDate(effectiveDraftDate)} to ${formatReadableDate(previewDates.endDate)}). Renewal opens on ${formatReadableDate(previewDates.renewalDate)}.`
                    : `Active for 1 month (${formatReadableDate(effectiveDraftDate)} to ${formatReadableDate(previewDates.endDate)}). Renewal opens on ${formatReadableDate(previewDates.renewalDate)}.`}
              </span>
            </div>

            {/* Continue CTA */}
            <button
              type="button"
              onClick={handleConfirmPlanModal}
              className="mt-5 w-full py-3.5 rounded-2xl text-base font-extrabold shadow-md hover:opacity-95 transition cursor-pointer"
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