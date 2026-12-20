"use client";

import React, { useEffect, useState } from "react";
import OrderConfirmedTracking from "./OrderConfirmedTracking";
import SmartAddOnCheckout from "./SmartAddOnCheckout";

export interface TrackedOrderItem {
  id: string | number;
  name: string;
  restaurant: string;
  price: number;
  image?: string;
  quantity?: number;
}

export interface SmartAddOnItem {
  id: string;
  name: string;
  subtitle: string;
  category: "same" | "route";
  price: number;
  image: string;
}

type MessMealSlot = "Breakfast" | "Lunch" | "Dinner";
type MessPlanType = "today" | "weekly" | "monthly";

interface SavedDishSnapshot {
  name: string;
  price: number;
  image: string;
  restaurant?: string;
}

interface SavedDaySchedule {
  enabled: boolean;
  dateISO: string;
  meals: Partial<Record<MessMealSlot, SavedDishSnapshot>>;
}

interface SavedMessPlan {
  planType?: MessPlanType;
  startDate?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  selectedMeals?: MessMealSlot[];
  mealTimes?: Partial<Record<MessMealSlot, string>>;
  address?: string;
  todayMeals?: Partial<Record<MessMealSlot, SavedDishSnapshot>>;
  weeklySchedule?: SavedDaySchedule[];
}

interface ScheduledDish {
  name: string;
  price: number;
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
  logoType: "coffee" | "text";
  logoLabel: string;
  items: SmartAddOnItem[];
}

interface OrderTrackingProps {
  items: TrackedOrderItem[];
  onBack: () => void;
  onAddItemsAndContinue?: (
    selectedAddOns: { item: SmartAddOnItem; qty: number }[],
  ) => void;
  onOpenAddOns?: (
    selectedAddOns: { item: SmartAddOnItem; qty: number }[],
  ) => void;
  isMessOrder?: boolean;
}

const MESS_PLAN_STORAGE_KEY = "swiggy_smart_mess_plan_v2";
const MEAL_SLOT_ORDER: MessMealSlot[] = ["Breakfast", "Lunch", "Dinner"];

const DEFAULT_MEAL_TIMES: Record<MessMealSlot, string> = {
  Breakfast: "07:00",
  Lunch: "12:30",
  Dinner: "19:30",
};

const MESS_DAILY_MENU: Record<MessMealSlot, ScheduledDish[]> = {
  Breakfast: [
    {
      name: "Idli & Sambar",
      price: 49,
      image:
        "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Masala Dosa",
      price: 69,
      image:
        "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Kanda Poha & Chai",
      price: 49,
      image:
        "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Aloo Paratha & Curd",
      price: 65,
      image:
        "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Medu Vada & Chutney",
      price: 55,
      image:
        "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Rava Upma & Coffee",
      price: 52,
      image:
        "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Chole Bhature Mini",
      price: 75,
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=240&q=80",
    },
  ],
  Lunch: [
    {
      name: "Homestyle Veg Thali",
      price: 85,
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Rajma Chawal Bowl",
      price: 75,
      image:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Dal Tadka & Jeera Rice",
      price: 79,
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Paneer Butter Masala Meal",
      price: 109,
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Veg Dum Biryani & Raita",
      price: 99,
      image:
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Kadhi Pakora & Rice",
      price: 72,
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Chole Kulche Platter",
      price: 89,
      image:
        "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=240&q=80",
    },
  ],
  Dinner: [
    {
      name: "Paneer Rice Bowl",
      price: 95,
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Dal Makhani & 3 Roti",
      price: 89,
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Aloo Gobi & 4 Tawa Roti",
      price: 79,
      image:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Veg Khichdi & Kadhi",
      price: 75,
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Palak Paneer & Phulka",
      price: 99,
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Veg Pulao & Dal Fry",
      price: 85,
      image:
        "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=240&q=80",
    },
    {
      name: "Mix Veg Curry & Paratha",
      price: 89,
      image:
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=240&q=80",
    },
  ],
};

function parseLocalDate(isoDate?: string): Date {
  if (isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    const [y, m, d] = isoDate.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow;
}

function formatTime12h(hhmm?: string): string {
  if (!hhmm || !hhmm.includes(":")) return "7:00 AM";
  const [hRaw, mRaw] = hhmm.split(":").map(Number);
  const period = hRaw >= 12 ? "PM" : "AM";
  const hour12 = hRaw % 12 || 12;
  return `${hour12}:${String(mRaw).padStart(2, "0")} ${period}`;
}

function formatDateRange(start: Date, end: Date, isSingleDay: boolean): string {
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  if (isSingleDay) {
    return `${start.getDate()} ${monthNames[start.getMonth()]} ${start.getFullYear()}`;
  }
  if (
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear()
  ) {
    return `${start.getDate()}–${end.getDate()} ${monthNames[start.getMonth()]} ${start.getFullYear()}`;
  }
  return `${start.getDate()} ${monthNames[start.getMonth()]} – ${end.getDate()} ${monthNames[end.getMonth()]} ${end.getFullYear()}`;
}

function getRelativeDayLabel(target: Date): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.round(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  return target.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function inferSlotsFromOrderItems(items: TrackedOrderItem[]): MessMealSlot[] {
  const combined = items.map((i) => `${i.id} ${i.name}`).join(" ");
  const matched = MEAL_SLOT_ORDER.filter((slot) =>
    new RegExp(`\\b${slot}\\b`, "i").test(combined),
  );
  return matched.length > 0 ? matched : ["Lunch"];
}

const SMART_ADDONS: SmartAddOnItem[] = [
  {
    id: "addon-chicken-65",
    name: "Chicken 65",
    subtitle: "Same restaurant",
    category: "same",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: "addon-gulab-jamun",
    name: "Gulab Jamun",
    subtitle: "Same restaurant",
    category: "same",
    price: 39,
    image:
      "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: "addon-brownie",
    name: "Brownie",
    subtitle: "Same restaurant",
    category: "same",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: "addon-cold-coffee",
    name: "Cold Coffee",
    subtitle: "Same restaurant",
    category: "same",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=240&q=80",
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
    logoType: "coffee",
    logoLabel: "CB",
    items: [
      {
        id: "route-cold-coffee",
        name: "Cold Coffee",
        subtitle: "Cafe Brew House",
        category: "route",
        price: 79,
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-choco-brownie",
        name: "Chocolate Brownie",
        subtitle: "Cafe Brew House",
        category: "route",
        price: 59,
        image:
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-french-fries",
        name: "French Fries",
        subtitle: "Cafe Brew House",
        category: "route",
        price: 69,
        image:
          "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=240&q=80",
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
    logoTextColor: "#1F2937",
    logoType: "text",
    logoLabel: "The Snack Spot",
    items: [
      {
        id: "route-veg-sandwich",
        name: "Veg Sandwich",
        subtitle: "The Snack Spot",
        category: "route",
        price: 89,
        image:
          "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-paneer-roll",
        name: "Paneer Roll",
        subtitle: "The Snack Spot",
        category: "route",
        price: 99,
        image:
          "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-masala-fries",
        name: "Masala Fries",
        subtitle: "The Snack Spot",
        category: "route",
        price: 69,
        image:
          "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=240&q=80",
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
    logoBg: "#15803D",
    logoTextColor: "#FFFFFF",
    logoType: "text",
    logoLabel: "Fresh Bites",
    items: [
      {
        id: "route-mango-juice",
        name: "Mango Juice",
        subtitle: "Fresh Bites",
        category: "route",
        price: 118,
        image:
          "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-fruit-bowl",
        name: "Fruit Bowl",
        subtitle: "Fresh Bites",
        category: "route",
        price: 129,
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=240&q=80",
      },
      {
        id: "route-sweet-lassi",
        name: "Sweet Lassi",
        subtitle: "Fresh Bites",
        category: "route",
        price: 79,
        image:
          "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=240&q=80",
      },
    ],
  },
];

export default function OrderTracking({
  items,
  onBack,
  onAddItemsAndContinue,
  onOpenAddOns,
  isMessOrder: isMessOrderProp,
}: OrderTrackingProps) {
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [activeTab, setActiveTab] = useState<"same" | "route">("same");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [orderItems, setOrderItems] = useState<TrackedOrderItem[]>(items);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [showInstructions, setShowInstructions] = useState(false);
  const [instructions, setInstructions] = useState("");
  const [callingPartner, setCallingPartner] = useState(false);
  const [checkoutAddOns, setCheckoutAddOns] = useState<
    { item: SmartAddOnItem; qty: number }[] | null
  >(null);
  const [confirmedAddOns, setConfirmedAddOns] = useState<
    { item: SmartAddOnItem; qty: number }[] | null
  >(null);

  // Mess-specific scheduled confirmation state
  const [savedMessPlan, setSavedMessPlan] = useState<SavedMessPlan | null>(
    null,
  );
  const [selectedWeekIdx, setSelectedWeekIdx] = useState(0);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [messOutForDelivery, setMessOutForDelivery] = useState(false);

  // Detect Smart Mess orders
  const isMessOrder =
    isMessOrderProp ??
    orderItems.some(
      (item) =>
        String(item.id).startsWith("mess-") ||
        /mess/i.test(item.name) ||
        /mess/i.test(item.restaurant),
    );

  const [handoverCode, setHandoverCode] = useState<string>("");
  const [codeCopied, setCodeCopied] = useState(false);

  useEffect(() => {
    setOrderItems(items);
  }, [items]);

  // Load saved Smart Mess plan from localStorage & generate 4-digit handover code
  useEffect(() => {
    if (!isMessOrder) {
      setHandoverCode("");
      setSavedMessPlan(null);
      setMessOutForDelivery(false);
      return;
    }

    const uniqueCode = String(Math.floor(1000 + Math.random() * 9000));
    setHandoverCode(uniqueCode);
    setSelectedWeekIdx(0);
    setSelectedDayIdx(0);

    try {
      const raw = window.localStorage.getItem(MESS_PLAN_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedMessPlan;
        setSavedMessPlan(parsed);
      } else {
        setSavedMessPlan(null);
      }
    } catch {
      setSavedMessPlan(null);
    }
  }, [isMessOrder, items]);

  useEffect(() => {
    if (isMessOrder || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isMessOrder, secondsLeft]);

  const handleCopyCode = async () => {
    if (!handoverCode) return;
    try {
      await navigator.clipboard.writeText(handoverCode);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const restaurantName = orderItems[0]?.restaurant || "Golden Juice Centre";
  const totalItemCount = orderItems.reduce(
    (sum, item) => sum + (item.quantity ?? 1),
    0,
  );
  const orderTime = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const visibleAddOns = SMART_ADDONS.slice(0, 4);

  const allAddOnItems = [
    ...SMART_ADDONS,
    ...ROUTE_RESTAURANTS.flatMap((r) => r.items),
  ];

  const selectedAddOnList = allAddOnItems
    .filter((a) => (quantities[a.id] || 0) > 0)
    .map((item) => ({
      item,
      qty: quantities[item.id],
    }));

  const addOnCount = selectedAddOnList.reduce((sum, entry) => sum + entry.qty, 0);
  const addOnTotal = selectedAddOnList.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0,
  );

  const itemTotal = orderItems.reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 1),
    0,
  );
  const gstCharges = Math.max(10, Math.round(itemTotal * 0.05));
  const totalPaid = itemTotal + gstCharges;

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  const handleConfirmAddItems = () => {
    if (onOpenAddOns) {
      onOpenAddOns(selectedAddOnList);
      setQuantities({});
      return;
    }
    setCheckoutAddOns(selectedAddOnList);
    setQuantities({});
  };

  if (checkoutAddOns) {
    return (
      <SmartAddOnCheckout
        mainItems={items}
        initialAddOns={checkoutAddOns}
        onBack={() => setCheckoutAddOns(null)}
        onGoHome={onBack}
        onProceedToFinal={(finalAddOns) => {
          if (finalAddOns.length > 0) {
            setOrderItems((prev) => {
              const next = [...prev];
              for (const entry of finalAddOns) {
                const idx = next.findIndex((i) => i.id === entry.item.id);
                if (idx >= 0) {
                  next[idx] = {
                    ...next[idx],
                    quantity: (next[idx].quantity ?? 1) + entry.qty,
                  };
                } else {
                  next.push({
                    id: entry.item.id,
                    name: entry.item.name,
                    restaurant:
                      entry.item.category === "same"
                        ? restaurantName
                        : entry.item.subtitle,
                    price: entry.item.price,
                    image: entry.item.image,
                    quantity: entry.qty,
                  });
                }
              }
              return next;
            });
          }
          onAddItemsAndContinue?.(finalAddOns);
          setCheckoutAddOns(null);
          setConfirmedAddOns(finalAddOns);
        }}
      />
    );
  }

  if (confirmedAddOns) {
    return (
      <OrderConfirmedTracking
        mainItems={items}
        addOnItems={confirmedAddOns}
        onBack={() => setConfirmedAddOns(null)}
        onGoHome={onBack}
      />
    );
  }

  // Shared Top Swiggy Navbar
  const renderNavbar = () => (
    <header className="sticky top-0 z-30 bg-white border-b border-black/5">
      <div className="max-w-[1280px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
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
          <span
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold"
            style={{ backgroundColor: "#FFF0E6", color: "#FF5200" }}
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            Orders
          </span>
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
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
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
          <div className="w-9 h-9 rounded-full bg-[#E9EBF0] flex items-center justify-center text-[#3D4152]">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );

  // ============================================================================
  // SMART MESS POST-PAYMENT VIEW (Connected directly to Smart Mess subscription)
  // ============================================================================
  if (isMessOrder && !messOutForDelivery) {
    const inferredPlanType: MessPlanType =
      savedMessPlan?.planType ??
      (orderItems.some(
        (i) => String(i.id).includes("monthly") || /monthly/i.test(i.name),
      )
        ? "monthly"
        : orderItems.some(
              (i) => String(i.id).includes("today") || /today/i.test(i.name),
            )
          ? "today"
          : "weekly");

    const isSingleDayPlan = inferredPlanType === "today";
    const isMonthlyPlan = inferredPlanType === "monthly";

    const planLabel = isMonthlyPlan
      ? "Monthly plan"
      : isSingleDayPlan
        ? "Single-day meal"
        : "Weekly plan";

    const startDateObj = parseLocalDate(savedMessPlan?.startDate);
    const endDateObj = savedMessPlan?.endDate
      ? parseLocalDate(savedMessPlan.endDate)
      : (() => {
          const d = new Date(startDateObj);
          d.setDate(
            d.getDate() +
              (isMonthlyPlan ? 29 : isSingleDayPlan ? 0 : 6),
          );
          return d;
        })();

    const dateRangeLabel = formatDateRange(
      startDateObj,
      endDateObj,
      isSingleDayPlan,
    );

    // Strictly show ONLY the slots the user selected in Smart Mess
    const activeSlots: MessMealSlot[] =
      savedMessPlan?.selectedMeals && savedMessPlan.selectedMeals.length > 0
        ? MEAL_SLOT_ORDER.filter((slot) =>
            savedMessPlan.selectedMeals?.includes(slot),
          )
        : inferSlotsFromOrderItems(orderItems);

    const deliveryAddress =
      savedMessPlan?.address?.trim() || "Campus hostel gate";

    type ScheduledDayEntry = {
      dayShort: string;
      dateNum: number;
      monthShort: string;
      dateObj: Date;
      savedDay: SavedDaySchedule | null;
      templateIdx: number;
    };

    const savedTemplate = savedMessPlan?.weeklySchedule ?? [];

    // Build all scheduled days across the plan (1 day, 7 days, or full month)
    const allScheduledDays: ScheduledDayEntry[] = (() => {
      if (isSingleDayPlan) {
        return [
          {
            dayShort: startDateObj.toLocaleDateString("en-US", {
              weekday: "short",
            }),
            dateNum: startDateObj.getDate(),
            monthShort: startDateObj.toLocaleDateString("en-US", {
              month: "short",
            }),
            dateObj: startDateObj,
            savedDay: null,
            templateIdx: 0,
          },
        ];
      }

      if (isMonthlyPlan) {
        const diffDays = Math.round(
          (endDateObj.getTime() - startDateObj.getTime()) /
            (1000 * 60 * 60 * 24),
        );
        const totalSpanDays = Math.min(31, Math.max(28, diffDays + 1));
        const list: ScheduledDayEntry[] = [];

        for (let i = 0; i < totalSpanDays; i++) {
          const dt = new Date(startDateObj);
          dt.setDate(startDateObj.getDate() + i);
          const templateDay =
            savedTemplate.length > 0
              ? savedTemplate[i % savedTemplate.length]
              : null;
          if (templateDay && !templateDay.enabled) continue;

          list.push({
            dayShort: dt.toLocaleDateString("en-US", { weekday: "short" }),
            dateNum: dt.getDate(),
            monthShort: dt.toLocaleDateString("en-US", { month: "short" }),
            dateObj: dt,
            savedDay: templateDay,
            templateIdx: i % 7,
          });
        }
        return list;
      }

      // Weekly plan
      const enabledSavedDays = savedTemplate.filter((d) => d.enabled);
      if (enabledSavedDays.length > 0) {
        return enabledSavedDays.map((day, idx) => {
          const dt = parseLocalDate(day.dateISO);
          return {
            dayShort: dt.toLocaleDateString("en-US", { weekday: "short" }),
            dateNum: dt.getDate(),
            monthShort: dt.toLocaleDateString("en-US", { month: "short" }),
            dateObj: dt,
            savedDay: day,
            templateIdx: idx % 7,
          };
        });
      }

      return Array.from({ length: 7 }, (_, idx) => {
        const dt = new Date(startDateObj);
        dt.setDate(startDateObj.getDate() + idx);
        return {
          dayShort: dt.toLocaleDateString("en-US", { weekday: "short" }),
          dateNum: dt.getDate(),
          monthShort: dt.toLocaleDateString("en-US", { month: "short" }),
          dateObj: dt,
          savedDay: null,
          templateIdx: idx % 7,
        };
      });
    })();

    // Group Monthly days into Weeks (7 days per week)
    const weekChunks: ScheduledDayEntry[][] = [];
    for (let i = 0; i < allScheduledDays.length; i += 7) {
      weekChunks.push(allScheduledDays.slice(i, i + 7));
    }

    const safeWeekIdx = Math.min(
      selectedWeekIdx,
      Math.max(0, weekChunks.length - 1),
    );
    const visibleDayPills = isMonthlyPlan
      ? (weekChunks[safeWeekIdx] ?? [])
      : allScheduledDays;

    const safeDayIdx = Math.min(
      selectedDayIdx,
      Math.max(0, visibleDayPills.length - 1),
    );
    const activeDayEntry = visibleDayPills[safeDayIdx] ?? allScheduledDays[0];

    const getMealsForEntry = (entry: ScheduledDayEntry | undefined) => {
      const idxForMenu = entry?.templateIdx ?? 0;
      return activeSlots.map((slot) => {
        const savedSlotDish = isSingleDayPlan
          ? savedMessPlan?.todayMeals?.[slot]
          : entry?.savedDay?.meals?.[slot];

        const fallbackDish =
          MESS_DAILY_MENU[slot][idxForMenu % MESS_DAILY_MENU[slot].length];

        const isSingleItemFallback =
          !savedSlotDish &&
          isSingleDayPlan &&
          orderItems.length === 1 &&
          activeSlots.length === 1;

        const dishName =
          savedSlotDish?.name ||
          (isSingleItemFallback
            ? orderItems[0].name.replace(/\s*\(Smart Mess.*?\)\s*$/i, "")
            : fallbackDish.name);
        const dishPrice =
          savedSlotDish?.price ??
          (isSingleItemFallback ? orderItems[0].price : fallbackDish.price);
        const dishImage =
          savedSlotDish?.image ||
          (isSingleItemFallback && orderItems[0].image) ||
          fallbackDish.image;

        const timeStr = formatTime12h(
          savedMessPlan?.mealTimes?.[slot] || DEFAULT_MEAL_TIMES[slot],
        );

        return {
          slot,
          dishName,
          dishPrice,
          dishImage,
          timeStr,
        };
      });
    };

    const mealsForSelectedDay = getMealsForEntry(activeDayEntry);
    // Keep "Next meal" pinned to the very first scheduled day of the plan
    const firstDayEntry = allScheduledDays[0];
    const firstScheduledMeal = getMealsForEntry(firstDayEntry)[0];
    const nextMealDateObj = firstDayEntry?.dateObj ?? startDateObj;
    const nextMealDayLabel = getRelativeDayLabel(nextMealDateObj);

    const progressSteps = [
      { label: "Payment successful", done: true },
      { label: "Meal scheduled", done: true },
      { label: "Preparing meal", done: false },
      { label: "Out for delivery", done: false },
      { label: "Delivered", done: false },
    ];

    return (
      <div className="min-h-screen bg-[#F4F5F7] text-[#02060C] flex flex-col">
        {renderNavbar()}

        <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6">
          {/* Back Row */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#3D4152] hover:text-[#FF5200] transition cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center shadow-2xs">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </span>
              <span>Back to Home</span>
            </button>

            <span className="text-[12px] font-semibold text-[#686B78]">
              Booked at {orderTime}
            </span>
          </div>

          {/* 2-Column Confirmed Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT COLUMN: Confirmation Banner + Scheduled Meals */}
            <div className="lg:col-span-8 space-y-5">
              {/* Confirmation Banner Card */}
              <section
                className="rounded-2xl border p-5 sm:p-6 shadow-xs"
                style={{
                  backgroundColor: "#EBF9F3",
                  borderColor: "#CBEFE0",
                }}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 shadow-xs"
                    style={{ backgroundColor: "#1BA672", color: "#FFFFFF" }}
                  >
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <div>
                    <h1 className="text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#02060C] leading-tight">
                      {isSingleDayPlan
                        ? "Meal order confirmed!"
                        : "Meal plan confirmed!"}
                    </h1>
                    <p className="text-[14px] font-medium text-[#3D4152] mt-0.5">
                      {isSingleDayPlan
                        ? "Your scheduled meal is booked and paid for."
                        : "Your meals are booked and paid for."}
                    </p>
                  </div>
                </div>

                {/* Inner Summary Bar */}
                <div className="mt-5 bg-white rounded-xl border border-black/5 px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x divide-black/10 text-[13.5px] font-bold">
                  <div className="flex items-center gap-2 sm:pr-4 text-[#02060C]">
                    <svg
                      className="w-4 h-4 text-[#3D4152] shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                    <span>{planLabel}</span>
                  </div>

                  <div className="flex items-center gap-2 sm:px-4 text-[#02060C]">
                    <svg
                      className="w-4 h-4 text-[#3D4152] shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                    <span>{dateRangeLabel}</span>
                  </div>

                  <div
                    className="flex items-center gap-2 sm:pl-4"
                    style={{ color: "#1BA672" }}
                  >
                    <svg
                      className="w-4 h-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" />
                    </svg>
                    <span>Payment successful</span>
                  </div>
                </div>
              </section>

              {/* Meals Section: Multi-day "Upcoming meals" ONLY for Weekly/Monthly subscriptions */}
              <section className="space-y-4">
                {!isSingleDayPlan ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-[20px] font-extrabold tracking-tight text-[#02060C]">
                          Upcoming meals
                        </h2>
                        {isMonthlyPlan && (
                          <p className="text-[12px] font-semibold text-[#686B78] mt-0.5">
                            {allScheduledDays.length} scheduled days across{" "}
                            {weekChunks.length} weeks
                          </p>
                        )}
                      </div>

                      {/* Week Switcher for Monthly Plan */}
                      {isMonthlyPlan && weekChunks.length > 1 && (
                        <div className="flex flex-wrap items-center gap-1 bg-white p-1 rounded-xl border border-black/8 shadow-2xs">
                          {weekChunks.map((chunk, wIdx) => {
                            const isActiveWeek = wIdx === safeWeekIdx;
                            const firstInChunk = chunk[0];
                            const lastInChunk = chunk[chunk.length - 1];
                            const rangeTitle =
                              firstInChunk && lastInChunk
                                ? `${firstInChunk.dateNum} ${firstInChunk.monthShort} – ${lastInChunk.dateNum} ${lastInChunk.monthShort}`
                                : `Week ${wIdx + 1}`;
                            return (
                              <button
                                key={wIdx}
                                type="button"
                                title={rangeTitle}
                                onClick={() => {
                                  setSelectedWeekIdx(wIdx);
                                  setSelectedDayIdx(0);
                                }}
                                className="px-3 py-1.5 rounded-lg text-[12px] font-extrabold transition cursor-pointer"
                                style={
                                  isActiveWeek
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
                                Week {wIdx + 1}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Day Selector Strip (Subscriptions only) */}
                    <div
                      className="grid gap-2"
                      style={{
                        gridTemplateColumns: `repeat(${Math.min(Math.max(visibleDayPills.length, 1), 7)}, minmax(0, 1fr))`,
                      }}
                    >
                      {visibleDayPills.map((pill, idx) => {
                        const isActive = idx === safeDayIdx;
                        return (
                          <button
                            key={`${safeWeekIdx}-${idx}`}
                            type="button"
                            onClick={() => setSelectedDayIdx(idx)}
                            className="rounded-xl py-2.5 px-2 text-center transition cursor-pointer border"
                            style={
                              isActive
                                ? {
                                    backgroundColor: "#FF5200",
                                    borderColor: "#FF5200",
                                    color: "#FFFFFF",
                                  }
                                : {
                                    backgroundColor: "#FFFFFF",
                                    borderColor: "rgba(2,6,12,0.08)",
                                    color: "#282C3F",
                                  }
                            }
                          >
                            <div
                              className={`text-[12px] font-semibold ${
                                isActive ? "text-white/90" : "text-[#686B78]"
                              }`}
                            >
                              {pill.dayShort}
                            </div>
                            <div className="text-[16px] font-extrabold mt-0.5 leading-none">
                              {pill.dateNum}
                            </div>
                            {isMonthlyPlan && (
                              <div
                                className={`text-[10px] font-bold mt-1 uppercase tracking-wide ${
                                  isActive ? "text-white/85" : "text-[#9CA3AF]"
                                }`}
                              >
                                {pill.monthShort}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <h2 className="text-[20px] font-extrabold tracking-tight text-[#02060C]">
                    {mealsForSelectedDay.length === 1
                      ? "Your scheduled meal"
                      : "Your scheduled meals"}
                  </h2>
                )}

                {/* Scheduled Meal Rows (Strictly selected slots only) */}
                <div className="space-y-3">
                  {mealsForSelectedDay.map((meal) => (
                    <div
                      key={meal.slot}
                      className="bg-white rounded-2xl border border-black/5 shadow-2xs p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={meal.dishImage}
                          alt={meal.dishName}
                          className="w-20 h-16 rounded-xl object-cover shrink-0 bg-[#F4F5F7]"
                        />
                        <div className="min-w-0">
                          <div className="text-[16px] font-extrabold text-[#02060C] leading-snug">
                            {meal.slot}
                          </div>
                          <div className="text-[13.5px] font-medium text-[#686B78] truncate">
                            {meal.dishName}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 sm:gap-4 sm:border-l sm:border-black/10 sm:pl-4">
                        <div className="flex items-center gap-1.5 text-[13.5px] font-semibold text-[#282C3F]">
                          <svg
                            className="w-4 h-4 text-[#686B78]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                          </svg>
                          <span>{meal.timeStr}</span>
                        </div>

                        <span className="text-[15px] font-extrabold text-[#02060C]">
                          ₹{meal.dishPrice}
                        </span>

                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-bold"
                            style={{
                              backgroundColor: "#E6F8F1",
                              color: "#138A5B",
                            }}
                          >
                            ✓ Paid
                          </span>
                          <span
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-bold"
                            style={{
                              backgroundColor: "#FFF2E8",
                              color: "#FF5200",
                            }}
                          >
                            <svg
                              className="w-3.5 h-3.5"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                            >
                              <rect x="3" y="4" width="18" height="18" rx="2" />
                              <path d="M16 2v4M8 2v4M3 10h18" />
                            </svg>
                            Scheduled
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN: Next Meal + Progress Stepper + Info Notice + Receipt CTA */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-black/5 shadow-xs p-5 space-y-5">
              <div>
                <h2 className="text-[19px] font-extrabold tracking-tight text-[#02060C] mb-3.5">
                  Next meal
                </h2>

                {firstScheduledMeal && (
                  <div className="flex items-center gap-3.5">
                    <img
                      src={firstScheduledMeal.dishImage}
                      alt={firstScheduledMeal.dishName}
                      className="w-24 h-20 rounded-xl object-cover shrink-0 bg-[#F4F5F7]"
                    />
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-semibold text-[#686B78]">
                        {nextMealDayLabel}, {firstScheduledMeal.timeStr}
                      </div>
                      <div className="text-[16px] font-extrabold text-[#02060C] leading-snug mt-0.5 truncate">
                        {firstScheduledMeal.dishName}
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                        <span
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[11.5px] font-bold"
                          style={{
                            backgroundColor: "#FFF2E8",
                            color: "#FF5200",
                          }}
                        >
                          <svg
                            className="w-3 h-3"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                          >
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                          </svg>
                          {firstScheduledMeal.slot} · Scheduled
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Delivery Address */}
              <div className="pt-4 border-t border-black/8 flex items-start gap-2 text-[13.5px] text-[#3D4152]">
                <svg
                  className="w-4 h-4 mt-0.5 text-[#02060C] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
                <span>
                  Delivery to:{" "}
                  <strong className="text-[#02060C]">{deliveryAddress}</strong>
                </span>
              </div>

              {/* 5-Step Vertical Order Progress */}
              <div className="space-y-0">
                {progressSteps.map((step, idx) => {
                  const isLast = idx === progressSteps.length - 1;
                  return (
                    <div key={step.label} className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        {step.done ? (
                          <span
                            className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: "#1BA672",
                              color: "#FFFFFF",
                            }}
                          >
                            <svg
                              className="w-3.5 h-3.5"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                            >
                              <path d="M5 13l4 4L19 7" />
                            </svg>
                          </span>
                        ) : (
                          <span className="w-6 h-6 rounded-full border-2 border-[#D1D5DB] bg-white shrink-0" />
                        )}
                        {!isLast && (
                          <span
                            className="w-0.5 h-5 my-0.5"
                            style={{
                              backgroundColor:
                                step.done && progressSteps[idx + 1]?.done
                                  ? "#1BA672"
                                  : "#E5E7EB",
                            }}
                          />
                        )}
                      </div>
                      <span
                        className={`text-[14px] pt-0.5 ${
                          step.done
                            ? "font-extrabold text-[#02060C]"
                            : "font-medium text-[#686B78]"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Live Tracking Info Box */}
              <div
                className="rounded-xl border px-3.5 py-3 flex items-start gap-2.5 text-[12.5px] leading-relaxed"
                style={{
                  backgroundColor: "#FFF5EE",
                  borderColor: "#FFE0CC",
                  color: "#5C3D2E",
                }}
              >
                <span
                  className="w-5 h-5 rounded-full border flex items-center justify-center text-[11px] font-extrabold shrink-0 mt-0.5"
                  style={{ borderColor: "#FF5200", color: "#FF5200" }}
                >
                  i
                </span>
                <span>
                  Live tracking and your Secure Handover Code will appear when
                  your meal is out for delivery.
                </span>
              </div>

              {/* Primary CTA: View Payment Receipt */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setShowReceiptModal(true)}
                  className="w-full py-3.5 px-5 rounded-xl text-[14.5px] font-extrabold shadow-xs hover:opacity-95 transition cursor-pointer"
                  style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                >
                  View payment receipt
                </button>

                <button
                  type="button"
                  onClick={() => setMessOutForDelivery(true)}
                  className="w-full py-2.5 px-4 rounded-xl border border-black/10 text-[12.5px] font-bold text-[#3D4152] hover:bg-[#F8F8FA] transition cursor-pointer"
                >
                  Preview live tracking (when out for delivery) →
                </button>
              </div>
            </aside>
          </div>
        </main>

        {/* Payment Receipt Modal */}
        {showReceiptModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-xl border border-black/5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-[18px] font-extrabold text-[#02060C]">
                    Payment Receipt
                  </h3>
                  <p className="text-[12px] font-medium text-[#686B78]">
                    {planLabel} • {dateRangeLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReceiptModal(false)}
                  aria-label="Close receipt"
                  className="w-8 h-8 rounded-full bg-[#F4F5F7] hover:bg-[#E5E7EB] flex items-center justify-center text-[#3D4152] font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2.5 border-t border-black/10 pt-3.5 text-[13.5px]">
                {orderItems.map((item) => {
                  const qty = item.quantity ?? 1;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="font-semibold text-[#282C3F] truncate">
                        {qty} × {item.name}
                      </span>
                      <span className="font-bold text-[#02060C] shrink-0">
                        ₹{item.price * qty}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-1.5 border-t border-black/10 pt-3 text-[13px] text-[#686B78]">
                <div className="flex justify-between">
                  <span>Item Total</span>
                  <span className="font-semibold text-[#282C3F]">
                    ₹{itemTotal}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-[#1BA672]">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>GST &amp; Charges</span>
                  <span className="font-semibold text-[#282C3F]">
                    ₹{gstCharges}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-black/10 text-[15px] font-extrabold text-[#02060C]">
                  <span>Total Paid</span>
                  <span>₹{totalPaid}</span>
                </div>
              </div>

              <div
                className="rounded-xl px-3.5 py-2.5 text-[12px] font-bold flex items-center justify-between"
                style={{ backgroundColor: "#E6F8F1", color: "#138A5B" }}
              >
                <span>✓ Payment Successful</span>
                <span>{orderTime}</span>
              </div>

              <button
                type="button"
                onClick={() => setShowReceiptModal(false)}
                className="w-full py-3 rounded-xl text-[13.5px] font-extrabold cursor-pointer"
                style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // LIVE ORDER TRACKING VIEW (Regular Orders + Mess Orders when Out for Delivery)
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#02060C] flex flex-col">
      {renderNavbar()}

      {/* Main Content */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto flex flex-col gap-4 pb-8">
        {/* Restaurant Header + Map Card */}
        <div className="bg-white shadow-xs overflow-hidden">
          <div className="px-4 sm:px-8 py-4 flex items-center justify-between border-b border-black/5">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  if (isMessOrder) {
                    setMessOutForDelivery(false);
                  } else {
                    onBack();
                  }
                }}
                aria-label="Go back"
                className="w-9 h-9 rounded-full bg-[#F4F5F7] hover:bg-[#E7E9EE] flex items-center justify-center transition cursor-pointer"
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
                <h1 className="text-[18px] sm:text-[20px] font-extrabold tracking-tight text-[#02060C] leading-tight">
                  {restaurantName}
                </h1>
                <p className="text-[13px] font-medium text-[#686B78] mt-0.5">
                  {orderTime} • {totalItemCount}{" "}
                  {totalItemCount === 1 ? "item" : "items"}
                </p>
              </div>
            </div>

            {isMessOrder ? (
              <button
                type="button"
                onClick={() => setMessOutForDelivery(false)}
                className="px-3.5 py-2 rounded-xl border border-black/10 text-[12.5px] font-bold text-[#3D4152] hover:bg-[#F4F5F7] transition cursor-pointer"
              >
                ← Back to Meal Schedule
              </button>
            ) : (
              <button
                type="button"
                aria-label="Order options"
                className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center hover:bg-black/5 transition cursor-pointer"
              >
                <svg
                  className="w-4 h-4 text-[#3D4152]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                </svg>
              </button>
            )}
          </div>

          {/* Map + Floating Status Card */}
          <section className="relative min-h-[380px] sm:min-h-[420px] overflow-hidden bg-[#ECEEF2]">
            <svg
              viewBox="0 0 1200 440"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 w-full h-full"
            >
              <rect width="1200" height="440" fill="#F2F3F5" />
              <path d="M140 60 L230 45 L250 110 L160 125 Z" fill="#DDF0DC" />
              <path d="M760 240 L840 225 L860 300 L775 310 Z" fill="#DDF0DC" />
              <circle cx="380" cy="360" r="34" fill="#DDF0DC" />
              <path
                d="M365 185 Q390 160 415 185 Q420 210 390 220 Q360 215 365 185 Z"
                fill="#B9DCFA"
              />
              <path
                d="M675 265 Q710 250 735 280 Q720 315 685 305 Q665 290 675 265 Z"
                fill="#B9DCFA"
              />
              <g stroke="#E2E5EA" strokeWidth="3" fill="none">
                <path d="M0 100 L1200 85" />
                <path d="M0 210 L1200 190" />
                <path d="M0 320 L1200 300" />
                <path d="M180 0 L210 440" />
                <path d="M360 0 L340 440" />
                <path d="M560 0 L520 440" />
                <path d="M740 0 L770 440" />
                <path d="M960 0 L940 440" />
              </g>
              <g
                stroke="#FFFFFF"
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
              >
                <path d="M0 140 Q360 115 680 150 T1200 135" />
                <path d="M120 400 Q320 355 470 340 T960 390" />
                <path d="M460 430 Q495 280 535 190 T610 15" />
              </g>
              <g
                fill="#7A818E"
                fontFamily="sans-serif"
                fontWeight="600"
                fontSize="13"
              >
                <text x="340" y="75">VINAYAKA NAGAR</text>
                <text x="120" y="185">PRAGATHNAGAR</text>
                <text x="245" y="255" fontSize="16" fill="#5B626E">
                  Kothaguda
                </text>
                <text x="665" y="210">JUBILEE ENCLAVE</text>
                <text x="535" y="305" fontSize="15" fill="#5B626E">
                  WHITEFIELDS
                </text>
              </g>
              <g fill="#9AA0AA" fontFamily="sans-serif" fontSize="11">
                <text x="320" y="128">Hitech City Main Rd</text>
                <text x="235" y="375">Kothaguda Rd</text>
                <text x="610" y="375">Gachibowli - Miyapur Rd</text>
              </g>
              <path
                d="M390 355 C430 350, 470 340, 480 295 C490 250, 505 195, 540 135"
                fill="none"
                stroke="#4D515A"
                strokeWidth="4"
                strokeDasharray="7 7"
                strokeLinecap="round"
              />
            </svg>

            {/* Restaurant Pin */}
            <div className="absolute left-[26%] sm:left-[28%] bottom-[14%] flex flex-col items-center">
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="w-8 h-8 rounded-full bg-[#282C3F] text-white flex items-center justify-center shadow-md border-2 border-white">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1v1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8h14zm0 6h1a2 2 0 0 0 0-4h-1v4z" />
                  </svg>
                </span>
                <span className="w-7 h-7 rounded-full bg-[#282C3F] text-white flex items-center justify-center shadow-md border-2 border-white">
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M21 3L3 10.53v.98l6.84 2.65L12.48 21h.98L21 3z" />
                  </svg>
                </span>
              </div>
              <div className="bg-white px-3 py-1.5 rounded-xl shadow-md border border-black/5 text-center leading-tight">
                <div className="text-[11px] font-bold text-[#02060C] max-w-[115px] truncate">
                  {restaurantName}
                </div>
                <div className="text-[10px] font-semibold text-[#686B78]">
                  PG ▾
                </div>
              </div>
            </div>

            {/* Delivery Rider Marker */}
            <div className="absolute left-[42%] sm:left-[44%] top-[24%] -translate-x-1/2 -translate-y-1/2 flex items-center drop-shadow-md">
              <svg
                viewBox="0 0 84 74"
                className="w-16 h-14 shrink-0 drop-shadow-md"
                style={{ transform: "scaleX(-1) rotate(24deg)" }}
                fill="none"
              >
                <circle cx="22" cy="55" r="9.5" fill="#18181B" />
                <circle cx="22" cy="55" r="4.2" fill="#FFFFFF" />
                <circle cx="22" cy="55" r="1.6" fill="#6B7280" />

                <circle cx="59" cy="47" r="9.5" fill="#18181B" />
                <circle cx="59" cy="47" r="4.2" fill="#FFFFFF" />
                <circle cx="59" cy="47" r="1.6" fill="#6B7280" />

                <path
                  d="M11 49 C12 40 20 37 29 38 L44 37 L49 27 L55 27 L53 45 C47 48 39 49 32 49 L14 51 Z"
                  fill="#FF5200"
                />
                <path
                  d="M49 39 C53 34 62 34 67 39 L63 42 C59 39 54 40 51 43 Z"
                  fill="#FF5200"
                />

                <path
                  d="M16 39 C22 36 30 35 35 37 L34 40 L15 41 Z"
                  fill="#1F2937"
                />

                <path
                  d="M27 36 L40 33 L44 43 L49 43"
                  stroke="#1F2937"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M23 23 C25 21 30 22 31 26 L32 36 L24 37 Z"
                  fill="#FF6B00"
                />
                <path
                  d="M29 25 L38 29 L45 25"
                  stroke="#FF8533"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="46" cy="24.5" r="2.2" fill="#78350F" />

                <circle cx="27.5" cy="16" r="4.5" fill="#FDBA74" />
                <path d="M23 15 C23 10 31 9 32 14 L23 15 Z" fill="#FF5200" />
                <path
                  d="M22 14.5 L33 13.5"
                  stroke="#EA580C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                <path
                  d="M45 22 L62 15 L67 30 L50 37 Z"
                  fill="#FF5200"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M56.5 22.5 C54.8 22.5 53.5 23.8 53.5 25.5 C53.5 27.6 56.5 30.5 56.5 30.5 C56.5 30.5 59.5 27.6 59.5 25.5 C59.5 23.8 58.2 22.5 56.5 22.5 Z"
                  fill="#FFFFFF"
                />
                <circle cx="56.5" cy="25.3" r="1.1" fill="#FF5200" />
              </svg>

              <span className="-ml-1 -mt-4 bg-[#1B1E24] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-md tracking-wide border border-white/20">
                BHIM▸
              </span>
            </div>

            <div className="absolute bottom-3 left-4 text-[14px] font-bold tracking-tight text-[#5F6368]/80 select-none">
              Google
            </div>

            {/* Floating Status Card */}
            <div className="relative sm:absolute sm:top-1/2 sm:right-8 sm:-translate-y-1/2 m-4 sm:m-0 w-auto sm:w-[430px] bg-white rounded-2xl shadow-[0_12px_36px_rgba(2,6,12,0.12)] border border-black/5 overflow-hidden">
              <div className="p-5 pb-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-[20px] font-extrabold text-[#02060C] leading-snug">
                      Out for delivery
                    </h2>
                    <p className="text-[13px] font-medium text-[#686B78] mt-1 leading-relaxed">
                      High demand! Partner will arrive after delivering a nearby
                      order
                    </p>
                  </div>
                  <div
                    className="shrink-0 w-[62px] h-[62px] rounded-xl flex flex-col items-center justify-center text-white shadow-sm"
                    style={{ backgroundColor: "#1BA672", color: "#FFFFFF" }}
                  >
                    <span className="text-[22px] font-extrabold leading-none">
                      16
                    </span>
                    <span className="text-[12px] font-semibold mt-0.5">
                      mins
                    </span>
                  </div>
                </div>

                {/* Smart Mess Exclusive: Secure Handover Code (Only shown when out for delivery) */}
                {isMessOrder && handoverCode && (
                  <div className="mt-4 rounded-2xl bg-[#FFF2E8] border border-[#FFE0CC] px-3.5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: "#FF5200",
                            color: "#FFFFFF",
                          }}
                        >
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9.5 12l1.8 1.8L15 10"
                            />
                          </svg>
                        </span>
                        <p className="text-[12.5px] font-extrabold text-[#C83A00] leading-tight">
                          Secure Handover Code
                        </p>
                      </div>
                      <p className="text-[11px] text-[#686B78] leading-snug mt-1">
                        Share this 4-digit code with the delivery partner to
                        receive your order.
                      </p>
                    </div>

                    <div className="flex items-center gap-1 bg-[#FFF8F3] border border-[#F5B998] rounded-xl p-1.5 shrink-0">
                      {handoverCode.split("").map((digit, idx) => (
                        <span
                          key={idx}
                          className="w-7 h-8 rounded-lg bg-white border border-orange-100 shadow-2xs flex items-center justify-center text-[15px] font-extrabold text-[#1C1C1C]"
                        >
                          {digit}
                        </span>
                      ))}

                      <button
                        type="button"
                        onClick={handleCopyCode}
                        title={codeCopied ? "Copied!" : "Copy handover code"}
                        className="ml-0.5 w-7 h-8 rounded-lg hover:bg-orange-100/70 flex items-center justify-center transition cursor-pointer"
                        style={{ color: codeCopied ? "#1BA672" : "#FF5200" }}
                      >
                        {codeCopied ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <rect x="9" y="9" width="11" height="11" rx="2" />
                            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="px-5 py-3.5 border-t border-black/5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowInstructions((prev) => !prev)}
                  className="flex items-center gap-2.5 text-[14px] font-semibold text-[#282C3F] hover:text-[#FF5200] transition cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-[#282C3F] text-white flex items-center justify-center shrink-0">
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                  <span>{instructions || "Add Delivery Instructions"}</span>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80"
                    alt="Delivery Partner"
                    className="w-9 h-9 rounded-full object-cover border border-black/10"
                  />
                  <button
                    type="button"
                    onClick={() => setCallingPartner((prev) => !prev)}
                    aria-label="Call delivery partner"
                    className="w-9 h-9 rounded-full bg-[#FFF0E6] flex items-center justify-center hover:bg-[#FFE0CC] transition cursor-pointer"
                    style={{ color: "#FF5200" }}
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                    </svg>
                  </button>
                </div>
              </div>

              {showInstructions && (
                <div className="px-5 pb-3.5 flex gap-2">
                  <input
                    type="text"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="e.g. Leave at gate, don't ring bell"
                    className="flex-1 text-[13px] px-3 py-1.5 rounded-lg border border-black/15 outline-none focus:border-[#FF5200]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowInstructions(false)}
                    className="px-3 py-1.5 rounded-lg text-[12px] font-bold text-white cursor-pointer"
                    style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                  >
                    Save
                  </button>
                </div>
              )}

              {callingPartner && (
                <div className="px-5 py-2 bg-[#E6F8F1] text-[#1BA672] text-[12px] font-semibold">
                  Connecting you to your delivery partner...
                </div>
              )}

              <div className="px-5 py-3.5 border-t border-black/5 bg-[#FAFAFC] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-white border border-black/5 flex items-center justify-center shadow-xs">
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#F37021" d="M6 4l10 8-10 8z" />
                      <path
                        fill="#138808"
                        d="M10 4l10 8-10 8z"
                        opacity="0.85"
                      />
                    </svg>
                  </span>
                  <div className="text-[12.5px] leading-snug">
                    <div className="text-[#3D4152] font-medium">
                      Order enroute! Get ₹25 off with
                    </div>
                    <div className="font-extrabold text-[#02060C]">
                      BHIM - Bharat Ka Apna Payments App
                    </div>
                  </div>
                </div>
                <svg
                  className="w-4 h-4 text-[#686B78] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            </div>
          </section>
        </div>

        {/* Smart Add-On Card (Hidden for Mess Plan orders) */}
        {!isMessOrder && (
          <section className="mx-3 sm:mx-6 bg-white rounded-2xl border border-black/5 shadow-xs px-4 sm:px-6 py-4">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-4">
              <div className="flex items-center gap-3">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "#FFF0E6", color: "#FF5200" }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-[16px] font-extrabold text-[#02060C] leading-tight">
                    Smart Add-On
                  </h3>
                  <p className="text-[12px] font-medium text-[#686B78]">
                    Add more to your meal in 5 minutes
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[13px] font-extrabold"
                style={{
                  backgroundColor: "#FFF5EE",
                  borderColor: "#FFD7BA",
                  color: "#FF5200",
                }}
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span>
                  {mins}:{secs}
                </span>
              </div>

              <div className="flex items-center gap-2 border-b border-black/5">
                <button
                  type="button"
                  onClick={() => setActiveTab("same")}
                  className={`px-3.5 py-2 text-[13px] font-bold rounded-t-lg border-b-2 transition cursor-pointer ${
                    activeTab === "same"
                      ? "bg-[#FFF5EE] text-[#FF5200] border-[#FF5200]"
                      : "text-[#686B78] border-transparent hover:text-[#02060C]"
                  }`}
                >
                  Same Restaurant
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("route")}
                  className={`px-3.5 py-2 text-[13px] font-bold rounded-t-lg border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === "route"
                      ? "bg-[#FFF5EE] text-[#FF5200] border-[#FF5200]"
                      : "text-[#686B78] border-transparent hover:text-[#02060C]"
                  }`}
                >
                  <span>On Your Route</span>
                  <span
                    className="px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase tracking-wider leading-none"
                    style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                  >
                    NEW
                  </span>
                </button>
              </div>
            </div>

            {activeTab === "same" ? (
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
                  {visibleAddOns.map((addon) => {
                    const qty = quantities[addon.id] || 0;
                    return (
                      <div
                        key={addon.id}
                        className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl border border-black/10 bg-white hover:border-[#FF5200]/40 transition"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={addon.image}
                            alt={addon.name}
                            className="w-14 h-14 rounded-xl object-cover shrink-0 bg-[#F4F5F7]"
                          />
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-bold text-[#02060C] truncate">
                              {addon.name}
                            </div>
                            <div className="text-[11px] font-medium text-[#686B78] truncate">
                              {addon.subtitle}
                            </div>
                            <div className="text-[13.5px] font-extrabold text-[#02060C] mt-0.5">
                              ₹{addon.price}
                            </div>
                          </div>
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updateQty(addon.id, 1)}
                            className="shrink-0 px-2.5 py-1.5 rounded-lg border text-[12px] font-extrabold hover:bg-[#FFF5EE] transition cursor-pointer"
                            style={{ borderColor: "#FF5200", color: "#FF5200" }}
                          >
                            + Add
                          </button>
                        ) : (
                          <div
                            className="shrink-0 flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-white text-[12px] font-extrabold"
                            style={{
                              backgroundColor: "#FF5200",
                              color: "#FFFFFF",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => updateQty(addon.id, -1)}
                              className="cursor-pointer px-1"
                            >
                              −
                            </button>
                            <span>{qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(addon.id, 1)}
                              className="cursor-pointer px-1"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between xl:flex-col xl:items-end gap-2 shrink-0 xl:pl-3">
                  <div className="xl:text-right">
                    <div className="text-[12.5px] text-[#3D4152] font-medium">
                      Extra delivery fee:{" "}
                      <strong className="text-[#02060C]">₹0</strong>
                    </div>
                    <div className="text-[11px] text-[#686B78]">
                      GST included
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmAddItems}
                    className="px-5 py-3 rounded-xl text-[13.5px] font-extrabold shadow-sm hover:opacity-95 transition cursor-pointer"
                    style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                  >
                    {addOnCount > 0
                      ? `Add ${addOnCount} ${addOnCount === 1 ? "Item" : "Items"} (₹${addOnTotal}) & Continue`
                      : "Add Items & Continue"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                <div className="xl:col-span-9 space-y-3">
                  <div className="flex items-start gap-2.5 mb-2">
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: "#FFF0E6", color: "#FF5200" }}
                    >
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      >
                        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                        <circle cx="12" cy="11" r="2" />
                      </svg>
                    </span>
                    <div>
                      <h4 className="text-[15px] font-extrabold text-[#02060C] leading-tight">
                        Restaurants on your route
                      </h4>
                      <p className="text-[12px] font-medium text-[#686B78] mt-0.5">
                        Add items from nearby restaurants along the delivery path.
                      </p>
                    </div>
                  </div>

                  {ROUTE_RESTAURANTS.map((rest) => (
                    <div
                      key={rest.id}
                      className="rounded-2xl border border-black/10 bg-white p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs"
                    >
                      <div className="flex items-center gap-3 min-w-[215px]">
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-center leading-tight px-1.5 text-[11px] shadow-xs"
                          style={{
                            backgroundColor: rest.logoBg,
                            color: rest.logoTextColor,
                          }}
                        >
                          {rest.logoType === "coffee" ? (
                            <svg
                              className="w-7 h-7"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M18 8h1a4 4 0 0 1 0 8h-1v1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8h14zm0 6h1a2 2 0 0 0 0-4h-1v4zM8 3h1.5v3H8V3zm3.5 0H13v3h-1.5V3z" />
                            </svg>
                          ) : (
                            rest.logoLabel
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="text-[14px] font-extrabold text-[#02060C] truncate">
                            {rest.name}
                          </div>
                          <div className="text-[11px] font-medium text-[#686B78] truncate">
                            {rest.cuisines}
                          </div>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10.5px] font-extrabold text-white"
                              style={{
                                backgroundColor: "#1BA672",
                                color: "#FFFFFF",
                              }}
                            >
                              ★ {rest.rating}
                            </span>
                            <span className="text-[11px] font-medium text-[#686B78]">
                              {rest.reviews}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                        {rest.items.map((item) => {
                          const qty = quantities[item.id] || 0;
                          return (
                            <div
                              key={item.id}
                              className="flex items-center gap-2.5 min-w-0"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-13 h-13 rounded-xl object-cover shrink-0 bg-[#F4F5F7]"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="text-[12.5px] font-bold text-[#02060C] truncate">
                                  {item.name}
                                </div>
                                <div className="flex items-center justify-between gap-2 mt-1">
                                  <span className="text-[13px] font-extrabold text-[#02060C]">
                                    ₹{item.price}
                                  </span>

                                  {qty === 0 ? (
                                    <button
                                      type="button"
                                      onClick={() => updateQty(item.id, 1)}
                                      className="px-2.5 py-1 rounded-lg border text-[11.5px] font-extrabold hover:bg-[#FFF5EE] transition cursor-pointer"
                                      style={{
                                        borderColor: "#FF5200",
                                        color: "#FF5200",
                                      }}
                                    >
                                      + Add
                                    </button>
                                  ) : (
                                    <div
                                      className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-white text-[11.5px] font-extrabold"
                                      style={{
                                        backgroundColor: "#FF5200",
                                        color: "#FFFFFF",
                                      }}
                                    >
                                      <button
                                        type="button"
                                        onClick={() => updateQty(item.id, -1)}
                                        className="cursor-pointer px-0.5"
                                      >
                                        −
                                      </button>
                                      <span>{qty}</span>
                                      <button
                                        type="button"
                                        onClick={() => updateQty(item.id, 1)}
                                        className="cursor-pointer px-0.5"
                                      >
                                        +
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex lg:flex-col items-center lg:items-end justify-between gap-1 shrink-0 lg:pl-2">
                        <span
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold"
                          style={{
                            backgroundColor: "#E6F8F1",
                            color: "#138A5B",
                          }}
                        >
                          <svg
                            className="w-3 h-3"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                          >
                            <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                            <circle cx="12" cy="11" r="2" />
                          </svg>
                          On your route
                        </span>
                        <span className="text-[11px] font-medium text-[#686B78]">
                          {rest.distance} | {rest.extraTime}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="xl:col-span-3 rounded-2xl border border-black/10 bg-white p-4 space-y-4">
                  <div>
                    <div className="text-[14px] text-[#02060C] font-semibold">
                      Extra delivery fee:{" "}
                      <strong className="font-extrabold">₹0</strong>
                    </div>
                    <div className="text-[12px] text-[#686B78] mt-0.5">
                      GST included
                    </div>

                    <button
                      type="button"
                      onClick={handleConfirmAddItems}
                      className="mt-3 w-full py-3 px-4 rounded-xl text-[13.5px] font-extrabold shadow-sm hover:opacity-95 transition cursor-pointer flex items-center justify-center gap-1.5"
                      style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                    >
                      <span>
                        {addOnCount > 0
                          ? `Add ${addOnCount} ${addOnCount === 1 ? "Item" : "Items"} (₹${addOnTotal})`
                          : "Add Items & Continue"}
                      </span>
                      <span>›</span>
                    </button>
                  </div>

                  <div
                    className="rounded-xl p-3.5 border border-[#FFE4CC]"
                    style={{ backgroundColor: "#FFF7F0" }}
                  >
                    <div className="flex items-center gap-2 mb-2.5">
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[11px]"
                        style={{ backgroundColor: "#FFE4CC", color: "#FF5200" }}
                      >
                        ★
                      </span>
                      <span className="text-[13px] font-extrabold text-[#02060C]">
                        Why add from nearby?
                      </span>
                    </div>

                    <ul className="space-y-2 text-[12px] font-medium text-[#282C3F]">
                      <li className="flex items-center gap-2">
                        <span className="text-[#1BA672] font-bold">✓</span>
                        <span>No extra delivery charge</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#1BA672] font-bold">✓</span>
                        <span>Same delivery partner</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#1BA672] font-bold">✓</span>
                        <span>Faster &amp; eco-friendly</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Bottom 2-Column Section: Order Details + More from Restaurant */}
        <section className="mx-3 sm:mx-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left: Order Details Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-black/5 shadow-xs p-5">
            <button
              type="button"
              onClick={() => setDetailsOpen((prev) => !prev)}
              className="w-full flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "#FFF0E6", color: "#FF5200" }}
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                    <rect x="9" y="3" width="6" height="4" rx="1" />
                  </svg>
                </span>
                <h3 className="text-[15px] font-extrabold text-[#02060C]">
                  Order Details
                </h3>
              </div>
              <svg
                className={`w-4 h-4 text-[#3D4152] transition-transform ${
                  detailsOpen ? "" : "rotate-180"
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </button>

            {detailsOpen && (
              <div className="mt-4 space-y-2.5 text-[13.5px]">
                {orderItems.map((item) => {
                  const qty = item.quantity ?? 1;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-5 h-5 rounded-xs border border-[#1BA672] text-[#1BA672] text-[11px] font-extrabold flex items-center justify-center shrink-0">
                          {qty}
                        </span>
                        <span className="font-medium text-[#282C3F] truncate">
                          {item.name}
                        </span>
                      </div>
                      <span className="font-semibold text-[#282C3F] shrink-0">
                        ₹{item.price * qty}
                      </span>
                    </div>
                  );
                })}

                <div className="border-t border-black/10 my-3 pt-3 space-y-1.5 text-[13px] text-[#686B78]">
                  <div className="flex items-center justify-between">
                    <span>Item Total</span>
                    <span className="font-semibold text-[#282C3F]">
                      ₹{itemTotal}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-[#1BA672]">₹0</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>GST and Other Charges</span>
                    <span className="font-semibold text-[#282C3F]">
                      ₹{gstCharges}
                    </span>
                  </div>
                </div>

                <div className="border-t border-black/10 pt-3 flex items-center justify-between text-[15px] font-extrabold text-[#02060C]">
                  <span>Total Paid</span>
                  <span>₹{totalPaid}</span>
                </div>
              </div>
            )}
          </div>

          {/* Right: More from Restaurant Banner */}
          <div
            className="lg:col-span-7 rounded-2xl border border-[#FFE4CC] p-6 flex items-center justify-between gap-4 overflow-hidden relative"
            style={{
              background:
                "linear-gradient(135deg, #FFFBF7 0%, #FFF2E5 60%, #FFE4CC 100%)",
            }}
          >
            <div className="relative z-10 max-w-[60%]">
              <h3 className="text-[20px] sm:text-[22px] font-extrabold text-[#B83B00] leading-snug">
                More from <br />
                {restaurantName}
              </h3>
              <p className="text-[13px] font-medium text-[#5C493E] mt-1.5">
                Explore popular items from this restaurant
              </p>
              <button
                type="button"
                onClick={onBack}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-extrabold shadow-xs hover:opacity-95 transition cursor-pointer"
                style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
              >
                View Full Menu <span>→</span>
              </button>
            </div>

            <img
              src={
                orderItems[0]?.image ||
                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80"
              }
              alt={restaurantName}
              className="w-36 h-36 sm:w-44 sm:h-40 rounded-2xl object-cover shadow-md shrink-0"
            />
          </div>
        </section>
      </main>
    </div>
  );
}