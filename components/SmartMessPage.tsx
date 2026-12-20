"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { TrackedOrderItem } from "./OrderTracking";

export type MealPlanType = "today" | "weekly" | "monthly";
export type MealSlot = "Breakfast" | "Lunch" | "Dinner";
export type DietaryPreference = "veg" | "both";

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

const MEAL_SLOT_ORDER: MealSlot[] = ["Breakfast", "Lunch", "Dinner"];

function sortMealSlots(slots: MealSlot[]): MealSlot[] {
  return MEAL_SLOT_ORDER.filter((slot) => slots.includes(slot));
}

// Plan-specific whole-plan budget settings
const PLAN_BUDGET_CONFIG: Record<
  MealPlanType,
  {
    label: string;
    statLabel: string;
    days: number;
    discount: number;
    presets: number[];
    defaultBudget: number;
    minBudget: number;
    maxBudget: number;
  }
> = {
  today: {
    label: "Today's plan budget (₹)",
    statLabel: "Today's Food Budget",
    days: 1,
    discount: 0,
    presets: [100, 150, 250],
    defaultBudget: 150,
    minBudget: 40,
    maxBudget: 1500,
  },
  weekly: {
    label: "Weekly plan budget (₹)",
    statLabel: "Weekly Food Budget",
    days: 7,
    discount: 0.1,
    presets: [700, 1000, 1500],
    defaultBudget: 1000,
    minBudget: 250,
    maxBudget: 10000,
  },
  monthly: {
    label: "Monthly plan budget (₹)",
    statLabel: "Monthly Food Budget",
    days: 30,
    discount: 0.2,
    presets: [2500, 3000, 4500],
    defaultBudget: 3000,
    minBudget: 1000,
    maxBudget: 30000,
  },
};

interface SavedMessPlan {
  planType: MealPlanType;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  renewalDate: string; // YYYY-MM-DD
  selectedMeals: MealSlot[];
  mealTimes: Record<MealSlot, string>; // student-chosen HH:mm per slot
  address: string;
  mealBudget: number; // whole-plan budget in ₹ (today / 7-day / 30-day)
  dietaryPreference: DietaryPreference;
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
  windowLabel: string;
  meals: MessMeal[];
}

interface DayMealPlan {
  enabled: boolean;
  meals: Record<MealSlot, string>; // meal ID per slot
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
    windowLabel: "7:00 AM – 10:00 AM",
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
        name: "Poha & Sev",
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
        subtitle: "Light & healthy",
        price: 49,
        isVeg: true,
        slot: "Breakfast",
        image:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-aloo-paratha",
        name: "Aloo Paratha & Curd",
        restaurant: "Punjab Campus Tiffins",
        subtitle: "Filling morning pick",
        price: 65,
        isVeg: true,
        slot: "Breakfast",
        image:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-puri-bhaji",
        name: "Puri Bhaji",
        restaurant: "Annapurna Mess Express",
        subtitle: "Weekend classic",
        price: 69,
        isVeg: true,
        slot: "Breakfast",
        image:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-bread-omelette",
        name: "Bread Omelette",
        restaurant: "Campus Protein Kitchen",
        subtitle: "High protein",
        price: 59,
        isVeg: false,
        slot: "Breakfast",
        image:
          "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-chole-bhature",
        name: "Mini Chole Bhature",
        restaurant: "Punjab Campus Tiffins",
        subtitle: "Student popular",
        price: 79,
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
    windowLabel: "12:00 PM – 3:00 PM",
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
        name: "Dal Tadka & Rice",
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
        name: "Rajma Chawal",
        restaurant: "Punjab Campus Tiffins",
        subtitle: "Comfort classic",
        price: 79,
        isVeg: true,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-chole-rice",
        name: "Chole Chawal",
        restaurant: "Punjab Campus Tiffins",
        subtitle: "Student favourite",
        price: 89,
        isVeg: true,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-kadhi-chawal",
        name: "Kadhi Pakora & Rice",
        restaurant: "Homestyle Tiffins",
        subtitle: "Homestyle lunch",
        price: 75,
        isVeg: true,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-paneer-thali",
        name: "Paneer Butter Masala Thali",
        restaurant: "Campus Kitchen Partner",
        subtitle: "Chef special",
        price: 119,
        isVeg: true,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-chicken-curry-rice",
        name: "Chicken Curry & Rice",
        restaurant: "The Saffron Mess",
        subtitle: "High protein",
        price: 119,
        isVeg: false,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-curd-rice",
        name: "Curd Rice & Pickle",
        restaurant: "Udupi Hostel Express",
        subtitle: "Light & cooling",
        price: 65,
        isVeg: true,
        slot: "Lunch",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=320&q=80",
      },
    ],
  },
  {
    slot: "Dinner",
    title: "Dinner Recommendations",
    subtitle: "Comforting, homestyle dinners to end your day right",
    bgColor: "#F3F0FA",
    borderColor: "#E4DDF5",
    titleColor: "#332266",
    windowLabel: "7:00 PM – 11:00 PM",
    meals: [
      {
        id: "mess-roti-sabzi",
        name: "4 Roti & Seasonal Sabzi",
        restaurant: "Homestyle Tiffins",
        subtitle: "Mess dinner special",
        price: 79,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-dal-makhani-roti",
        name: "Dal Makhani & 3 Butter Roti",
        restaurant: "Punjab Campus Tiffins",
        subtitle: "Dinner favourite",
        price: 99,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-paneer-bhurji-roti",
        name: "Paneer Bhurji & 4 Phulka",
        restaurant: "Homestyle Tiffins",
        subtitle: "Protein-rich dinner",
        price: 109,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-dal-khichdi",
        name: "Dal Khichdi & Kadhi",
        restaurant: "Annapurna Mess Express",
        subtitle: "Light & comforting",
        price: 75,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-palak-paneer-roti",
        name: "Palak Paneer & 3 Roti",
        restaurant: "Campus Kitchen Partner",
        subtitle: "Wholesome dinner",
        price: 105,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-jeera-rice-dal",
        name: "Jeera Rice & Dal Fry",
        restaurant: "Annapurna Mess Express",
        subtitle: "Homestyle classic",
        price: 85,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-aloo-gobi-roti",
        name: "Aloo Gobi & 4 Tawa Roti",
        restaurant: "Homestyle Tiffins",
        subtitle: "Homely dinner",
        price: 79,
        isVeg: true,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-egg-curry-roti",
        name: "Egg Curry & 3 Roti",
        restaurant: "Campus Protein Kitchen",
        subtitle: "High-protein dinner",
        price: 99,
        isVeg: false,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=320&q=80",
      },
      {
        id: "mess-chicken-dinner-thali",
        name: "Homestyle Chicken Thali",
        restaurant: "The Saffron Mess",
        subtitle: "Special dinner",
        price: 129,
        isVeg: false,
        slot: "Dinner",
        image:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=320&q=80",
      },
    ],
  },
];

// Mon (0) to Sun (6) default weekly menu — unique dish every day
const INITIAL_WEEK_SCHEDULE: DayMealPlan[] = [
  {
    enabled: true,
    meals: {
      Breakfast: "mess-idli-sambar",
      Lunch: "mess-veg-thali",
      Dinner: "mess-roti-sabzi",
    },
  },
  {
    enabled: true,
    meals: {
      Breakfast: "mess-masala-dosa",
      Lunch: "mess-dal-rice",
      Dinner: "mess-dal-makhani-roti",
    },
  },
  {
    enabled: true,
    meals: {
      Breakfast: "mess-poha",
      Lunch: "mess-rajma-rice",
      Dinner: "mess-paneer-bhurji-roti",
    },
  },
  {
    enabled: true,
    meals: {
      Breakfast: "mess-aloo-paratha",
      Lunch: "mess-kadhi-chawal",
      Dinner: "mess-dal-khichdi",
    },
  },
  {
    enabled: true,
    meals: {
      Breakfast: "mess-upma",
      Lunch: "mess-chole-rice",
      Dinner: "mess-palak-paneer-roti",
    },
  },
  {
    enabled: true,
    meals: {
      Breakfast: "mess-puri-bhaji",
      Lunch: "mess-paneer-thali",
      Dinner: "mess-jeera-rice-dal",
    },
  },
  {
    enabled: true,
    meals: {
      Breakfast: "mess-chole-bhature",
      Lunch: "mess-curd-rice",
      Dinner: "mess-aloo-gobi-roti",
    },
  },
];

function getSectionMeals(
  slot: MealSlot,
  dietaryPreference: DietaryPreference = "both",
): MessMeal[] {
  const meals = MEAL_SECTIONS.find((s) => s.slot === slot)!.meals;
  return dietaryPreference === "veg" ? meals.filter((m) => m.isVeg) : meals;
}

function getMealById(
  slot: MealSlot,
  mealId: string,
  dietaryPreference: DietaryPreference = "both",
): MessMeal {
  const meals = getSectionMeals(slot, dietaryPreference);
  return meals.find((m) => m.id === mealId) ?? meals[0];
}

function calculateMinimumRequiredCost(
  planType: MealPlanType,
  selectedMeals: MealSlot[],
  dietaryPreference: DietaryPreference,
): number {
  if (selectedMeals.length === 0) return 0;
  const cfg = PLAN_BUDGET_CONFIG[planType];

  if (planType === "today") {
    return selectedMeals.reduce((sum, slot) => {
      const items = getSectionMeals(slot, dietaryPreference);
      return sum + Math.min(...items.map((m) => m.price));
    }, 0);
  }

  // Sum of the 7 cheapest unique dishes per slot for Mon–Sun variety
  const minWeekRaw = selectedMeals.reduce((sum, slot) => {
    const sorted = [...getSectionMeals(slot, dietaryPreference)].sort(
      (a, b) => a.price - b.price,
    );
    const sevenUnique = Array.from(
      { length: 7 },
      (_, idx) => sorted[idx % sorted.length],
    );
    return sum + sevenUnique.reduce((s, m) => s + m.price, 0);
  }, 0);

  const rawTotal =
    planType === "monthly" ? Math.round((minWeekRaw / 7) * 30) : minWeekRaw;
  return rawTotal - Math.round(rawTotal * cfg.discount);
}

/**
 * Auto-plans a Mon–Sun schedule where EVERY day (Mon–Sun) has a
 * completely different dish per meal slot, fitting within `totalPlanBudget`
 * whenever possible and respecting `dietaryPreference`.
 */
function buildBudgetOptimizedWeekSchedule(
  planType: MealPlanType,
  totalPlanBudget: number,
  selectedMeals: MealSlot[],
  dietaryPreference: DietaryPreference,
): DayMealPlan[] {
  const cfg = PLAN_BUDGET_CONFIG[planType];
  const activeSlots: MealSlot[] =
    selectedMeals.length > 0 ? sortMealSlots(selectedMeals) : ["Lunch"];

  const sortedBySlot: Record<MealSlot, MessMeal[]> = {
    Breakfast: [...getSectionMeals("Breakfast", dietaryPreference)].sort(
      (a, b) => a.price - b.price,
    ),
    Lunch: [...getSectionMeals("Lunch", dietaryPreference)].sort(
      (a, b) => a.price - b.price,
    ),
    Dinner: [...getSectionMeals("Dinner", dietaryPreference)].sort(
      (a, b) => a.price - b.price,
    ),
  };

  // Start with the 7 cheapest unique dishes per slot (zero repeats Mon–Sun)
  const schedule: DayMealPlan[] = Array.from({ length: 7 }, (_, dayIdx) => ({
    enabled: true,
    meals: {
      Breakfast:
        sortedBySlot.Breakfast[dayIdx % sortedBySlot.Breakfast.length].id,
      Lunch: sortedBySlot.Lunch[dayIdx % sortedBySlot.Lunch.length].id,
      Dinner: sortedBySlot.Dinner[dayIdx % sortedBySlot.Dinner.length].id,
    },
  }));

  const computePayable = (sched: DayMealPlan[]) => {
    const rawWeek = sched.reduce((sum, day) => {
      if (!day.enabled) return sum;
      return (
        sum +
        activeSlots.reduce(
          (s, slot) =>
            s + getMealById(slot, day.meals[slot], dietaryPreference).price,
          0,
        )
      );
    }, 0);
    const rawPlan =
      planType === "monthly" ? Math.round((rawWeek / 7) * 30) : rawWeek;
    return rawPlan - Math.round(rawPlan * cfg.discount);
  };

  // If budget allows more, upgrade days using ONLY unused dishes so every day stays unique
  for (const slot of activeSlots) {
    const items = sortedBySlot[slot];
    const usedIds = new Set(schedule.map((d) => d.meals[slot]));
    const unusedUpgrades = items.filter((m) => !usedIds.has(m.id));

    for (const upgrade of unusedUpgrades) {
      let targetDayIdx = -1;
      let lowestPrice = Infinity;
      for (let d = 0; d < 7; d++) {
        const curPrice = getMealById(
          slot,
          schedule[d].meals[slot],
          dietaryPreference,
        ).price;
        if (curPrice < upgrade.price && curPrice < lowestPrice) {
          lowestPrice = curPrice;
          targetDayIdx = d;
        }
      }

      if (targetDayIdx === -1) break;
      const prevId = schedule[targetDayIdx].meals[slot];
      schedule[targetDayIdx].meals[slot] = upgrade.id;

      if (computePayable(schedule) > totalPlanBudget) {
        schedule[targetDayIdx].meals[slot] = prevId;
        break;
      }
    }
  }

  return schedule;
}

/**
 * Auto-picks 1 recommended meal per selected slot for "Order Today"
 * whose combined price fits inside `todayBudget`, respecting `dietaryPreference`.
 */
function buildBudgetOptimizedTodayMeals(
  todayBudget: number,
  selectedMeals: MealSlot[],
  dietaryPreference: DietaryPreference,
): Record<MealSlot, MessMeal> {
  const activeSlots: MealSlot[] =
    selectedMeals.length > 0 ? sortMealSlots(selectedMeals) : ["Lunch"];
  const perMealTarget = todayBudget / activeSlots.length;

  const sortedBySlot: Record<MealSlot, MessMeal[]> = {
    Breakfast: [...getSectionMeals("Breakfast", dietaryPreference)].sort(
      (a, b) => a.price - b.price,
    ),
    Lunch: [...getSectionMeals("Lunch", dietaryPreference)].sort(
      (a, b) => a.price - b.price,
    ),
    Dinner: [...getSectionMeals("Dinner", dietaryPreference)].sort(
      (a, b) => a.price - b.price,
    ),
  };

  const chosen: Record<MealSlot, MessMeal> = {
    Breakfast: sortedBySlot.Breakfast[0],
    Lunch: sortedBySlot.Lunch[0],
    Dinner: sortedBySlot.Dinner[0],
  };

  MEAL_SLOT_ORDER.forEach((slot) => {
    const items = sortedBySlot[slot];
    const fitting = items.filter((m) => m.price <= perMealTarget);
    chosen[slot] =
      fitting.length > 0 ? fitting[fitting.length - 1] : items[0];
  });

  const getTotal = () =>
    activeSlots.reduce((sum, slot) => sum + chosen[slot].price, 0);

  let guard = 0;
  while (getTotal() > todayBudget && guard < 30) {
    guard++;
    let downgraded = false;
    for (const slot of activeSlots) {
      const items = sortedBySlot[slot];
      const idx = items.findIndex((m) => m.id === chosen[slot].id);
      if (idx > 0) {
        chosen[slot] = items[idx - 1];
        downgraded = true;
        if (getTotal() <= todayBudget) break;
      }
    }
    if (!downgraded) break;
  }

  return chosen;
}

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

// Always returns Monday of the week containing `iso` so days display Mon → Sun
function getMondayOfWeek(iso: string): string {
  const dt = parseISODate(iso);
  const day = dt.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  dt.setDate(dt.getDate() + diffToMonday);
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

function formatDayAndDateParts(iso: string): { weekday: string; date: string } {
  const dt = parseISODate(iso);
  return {
    weekday: dt.toLocaleDateString("en-IN", { weekday: "short" }),
    date: dt.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
  };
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
  const [todayISO, setTodayISO] = useState("");
  const tomorrowISO = useMemo(
    () => (todayISO ? addDays(todayISO, 1) : ""),
    [todayISO],
  );

  useEffect(() => {
    const today = toISODate(new Date());
    setTodayISO(today);
  }, []);

  // Active persisted plan (starts null -> all stats & options 0 until student sets them)
  const [activePlan, setActivePlan] = useState<SavedMessPlan | null>(null);
  const [showPlanModal, setShowPlanModal] = useState(true);
  const [isRenewalPrompt, setIsRenewalPrompt] = useState(false);

  // Low-budget warning pop-out state
  const [showLowBudgetWarning, setShowLowBudgetWarning] = useState(false);

  // Modal draft state — starts at 0 / empty by default so the student updates it
  const [draftPlanType, setDraftPlanType] = useState<MealPlanType>("today");
  const [draftDate, setDraftDate] = useState<string>("");
  const [draftAddress, setDraftAddress] = useState<string>(
    "Hostel Block B, Amity University Chhattisgarh",
  );
  const [draftSelectedMeals, setDraftSelectedMeals] = useState<MealSlot[]>([]);
  const [draftMealTimes, setDraftMealTimes] = useState<
    Record<MealSlot, string>
  >({
    Breakfast: "",
    Lunch: "",
    Dinner: "",
  });
  const [draftBudget, setDraftBudget] = useState<number>(0);
  const [isCustomBudget, setIsCustomBudget] = useState<boolean>(false);
  const [draftDietary, setDraftDietary] = useState<DietaryPreference>("both");
  const [timeValidationError, setTimeValidationError] = useState<string>("");

  // Selected meal per slot for "Order Today"
  const [selectedMealsBySlot, setSelectedMealsBySlot] = useState<
    Record<MealSlot, MessMeal>
  >({
    Breakfast: MEAL_SECTIONS[0].meals[0],
    Lunch: MEAL_SECTIONS[1].meals[0],
    Dinner: MEAL_SECTIONS[2].meals[0],
  });

  // Weekly / Monthly Mon–Sun customizable schedule
  const [weekSchedule, setWeekSchedule] = useState<DayMealPlan[]>(
    INITIAL_WEEK_SCHEDULE,
  );
  const [selectedMonthWeek, setSelectedMonthWeek] = useState<number>(1);
  // Starts collapsed (null) so only meal buttons show initially; tapping opens/closes Mon–Sun days
  const [expandedSlot, setExpandedSlot] = useState<MealSlot | null>(null);

  // Page filter pills (Order Today)
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  // Helper to auto-plan both Weekly/Monthly schedule & Today's meals
  const applyBudgetOptimization = (
    planType: MealPlanType,
    totalPlanBudget: number,
    selectedMeals: MealSlot[],
    dietaryPreference: DietaryPreference,
  ) => {
    const orderedMeals = sortMealSlots(selectedMeals);
    if (orderedMeals.length === 0 || totalPlanBudget <= 0) return;
    const cfg = PLAN_BUDGET_CONFIG[planType];
    const optimizedWeek = buildBudgetOptimizedWeekSchedule(
      planType,
      totalPlanBudget,
      orderedMeals,
      dietaryPreference,
    );
    setWeekSchedule(optimizedWeek);

    const dailyTarget =
      planType === "today"
        ? totalPlanBudget
        : Math.round(totalPlanBudget / cfg.days);
    setSelectedMealsBySlot(
      buildBudgetOptimizedTodayMeals(
        dailyTarget,
        orderedMeals,
        dietaryPreference,
      ),
    );
  };

  // Load saved plan if present; otherwise open modal with all options at 0
  useEffect(() => {
    if (!todayISO) return;
    if (!draftDate) setDraftDate(tomorrowISO);
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setShowPlanModal(true);
        setIsRenewalPrompt(false);
        return;
      }

      const parsed = JSON.parse(raw) as Partial<SavedMessPlan>;
      if (
        !parsed ||
        !parsed.planType ||
        !Array.isArray(parsed.selectedMeals) ||
        parsed.selectedMeals.length === 0 ||
        !parsed.mealBudget
      ) {
        setShowPlanModal(true);
        return;
      }

      const cfg = PLAN_BUDGET_CONFIG[parsed.planType];
      const dietary: DietaryPreference =
        parsed.dietaryPreference === "veg" ? "veg" : "both";
      const orderedMeals = sortMealSlots(parsed.selectedMeals);
      const normalizedPlan: SavedMessPlan = {
        planType: parsed.planType,
        startDate: parsed.startDate || todayISO,
        endDate: parsed.endDate || todayISO,
        renewalDate: parsed.renewalDate || "",
        selectedMeals: orderedMeals,
        mealTimes: parsed.mealTimes || {
          Breakfast: "",
          Lunch: "",
          Dinner: "",
        },
        address:
          parsed.address || "Hostel Block B, Amity University Chhattisgarh",
        mealBudget: parsed.mealBudget,
        dietaryPreference: dietary,
      };

      applyBudgetOptimization(
        normalizedPlan.planType,
        normalizedPlan.mealBudget,
        normalizedPlan.selectedMeals,
        normalizedPlan.dietaryPreference,
      );

      if (normalizedPlan.planType === "today") {
        setActivePlan(normalizedPlan);
        setShowPlanModal(false);
        setIsRenewalPrompt(false);
        return;
      }

      const needsRenewal = Boolean(
        normalizedPlan.renewalDate && todayISO >= normalizedPlan.renewalDate,
      );

      if (needsRenewal) {
        setActivePlan(normalizedPlan);
        setDraftPlanType(normalizedPlan.planType);
        setDraftDate(todayISO);
        setDraftAddress(normalizedPlan.address);
        setDraftSelectedMeals(orderedMeals);
        setDraftMealTimes(normalizedPlan.mealTimes);
        setDraftBudget(normalizedPlan.mealBudget);
        setDraftDietary(normalizedPlan.dietaryPreference);
        setIsCustomBudget(!cfg.presets.includes(normalizedPlan.mealBudget));
        setIsRenewalPrompt(true);
        setShowPlanModal(true);
      } else {
        setActivePlan(normalizedPlan);
        setShowPlanModal(false);
        setIsRenewalPrompt(false);
      }
    } catch {
      setShowPlanModal(true);
    }
  }, [todayISO, tomorrowISO]);

  const openModalToChangePlan = (preselect?: MealPlanType) => {
    const planToSelect = preselect ?? activePlan?.planType ?? "today";
    const cfg = PLAN_BUDGET_CONFIG[planToSelect];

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
      setDraftSelectedMeals(sortMealSlots(activePlan.selectedMeals));
      setDraftMealTimes(activePlan.mealTimes);
      setDraftDietary(activePlan.dietaryPreference);

      if (activePlan.planType === planToSelect) {
        setDraftBudget(activePlan.mealBudget);
        setIsCustomBudget(!cfg.presets.includes(activePlan.mealBudget));
      } else {
        setDraftBudget(0);
        setIsCustomBudget(false);
      }
    } else {
      setDraftSelectedMeals([]);
      setDraftBudget(0);
      setDraftDietary("both");
      setIsCustomBudget(false);
    }

    setTimeValidationError("");
    setShowLowBudgetWarning(false);
    setIsRenewalPrompt(false);
    setShowPlanModal(true);
  };

  const handleDraftPlanChange = (nextPlan: MealPlanType) => {
    setDraftPlanType(nextPlan);
    setDraftDate(nextPlan === "today" ? tomorrowISO : todayISO);
    setDraftBudget(0);
    setIsCustomBudget(false);
    setTimeValidationError("");
    setShowLowBudgetWarning(false);
  };

  const toggleMealSlot = (slot: MealSlot) => {
    setTimeValidationError("");
    setDraftSelectedMeals((prev) =>
      sortMealSlots(
        prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot],
      ),
    );
  };

  const handleTimeChange = (slot: MealSlot, value: string) => {
    setTimeValidationError("");
    setDraftMealTimes((prev) => ({
      ...prev,
      [slot]: value,
    }));
  };

  // Minimum required cost for current modal draft selections
  const draftMinRequiredCost = useMemo(
    () =>
      calculateMinimumRequiredCost(
        draftPlanType,
        draftSelectedMeals,
        draftDietary,
      ),
    [draftPlanType, draftSelectedMeals, draftDietary],
  );

  const isDraftBudgetBelowMin =
    draftBudget > 0 &&
    draftSelectedMeals.length > 0 &&
    draftBudget < draftMinRequiredCost;

  const commitPlan = (budgetToSave: number) => {
    const startDate = draftDate || todayISO;
    const { endDate, renewalDate } = computePlanDates(draftPlanType, startDate);
    const orderedMeals = sortMealSlots(draftSelectedMeals);

    const newPlan: SavedMessPlan = {
      planType: draftPlanType,
      startDate,
      endDate,
      renewalDate,
      selectedMeals: orderedMeals,
      mealTimes: draftMealTimes,
      address:
        draftAddress.trim() || "Hostel Block B, Amity University Chhattisgarh",
      mealBudget: budgetToSave,
      dietaryPreference: draftDietary,
    };

    setActivePlan(newPlan);
    applyBudgetOptimization(
      newPlan.planType,
      newPlan.mealBudget,
      newPlan.selectedMeals,
      newPlan.dietaryPreference,
    );
    setShowLowBudgetWarning(false);
    setShowPlanModal(false);
    setIsRenewalPrompt(false);
    setTimeValidationError("");
    setActiveFilters([]);
    setExpandedSlot(null);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newPlan));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleConfirmPlanModal = () => {
    const orderedDraftMeals = sortMealSlots(draftSelectedMeals);
    if (orderedDraftMeals.length === 0) {
      setTimeValidationError("Please select at least one meal slot.");
      return;
    }

    for (const slot of orderedDraftMeals) {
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

    if (!draftBudget || draftBudget <= 0) {
      setTimeValidationError(
        "Please select or enter a budget for your meal plan.",
      );
      return;
    }

    // Pop out a warning if chosen budget is below the minimum required cost
    if (draftBudget < draftMinRequiredCost) {
      setShowLowBudgetWarning(true);
      return;
    }

    commitPlan(draftBudget);
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter],
    );
  };

  const hasSavedPlan = Boolean(activePlan);
  const currentPlanType: MealPlanType = activePlan?.planType ?? "today";
  const currentDietary: DietaryPreference =
    activePlan?.dietaryPreference ?? "both";
  const activePlanCfg = PLAN_BUDGET_CONFIG[currentPlanType];
  // Always strictly ordered: Breakfast → Lunch → Dinner
  const activeSlots: MealSlot[] = activePlan
    ? sortMealSlots(activePlan.selectedMeals)
    : [];

  // Single-day plan total (Order Today) — 0 when no meals selected
  const planTotal = activeSlots.reduce(
    (sum, slot) => sum + selectedMealsBySlot[slot].price,
    0,
  );
  const savedAmount =
    planTotal > 0 ? Math.max(15, Math.round(planTotal * 0.1)) : 0;

  // Weekly & Monthly Mon–Sun schedule calculations
  const planStartISO = activePlan?.startDate || tomorrowISO;
  const weekMondayISO = useMemo(
    () => getMondayOfWeek(planStartISO),
    [planStartISO],
  );
  const isMonthly = currentPlanType === "monthly";
  const isSubscriptionPlan =
    currentPlanType === "weekly" || currentPlanType === "monthly";

  const enabledDays = weekSchedule.filter((d) => d.enabled);
  const enabledDaysCount = hasSavedPlan ? enabledDays.length : 0;
  const weeklySubtotal = hasSavedPlan
    ? enabledDays.reduce((sum, day) => {
        const daySum = activeSlots.reduce(
          (s, slot) =>
            s + getMealById(slot, day.meals[slot], currentDietary).price,
          0,
        );
        return sum + daySum;
      }, 0)
    : 0;

  // Scale 7-day schedule to 30 days for Monthly Plan
  const totalDaysCount = isMonthly
    ? Math.round((enabledDaysCount / 7) * 30)
    : enabledDaysCount;
  const totalMealsCount = totalDaysCount * activeSlots.length;
  const subscriptionSubtotal = isMonthly
    ? Math.round((weeklySubtotal / 7) * 30)
    : weeklySubtotal;
  const discountRate = activePlanCfg.discount;
  const subscriptionDiscount = Math.round(subscriptionSubtotal * discountRate);
  const subscriptionPayable = Math.max(
    0,
    subscriptionSubtotal - subscriptionDiscount,
  );
  const avgMealPrice =
    totalMealsCount > 0
      ? Math.round(subscriptionSubtotal / totalMealsCount)
      : 0;

  const subscriptionEndISO = isMonthly
    ? addDays(addOneMonth(planStartISO), -1)
    : addDays(weekMondayISO, 6);

  // Minimum possible cost for current saved plan
  const minPossiblePlanCost = useMemo(
    () =>
      calculateMinimumRequiredCost(
        currentPlanType,
        activeSlots,
        currentDietary,
      ),
    [currentPlanType, activeSlots, currentDietary],
  );

  // Whole-plan budget stats — all 0 by default until student updates their plan
  const totalBudget = activePlan?.mealBudget ?? 0;
  const dailyBudget =
    totalBudget > 0 ? Math.round(totalBudget / activePlanCfg.days) : 0;
  const perMealBudgetTarget =
    totalBudget > 0 && activeSlots.length > 0
      ? Math.round(
          totalBudget /
            (1 - activePlanCfg.discount) /
            (activePlanCfg.days * activeSlots.length),
        )
      : 0;
  const spentAmount = hasSavedPlan
    ? isSubscriptionPlan
      ? subscriptionPayable
      : planTotal
    : 0;
  const remainingDiff = totalBudget - spentAmount;
  const isOverBudget = hasSavedPlan && remainingDiff < 0;
  const remainingAmount = Math.max(0, remainingDiff);
  const usedPercent =
    totalBudget > 0
      ? Math.min(100, Math.round((spentAmount / totalBudget) * 100))
      : 0;

  const toggleDayEnabled = (dayIdx: number) => {
    setWeekSchedule((prev) => {
      const enabledCount = prev.filter((d) => d.enabled).length;
      if (prev[dayIdx].enabled && enabledCount <= 1) return prev;
      return prev.map((day, i) =>
        i === dayIdx ? { ...day, enabled: !day.enabled } : day,
      );
    });
  };

  const updateDayMeal = (dayIdx: number, slot: MealSlot, mealId: string) => {
    setWeekSchedule((prev) =>
      prev.map((day, i) =>
        i === dayIdx
          ? { ...day, meals: { ...day.meals, [slot]: mealId } }
          : day,
      ),
    );
  };

  // Filter & budget-sort sections for Order Today (respects Veg Only preference)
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
      meals: section.meals
        .filter((meal) => {
          if (currentDietary === "veg" && !meal.isVeg) return false;
          if (activeFilters.includes("Under ₹70") && meal.price > 70)
            return false;
          if (activeFilters.includes("Under ₹100") && meal.price > 100)
            return false;
          if (activeFilters.includes("Veg") && !meal.isVeg) return false;
          if (activeFilters.includes("Non-Veg") && meal.isVeg) return false;
          return true;
        })
        .sort((a, b) => {
          if (perMealBudgetTarget <= 0) return a.price - b.price;
          const aFits = a.price <= perMealBudgetTarget ? 0 : 1;
          const bFits = b.price <= perMealBudgetTarget ? 0 : 1;
          if (aFits !== bFits) return aFits - bFits;
          return a.price - b.price;
        }),
    }));
  }, [
    activeSlots,
    activeFilters,
    mealTypeFilterPills,
    perMealBudgetTarget,
    currentDietary,
  ]);

  const effectiveDraftDate = draftDate || todayISO;
  const previewDates = useMemo(
    () => computePlanDates(draftPlanType, effectiveDraftDate),
    [draftPlanType, effectiveDraftDate],
  );

  const handleConfirmTodaysPlan = () => {
    if (!hasSavedPlan || activeSlots.length === 0) {
      openModalToChangePlan();
      return;
    }
    if (isSubscriptionPlan) {
      handleConfirmSubscriptionPlan();
      return;
    }
    const chosenNames = activeSlots
      .map((slot) => selectedMealsBySlot[slot].name)
      .join(" + ");
    const firstMeal = selectedMealsBySlot[activeSlots[0] || "Breakfast"];

    onProceedWithMeal({
      id: `mess-plan-today-${activeSlots.join("-").toLowerCase()}`,
      name: `${chosenNames} (Smart Mess · ${activeSlots.join(", ")})`,
      restaurant: firstMeal.restaurant,
      price: planTotal,
      image: firstMeal.image,
      quantity: 1,
    });
  };

  const handleConfirmSubscriptionPlan = () => {
    if (!hasSavedPlan || activeSlots.length === 0) {
      openModalToChangePlan();
      return;
    }
    const firstSlot = activeSlots[0] || "Breakfast";
    const firstMeal = getMealById(
      firstSlot,
      weekSchedule[0].meals[firstSlot],
      currentDietary,
    );
    const label = isMonthly ? "Monthly Mess Plan" : "Weekly Mess Plan";

    onProceedWithMeal({
      id: `mess-plan-${currentPlanType}-${activeSlots.join("-").toLowerCase()}`,
      name: `${label} (${totalMealsCount} Meals · ${activeSlots.join(", ")})`,
      restaurant: firstMeal.restaurant,
      price: subscriptionPayable,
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

  const draftCfg = PLAN_BUDGET_CONFIG[draftPlanType];
  const draftPerDay =
    draftBudget > 0 ? Math.round(draftBudget / draftCfg.days) : 0;
  const draftPerMeal =
    draftBudget > 0 && draftSelectedMeals.length > 0
      ? Math.round(draftBudget / (draftCfg.days * draftSelectedMeals.length))
      : 0;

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
          {/* UPPER PART */}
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
                    {hasSavedPlan && (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold ${
                          currentDietary === "veg"
                            ? "bg-[#E8F8F0] text-[#168A5B]"
                            : "bg-[#F4F5F7] text-[#3D4152]"
                        }`}
                      >
                        {currentDietary === "veg"
                          ? "🌿 Veg Only"
                          : "🍽️ Veg & Non-Veg"}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => openModalToChangePlan()}
                      className="text-xs font-bold text-[#FF5200] hover:underline cursor-pointer ml-auto"
                    >
                      Edit Schedule / Budget
                    </button>
                  </div>
                  <p className="text-sm text-[#686B78] mt-1">
                    Affordable student meal plans auto-planned within your
                    budget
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
                          {activePlanCfg.statLabel}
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
                          stroke={isOverBudget ? "#FDE2E1" : "#D6EFE4"}
                          strokeWidth="5"
                        />
                        <circle
                          cx="20"
                          cy="20"
                          r={ringRadius}
                          fill="none"
                          stroke={isOverBudget ? "#E53935" : "#1BA672"}
                          strokeWidth="5"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringDashOffset}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div>
                        <p className="text-[11px] font-semibold text-[#686B78] leading-tight">
                          Planned Cost
                        </p>
                        <p className="text-lg font-extrabold text-[#1C1C1C]">
                          ₹{spentAmount.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>

                    <div className="sm:border-r sm:border-orange-200/70 sm:pr-3">
                      <p className="text-[11px] font-semibold text-[#686B78] leading-tight">
                        {isOverBudget ? "Over Budget" : "Remaining"}
                      </p>
                      <p
                        className={`text-lg font-extrabold ${
                          isOverBudget ? "text-[#E53935]" : "text-[#1BA672]"
                        }`}
                      >
                        {isOverBudget
                          ? `-₹${Math.abs(remainingDiff).toLocaleString("en-IN")}`
                          : `₹${remainingAmount.toLocaleString("en-IN")}`}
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
                          Daily Avg. Budget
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
                  const active = hasSavedPlan && currentPlanType === card.id;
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
                {activeSlots.length === 0 ? (
                  <p className="text-xs font-medium text-[#686B78] text-center py-2">
                    No meals selected yet. Set your plan &amp; budget to begin.
                  </p>
                ) : (
                  activeSlots.map((slot) => {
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
                  })
                )}

                <div className="border-t border-orange-200/70 pt-2.5 flex items-center justify-between text-sm font-extrabold text-[#1C1C1C]">
                  <span>Plan Total</span>
                  <span>₹{planTotal}</span>
                </div>
              </div>

              {/* Budget Fit Indicator for Order Today */}
              {hasSavedPlan && !isSubscriptionPlan && planTotal > totalBudget ? (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 flex items-center justify-between gap-2 text-xs text-amber-900">
                  <span className="font-semibold">
                    Over ₹{totalBudget} budget by ₹{planTotal - totalBudget}
                  </span>
                  {planTotal > minPossiblePlanCost && (
                    <button
                      type="button"
                      onClick={() =>
                        applyBudgetOptimization(
                          currentPlanType,
                          totalBudget,
                          activeSlots,
                          currentDietary,
                        )
                      }
                      className="shrink-0 rounded-lg font-extrabold cursor-pointer"
                      style={{
                        backgroundColor: "#FF5200",
                        color: "#FFFFFF",
                        padding: "4px 10px",
                        fontSize: "11px",
                      }}
                    >
                      Auto-Fit ✨
                    </button>
                  )}
                </div>
              ) : (
                <div className="rounded-xl bg-[#E8F8F0] px-3 py-2 text-center text-xs font-extrabold text-[#168A5B]">
                  {!hasSavedPlan
                    ? "Set your meals & budget to see savings"
                    : !isSubscriptionPlan
                      ? `✓ Within your ₹${totalBudget} budget (₹${Math.max(0, totalBudget - planTotal)} left)`
                      : `🏷️ ₹${savedAmount} saved with Smart Mess!`}
                </div>
              )}

              {/* Confirm CTA */}
              <button
                type="button"
                onClick={handleConfirmTodaysPlan}
                className="w-full py-3 rounded-xl text-sm font-extrabold shadow-sm hover:opacity-95 transition cursor-pointer"
                style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
              >
                {!hasSavedPlan
                  ? "Choose a Meal Plan"
                  : currentPlanType === "monthly"
                    ? "Confirm Monthly Plan"
                    : currentPlanType === "weekly"
                      ? "Confirm Weekly Plan"
                      : "Confirm Today's Plan"}
              </button>
            </aside>
          </div>

          {/* LOWER SECTION: Weekly / Monthly Interactive Tap-to-Expand Builder vs. Order Today */}
          {isSubscriptionPlan && hasSavedPlan ? (
            <div className="space-y-4 pt-1">
              {/* 2-Step Progress Bar */}
              <div className="flex items-center justify-center gap-4 sm:gap-6 py-1">
                <div className="flex items-center gap-2.5 pb-1.5 border-b-2 border-[#FF5200]">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold"
                    style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                  >
                    1
                  </span>
                  <span className="text-sm font-extrabold text-[#C84300]">
                    {isMonthly
                      ? "Build Your Month's Plan"
                      : "Build Your Week's Plan"}
                  </span>
                </div>

                <div className="w-12 sm:w-20 h-px bg-gray-300" />

                <button
                  type="button"
                  onClick={handleConfirmSubscriptionPlan}
                  className="flex items-center gap-2 pb-1.5 text-sm font-semibold text-[#686B78] hover:text-[#1C1C1C] transition cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-gray-200 text-[#686B78] flex items-center justify-center text-xs font-extrabold">
                    2
                  </span>
                  <span>Review &amp; Pay</span>
                </button>
              </div>

              {/* Builder Card (8 cols) + Your Weekly/Monthly Plan Summary (4 cols) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left: Meal Type Buttons -> Tap to Open/Close Mon–Sun Days */}
                <section className="lg:col-span-8 bg-white rounded-3xl p-5 border border-black/6 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#FFF0E6] text-[#FF5200] flex items-center justify-center shrink-0">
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
                        <h2 className="text-lg font-extrabold text-[#1C1C1C] leading-tight">
                          {isMonthly
                            ? "Select Your Meals for the Month"
                            : "Select Your Meals for the Week"}
                        </h2>
                        <p className="text-xs text-[#686B78] mt-0.5">
                          Auto-planned with a different dish every day within ₹
                          {totalBudget.toLocaleString("en-IN")} (
                          {currentDietary === "veg"
                            ? "Veg Only"
                            : "Veg & Non-Veg"}
                          ).
                        </p>
                      </div>
                    </div>

                    {isMonthly && (
                      <div className="flex items-center gap-1.5 bg-[#F4F5F7] p-1 rounded-xl">
                        {[1, 2, 3, 4].map((wk) => (
                          <button
                            key={wk}
                            type="button"
                            onClick={() => setSelectedMonthWeek(wk)}
                            className="px-2.5 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer"
                            style={
                              selectedMonthWeek === wk
                                ? {
                                    backgroundColor: "#FF5200",
                                    color: "#FFFFFF",
                                  }
                                : {
                                    backgroundColor: "transparent",
                                    color: "#3D4152",
                                  }
                            }
                          >
                            Week {wk}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Meal Type Selector Buttons (Always Breakfast → Lunch → Dinner) */}
                  <div
                    className="grid gap-3"
                    style={{
                      gridTemplateColumns: `repeat(${Math.max(1, activeSlots.length)}, minmax(0, 1fr))`,
                    }}
                  >
                    {activeSlots.map((slot) => {
                      const section = MEAL_SECTIONS.find(
                        (s) => s.slot === slot,
                      )!;
                      const isExpanded = expandedSlot === slot;
                      const chosenTime = activePlan?.mealTimes[slot];
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() =>
                            setExpandedSlot((prev) =>
                              prev === slot ? null : slot,
                            )
                          }
                          className={`group rounded-2xl px-4 py-3.5 border text-left cursor-pointer transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-md ${
                            isExpanded
                              ? "shadow-md ring-2 ring-[#FF5200]/35 -translate-y-0.5"
                              : ""
                          }`}
                          style={{
                            backgroundColor: section.bgColor,
                            borderColor: isExpanded
                              ? "#FF5200"
                              : section.borderColor,
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="transition-transform duration-200 group-hover:scale-125">
                                {renderSlotIcon(slot, "w-5 h-5")}
                              </span>
                              <span
                                className="text-base font-extrabold"
                                style={{ color: section.titleColor }}
                              >
                                {slot}
                              </span>
                            </div>

                            <span
                              className={`w-6 h-6 rounded-full bg-white/80 flex items-center justify-center transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                              style={{ color: section.titleColor }}
                            >
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.6"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </span>
                          </div>

                          <p className="text-[11px] font-semibold text-[#686B78] mt-1">
                            {chosenTime
                              ? `Delivery: ${formatTime12h(chosenTime)}`
                              : section.windowLabel}
                          </p>
                          <p
                            className="text-[11px] font-bold mt-1.5"
                            style={{ color: "#FF5200" }}
                          >
                            {isExpanded
                              ? "Tap to hide Mon–Sun ▲"
                              : "Tap to customize Mon–Sun ▼"}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Collapsible Mon → Sun Days Panel */}
                  {expandedSlot && (() => {
                    const activeSection = MEAL_SECTIONS.find(
                      (s) => s.slot === expandedSlot,
                    )!;
                    const allowedOptions = getSectionMeals(
                      expandedSlot,
                      currentDietary,
                    );
                    return (
                      <div
                        className="rounded-2xl p-4 border space-y-2.5 transition-all duration-300"
                        style={{
                          backgroundColor: activeSection.bgColor,
                          borderColor: activeSection.borderColor,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 pb-1">
                          <div className="flex items-center gap-2">
                            {renderSlotIcon(expandedSlot, "w-4 h-4")}
                            <h3
                              className="text-sm font-extrabold"
                              style={{ color: activeSection.titleColor }}
                            >
                              {expandedSlot} Menu (Mon – Sun)
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => setExpandedSlot(null)}
                            className="text-xs font-bold text-[#686B78] hover:text-[#1C1C1C] cursor-pointer"
                          >
                            Close ✕
                          </button>
                        </div>

                        <div className="space-y-2">
                          {weekSchedule.map((day, dayIdx) => {
                            const offsetDays = isMonthly
                              ? (selectedMonthWeek - 1) * 7 + dayIdx
                              : dayIdx;
                            const dayISO = addDays(weekMondayISO, offsetDays);
                            const { weekday, date } =
                              formatDayAndDateParts(dayISO);
                            const currentMeal = getMealById(
                              expandedSlot,
                              day.meals[expandedSlot],
                              currentDietary,
                            );

                            return (
                              <div
                                key={dayIdx}
                                className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white rounded-2xl px-3.5 py-2 border border-black/6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm hover:border-[#FF5200]/60 ${
                                  day.enabled ? "opacity-100" : "opacity-55"
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleDayEnabled(dayIdx)}
                                  className="flex items-center gap-3 text-left cursor-pointer sm:min-w-[130px]"
                                >
                                  <span
                                    className={`w-5 h-5 rounded-md flex items-center justify-center border-2 transition shrink-0 ${
                                      day.enabled
                                        ? "border-[#FF5200]"
                                        : "border-gray-300 bg-white"
                                    }`}
                                    style={
                                      day.enabled
                                        ? {
                                            backgroundColor: "#FF5200",
                                            color: "#FFFFFF",
                                          }
                                        : undefined
                                    }
                                  >
                                    {day.enabled && (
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

                                  <div className="leading-tight">
                                    <p className="text-sm font-extrabold text-[#1C1C1C]">
                                      {weekday}
                                    </p>
                                    <p className="text-[11px] font-semibold text-[#686B78]">
                                      {date}
                                    </p>
                                  </div>
                                </button>

                                <div className="flex flex-1 items-center gap-3 min-w-0">
                                  <img
                                    src={currentMeal.image}
                                    alt={currentMeal.name}
                                    className="w-11 h-9 rounded-xl object-cover shrink-0 transition-transform duration-200 group-hover:scale-110"
                                  />
                                  <select
                                    disabled={!day.enabled}
                                    value={currentMeal.id}
                                    onChange={(e) =>
                                      updateDayMeal(
                                        dayIdx,
                                        expandedSlot,
                                        e.target.value,
                                      )
                                    }
                                    aria-label={`${weekday} ${expandedSlot}`}
                                    className="w-full bg-[#FAFAFC] border border-gray-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold text-[#1C1C1C] focus:outline-none focus:border-[#FF5200] cursor-pointer"
                                  >
                                    {allowedOptions.map((opt) => (
                                      <option key={opt.id} value={opt.id}>
                                        {opt.name} — ₹{opt.price} (
                                        {opt.isVeg ? "Veg" : "Non-Veg"}
                                        {perMealBudgetTarget > 0 &&
                                        opt.price <= perMealBudgetTarget
                                          ? " · Budget Fit"
                                          : ""}
                                        )
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}
                </section>

                {/* Right: Your Weekly / Monthly Plan Summary Card */}
                <aside className="lg:col-span-4 bg-white rounded-3xl p-5 border border-black/6 shadow-[0_8px_28px_rgba(2,6,12,0.06)] space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-lg bg-[#FFF0E6] text-[#FF5200] flex items-center justify-center shrink-0">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          viewBox="0 0 24 24"
                        >
                          <rect x="3" y="4" width="18" height="17" rx="3" />
                          <path d="M8 2v4M16 2v4M3 10h18" />
                        </svg>
                      </span>
                      <h2 className="text-lg font-extrabold text-[#1C1C1C]">
                        {isMonthly ? "Your Monthly Plan" : "Your Weekly Plan"}
                      </h2>
                    </div>

                    <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#FFF0E6] text-[#C84300]">
                      Budget: ₹{totalBudget.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs border-b border-gray-100 pb-3.5">
                    <div className="flex items-center gap-2 text-[#1C1C1C] font-bold">
                      <span className="text-[#FF5200]">📅</span>
                      <span>
                        {formatDayAndDateParts(
                          isMonthly ? planStartISO : weekMondayISO,
                        ).date}{" "}
                        – {formatDayAndDateParts(subscriptionEndISO).date}
                      </span>
                      <span className="text-[#686B78] font-medium">
                        ({totalDaysCount} {totalDaysCount === 1 ? "Day" : "Days"}
                        )
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[#1C1C1C] font-bold">
                      <span className="text-[#FF5200]">🍴</span>
                      <span>{totalMealsCount} Meals</span>
                      <span className="text-[#686B78] font-medium truncate">
                        (
                        {activeSlots
                          .map((s) => `${totalDaysCount} ${s}`)
                          .join(" • ")}
                        )
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[#686B78] font-medium">
                        Avg. Meal Price
                      </span>
                      <span className="font-extrabold text-[#1C1C1C]">
                        ₹{avgMealPrice}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#686B78] font-medium">
                        Total ({totalDaysCount} Days)
                      </span>
                      <span className="font-extrabold text-[#1C1C1C]">
                        ₹{subscriptionSubtotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#168A5B] font-bold">
                      <span>
                        Plan Discount ({isMonthly ? "20%" : "10%"})
                      </span>
                      <span>
                        - ₹{subscriptionDiscount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* Payable Amount Highlight */}
                  <div className="rounded-2xl bg-[#FFF2E8] border border-[#FFE0CC] px-4 py-3 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-[#B83B00]">
                      Payable Amount
                    </span>
                    <span className="text-lg font-extrabold text-[#B83B00]">
                      ₹{subscriptionPayable.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Live Whole-Plan Budget Check */}
                  {isOverBudget ? (
                    <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2.5 space-y-1.5 text-xs text-amber-900">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold">
                          ⚠️ Price exceeds your ₹
                          {totalBudget.toLocaleString("en-IN")} budget by ₹
                          {Math.abs(remainingDiff).toLocaleString("en-IN")}
                        </span>
                        {subscriptionPayable > minPossiblePlanCost && (
                          <button
                            type="button"
                            onClick={() =>
                              applyBudgetOptimization(
                                currentPlanType,
                                totalBudget,
                                activeSlots,
                                currentDietary,
                              )
                            }
                            className="shrink-0 rounded-lg font-extrabold cursor-pointer"
                            style={{
                              backgroundColor: "#FF5200",
                              color: "#FFFFFF",
                              padding: "4px 10px",
                              fontSize: "11px",
                            }}
                          >
                            Auto-Fit ✨
                          </button>
                        )}
                      </div>
                      {totalBudget < minPossiblePlanCost && (
                        <p className="text-[11px] text-amber-800 leading-snug">
                          Minimum required for {activeSlots.length}{" "}
                          {activeSlots.length === 1 ? "meal" : "meals"}/day is ₹
                          {minPossiblePlanCost.toLocaleString("en-IN")}. Showing
                          our most affordable menu — or edit your budget.
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl bg-[#E8F8F0] px-3 py-2 text-center text-xs font-extrabold text-[#168A5B]">
                      ✓ Fits within your ₹{totalBudget.toLocaleString("en-IN")}{" "}
                      budget (₹{remainingAmount.toLocaleString("en-IN")} buffer
                      left) 🎉
                    </div>
                  )}

                  {/* Review & Pay CTA */}
                  <button
                    type="button"
                    onClick={handleConfirmSubscriptionPlan}
                    className="w-full py-3.5 rounded-2xl text-sm font-extrabold shadow-sm hover:opacity-95 transition cursor-pointer"
                    style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                  >
                    Review &amp; Pay →
                  </button>
                </aside>
              </div>
            </div>
          ) : (
            /* ORDER TODAY VIEW: Filter Pills + Single-Day Recommendation Bands */
            <>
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
                  .filter((pill) => {
                    if (currentDietary === "veg" && pill.id === "Non-Veg") {
                      return false;
                    }
                    if (["Breakfast", "Lunch", "Dinner"].includes(pill.id)) {
                      return activeSlots.includes(pill.id as MealSlot);
                    }
                    return true;
                  })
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

              {/* Meal-Specific Recommendation Bands */}
              <div className="space-y-4">
                {visibleSections.length === 0 ? (
                  <div className="bg-white rounded-3xl p-8 border border-black/5 text-center space-y-2">
                    <p className="text-base font-extrabold text-[#1C1C1C]">
                      No meals configured yet
                    </p>
                    <p className="text-xs text-[#686B78]">
                      Click &ldquo;Edit Schedule / Budget&rdquo; to pick your
                      meals, dietary preference, and budget.
                    </p>
                  </div>
                ) : (
                  visibleSections.map((section) => (
                    <section
                      key={section.slot}
                      className="rounded-3xl p-4 sm:p-5 border transition-all duration-200 hover:shadow-md"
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
                            const fitsBudget =
                              perMealBudgetTarget > 0 &&
                              meal.price <= perMealBudgetTarget;
                            return (
                              <div
                                key={meal.id}
                                className={`group bg-white rounded-2xl p-3 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex items-center gap-3 ${
                                  isSelected
                                    ? "border-[#FF5200] ring-2 ring-[#FF5200]/15 shadow-sm"
                                    : "border-black/8 hover:border-[#FF5200]/40"
                                }`}
                              >
                                <img
                                  src={meal.image}
                                  alt={meal.name}
                                  className="w-[72px] h-[68px] rounded-xl object-cover shrink-0 bg-gray-100 transition-transform duration-200 group-hover:scale-105"
                                />

                                <div className="flex-1 min-w-0">
                                  <h3 className="text-[14px] font-extrabold text-[#1C1C1C] leading-snug truncate">
                                    {meal.name}
                                  </h3>
                                  <div className="flex items-center gap-1.5 mt-0.5">
                                    <p className="text-[11px] font-medium text-[#686B78] truncate">
                                      {meal.subtitle}
                                    </p>
                                    {fitsBudget && (
                                      <span className="shrink-0 rounded-full bg-[#E8F8F0] px-1.5 py-0.5 text-[9px] font-extrabold text-[#168A5B]">
                                        Fits Budget
                                      </span>
                                    )}
                                  </div>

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
                                      {isSelected
                                        ? "Selected ✓"
                                        : "Choose Meal"}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  ))
                )}
              </div>
            </>
          )}
        </main>
      </div>

      {/* Choose a Meal Plan Modal */}
      {showPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-[2px] overflow-y-auto">
          <div className="bg-white w-full max-w-[720px] rounded-[28px] shadow-2xl border border-gray-100 p-6 sm:p-7 my-auto relative">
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
                    onClick={() => handleDraftPlanChange(plan.id)}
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
                  {draftSelectedMeals.length} selected · Choose time within
                  limit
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

            {/* Dietary Preference Row (Veg Only vs Veg & Non-Veg) */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-base">🥗</span>
                <span className="text-sm font-extrabold text-[#1C1C1C]">
                  Food preference
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDraftDietary("veg")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    draftDietary === "veg"
                      ? "border-[#1BA672] bg-[#E8F8F0] text-[#168A5B]"
                      : "border-gray-200 bg-white text-[#3D4152] hover:border-gray-300"
                  }`}
                >
                  🌿 Veg Only
                </button>
                <button
                  type="button"
                  onClick={() => setDraftDietary("both")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    draftDietary === "both"
                      ? "border-[#FF5200] bg-[#FFF4EE] text-[#FF5200]"
                      : "border-gray-200 bg-white text-[#3D4152] hover:border-gray-300"
                  }`}
                >
                  🍽️ Veg &amp; Non-Veg
                </button>
              </div>
            </div>

            {/* Plan-Aware Whole-Plan Budget Row */}
            <div className="mt-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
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
                    {draftCfg.label}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {draftCfg.presets.map((amt) => {
                    const active = !isCustomBudget && draftBudget === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setIsCustomBudget(false);
                          setDraftBudget(amt);
                          setTimeValidationError("");
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-sm font-bold border transition cursor-pointer ${
                          active
                            ? "border-[#FF5200] bg-[#FFF4EE] text-[#FF5200]"
                            : "border-gray-200 bg-white text-[#1C1C1C] hover:border-gray-300"
                        }`}
                      >
                        ₹{amt.toLocaleString("en-IN")}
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
                        min={1}
                        max={draftCfg.maxBudget}
                        value={draftBudget || ""}
                        onChange={(e) => {
                          setTimeValidationError("");
                          setDraftBudget(
                            e.target.value === "" ? 0 : Number(e.target.value),
                          );
                        }}
                        placeholder="0"
                        className="w-20 bg-transparent text-sm font-bold text-[#1C1C1C] focus:outline-none"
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

              {/* Live Budget Breakdown or Low-Budget Inline Warning */}
              {isDraftBudgetBelowMin ? (
                <div className="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 flex items-start gap-2 text-xs text-amber-900">
                  <span className="text-sm shrink-0">⚠️</span>
                  <p className="leading-snug">
                    <span className="font-extrabold">
                      Budget is below minimum required:
                    </span>{" "}
                    For {draftSelectedMeals.length}{" "}
                    {draftSelectedMeals.length === 1 ? "meal" : "meals"}/day (
                    {draftCfg.days} {draftCfg.days === 1 ? "day" : "days"}), the
                    lowest plan cost is{" "}
                    <span className="font-extrabold">
                      ₹{draftMinRequiredCost.toLocaleString("en-IN")}
                    </span>
                    . Your final price may be higher than ₹
                    {draftBudget.toLocaleString("en-IN")}.
                  </p>
                </div>
              ) : draftBudget > 0 && draftSelectedMeals.length > 0 ? (
                <p className="text-xs text-[#686B78]">
                  Auto-plans{" "}
                  <span className="font-bold text-[#1C1C1C]">
                    {draftCfg.days * draftSelectedMeals.length} meals
                  </span>{" "}
                  ({draftCfg.days} {draftCfg.days === 1 ? "day" : "days"})
                  within{" "}
                  <span className="font-bold text-[#1BA672]">
                    ₹{draftBudget.toLocaleString("en-IN")}
                  </span>{" "}
                  (~₹{draftPerDay}/day • ~₹{draftPerMeal}/meal
                  {draftCfg.discount > 0
                    ? ` after ${draftCfg.discount * 100}% off`
                    : ""}
                  )
                </p>
              ) : (
                <p className="text-xs text-[#686B78]">
                  Current budget: <span className="font-bold">₹0</span> — select
                  your meal(s) and choose a budget above to auto-plan your menu.
                </p>
              )}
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

      {/* Low-Budget Warning Pop-Out Dialog */}
      {showLowBudgetWarning && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="bg-white w-full max-w-[440px] rounded-3xl shadow-2xl border border-amber-200 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <span className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-xl shrink-0">
                ⚠️
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[#1C1C1C] leading-tight">
                  Budget Is Lower Than Minimum
                </h3>
                <p className="text-xs text-[#686B78] mt-1 leading-relaxed">
                  You set a budget of{" "}
                  <strong className="text-[#1C1C1C]">
                    ₹{draftBudget.toLocaleString("en-IN")}
                  </strong>
                  , but the lowest possible cost for{" "}
                  <strong className="text-[#1C1C1C]">
                    {draftSelectedMeals.length}{" "}
                    {draftSelectedMeals.length === 1 ? "meal" : "meals"}/day
                  </strong>{" "}
                  ({draftDietary === "veg" ? "Veg Only" : "Veg & Non-Veg"}) over{" "}
                  {draftCfg.days} {draftCfg.days === 1 ? "day" : "days"} is{" "}
                  <strong className="text-[#FF5200]">
                    ₹{draftMinRequiredCost.toLocaleString("en-IN")}
                  </strong>
                  . Your actual total price may be higher.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF9F5] border border-[#FCE7D9] p-3 flex items-center justify-between text-xs">
              <div>
                <p className="text-[#686B78] font-medium">Your Budget</p>
                <p className="text-base font-extrabold text-[#E53935]">
                  ₹{draftBudget.toLocaleString("en-IN")}
                </p>
              </div>
              <span className="text-gray-400 font-bold">→</span>
              <div className="text-right">
                <p className="text-[#686B78] font-medium">Minimum Required</p>
                <p className="text-base font-extrabold text-[#1BA672]">
                  ₹{draftMinRequiredCost.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setDraftBudget(draftMinRequiredCost);
                  commitPlan(draftMinRequiredCost);
                }}
                className="w-full py-3 rounded-xl text-sm font-extrabold shadow-sm hover:opacity-95 transition cursor-pointer"
                style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
              >
                Update Budget to ₹{draftMinRequiredCost.toLocaleString("en-IN")}{" "}
                &amp; Continue
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setShowLowBudgetWarning(false)}
                  className="py-2.5 rounded-xl text-xs font-extrabold border border-gray-200 bg-white text-[#3D4152] hover:bg-gray-50 transition cursor-pointer"
                >
                  Go Back &amp; Edit
                </button>
                <button
                  type="button"
                  onClick={() => commitPlan(draftBudget)}
                  className="py-2.5 rounded-xl text-xs font-extrabold border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition cursor-pointer"
                >
                  Continue Anyway
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}