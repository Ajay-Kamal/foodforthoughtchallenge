"use client";

import { useMemo, useState } from "react";
import OrderConfirmation, {
  type OrderedItem,
} from "@/components/OrderConfirmation";
import SmartAddOns from "@/components/SmartAddOns";
import {
  InstamartSection,
  SwiggyBottomSections,
} from "@/components/SwiggyLandingSections";

type Restaurant = {
  id: number;
  name: string;
  cuisines: string[];
  rating: string;
  time: string;
  cost: number;
  offer: string;
  image: string;
  tag: string;
  searchTerms: string[];
  distance: string;
  location: string;
};

const restaurants: Restaurant[] = [
  {
    id: 1,
    name: "The Saffron House",
    cuisines: ["North Indian", "Biryani"],
    rating: "4.6",
    time: "25–30 min",
    cost: 320,
    offer: "Flat 15% off on pre-booking",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85",
    tag: "BESTSELLER",
    searchTerms: ["chicken biryani", "paneer tikka", "butter chicken"],
    distance: "2.1 km",
    location: "Indiranagar, Bengaluru",
  },
  {
    id: 2,
    name: "Napoli’s Pizza Co.",
    cuisines: ["Pizza", "Italian"],
    rating: "4.4",
    time: "20–25 min",
    cost: 400,
    offer: "50% OFF UP TO ₹100",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85",
    tag: "WOOD FIRED",
    searchTerms: ["margherita", "pepperoni", "garlic bread"],
    distance: "2.7 km",
    location: "100 Feet Rd, Indiranagar",
  },
  {
    id: 3,
    name: "Burger Social",
    cuisines: ["Burgers", "American"],
    rating: "4.3",
    time: "15–20 min",
    cost: 250,
    offer: "₹125 OFF ABOVE ₹299",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    tag: "CROWD FAVOURITE",
    searchTerms: ["cheeseburger", "fries", "chicken burger"],
    distance: "1.8 km",
    location: "CMH Road, Indiranagar",
  },
  {
    id: 4,
    name: "Little Tokyo Kitchen",
    cuisines: ["Asian", "Japanese"],
    rating: "4.7",
    time: "30–35 min",
    cost: 550,
    offer: "FREE DELIVERY",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85",
    tag: "CHEF’S SPECIAL",
    searchTerms: ["sushi", "ramen", "miso"],
    distance: "3.4 km",
    location: "Domlur, Bengaluru",
  },
  {
    id: 5,
    name: "Green Theory",
    cuisines: ["Healthy", "Salads"],
    rating: "4.5",
    time: "20–25 min",
    cost: 280,
    offer: "20% OFF UP TO ₹100",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    tag: "FRESH & FEEL-GOOD",
    searchTerms: ["salad", "avocado", "grain bowl"],
    distance: "2.5 km",
    location: "HAL 2nd Stage, Bengaluru",
  },
  {
    id: 6,
    name: "Dough & Co.",
    cuisines: ["Desserts", "Bakery"],
    rating: "4.5",
    time: "18–23 min",
    cost: 220,
    offer: "BUY 1 GET 1",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
    tag: "SWEET TOOTH",
    searchTerms: ["cake", "pastry", "strawberry"],
    distance: "1.9 km",
    location: "Defence Colony, Bengaluru",
  },
  {
    id: 7,
    name: "Chai & Chapters",
    cuisines: ["Cafe", "Beverages"],
    rating: "4.2",
    time: "15–20 min",
    cost: 180,
    offer: "FREE CHAI ON ORDERS ₹199+",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    tag: "COMFORT IN A CUP",
    searchTerms: ["coffee", "tea", "chai"],
    distance: "1.4 km",
    location: "12th Main, Indiranagar",
  },
  {
    id: 8,
    name: "Wok This Way",
    cuisines: ["Asian", "Chinese"],
    rating: "4.4",
    time: "25–30 min",
    cost: 300,
    offer: "30% OFF UP TO ₹120",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85",
    tag: "WOK-FRESH",
    searchTerms: ["noodles", "wok", "dumplings"],
    distance: "3.1 km",
    location: "Ulsoor, Bengaluru",
  },
];

const mindCategories = [
  {
    name: "Cakes",
    filter: "Desserts",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Pizzas",
    filter: "Pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Biryani",
    filter: "Biryani",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Burgers",
    filter: "Burgers",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Dessert",
    filter: "Desserts",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Noodles",
    filter: "Asian",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Salads",
    filter: "Healthy",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Cafe",
    filter: "Cafe",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "North Indian",
    filter: "North Indian",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Sushi",
    filter: "Asian",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Fries",
    filter: "Burgers",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Shake",
    filter: "Cafe",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Rolls",
    filter: "North Indian",
    image:
      "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Bakery",
    filter: "Desserts",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80",
  },
];

const filters = ["Rating 4.5+", "Under ₹300", "Fast delivery"];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [confirmedItems, setConfirmedItems] = useState<OrderedItem[] | null>(
    null,
  );
  const [confirmedEta, setConfirmedEta] = useState("30–35 minutes");
  const [showAddOns, setShowAddOns] = useState(false);
  const [cartAddOns, setCartAddOns] = useState<OrderedItem[]>([]);

  const visibleRestaurants = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return restaurants.filter((restaurant) => {
      const matchesCategory =
        category === "All" || restaurant.cuisines.includes(category);
      const matchesQuery =
        !normalizedQuery ||
        `${restaurant.name} ${restaurant.cuisines.join(" ")} ${restaurant.searchTerms.join(" ")}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesFilters = activeFilters.every((filter) => {
        if (filter === "Rating 4.5+") return Number(restaurant.rating) >= 4.5;
        if (filter === "Under ₹300") return restaurant.cost < 300;
        return Number.parseInt(restaurant.time, 10) <= 20;
      });
      return matchesCategory && matchesQuery && matchesFilters;
    });
  }, [activeFilters, category, query]);

  const addOnCount = cartAddOns.reduce(
    (total, item) => total + (item.quantity ?? 1),
    0,
  );
  const addOnTotal = cartAddOns.reduce(
    (total, item) => total + item.price * (item.quantity ?? 1),
    0,
  );

  const cartCount =
    Object.values(cart).reduce((total, count) => total + count, 0) + addOnCount;
  const cartItems = restaurants.filter((restaurant) => cart[restaurant.id]);
  const cartTotal =
    cartItems.reduce(
      (total, restaurant) => total + restaurant.cost * cart[restaurant.id],
      0,
    ) + addOnTotal;

  function toggleFilter(filter: string) {
    setActiveFilters((current) =>
      current.includes(filter)
        ? current.filter((item) => item !== filter)
        : [...current, filter],
    );
  }

  function formatDishName(term: string) {
    return term
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  function addToCart(id: number) {
    const nextQty = (cart[id] ?? 0) + 1;
    setCart((current) => ({ ...current, [id]: nextQty }));

    const picked = restaurants.find((r) => r.id === id);
    if (picked) {
      setConfirmedEta(picked.time.replace("min", "minutes"));
      setConfirmedItems([
        {
          id: picked.id,
          name: picked.searchTerms[0]
            ? formatDishName(picked.searchTerms[0])
            : picked.name,
          restaurant: picked.name,
          price: picked.cost,
          image: picked.image,
          quantity: nextQty,
        },
      ]);
    }
  }

  function changeQuantity(id: number, change: number) {
    setCart((current) => {
      const nextCount = (current[id] ?? 0) + change;
      if (nextCount <= 0) {
        const next = { ...current };
        delete next[id];
        return next;
      }
      return { ...current, [id]: nextCount };
    });
  }

  function changeAddOnQuantity(id: string | number, change: number) {
    setCartAddOns((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity ?? 1) + change }
            : item,
        )
        .filter((item) => (item.quantity ?? 0) > 0),
    );
  }

  if (confirmedItems && showAddOns) {
    return (
      <SmartAddOns
        primaryRestaurant={confirmedItems[0]?.restaurant ?? "The Saffron House"}
        onBack={() => setShowAddOns(false)}
        onConfirmAddOns={(addedItems) => {
          setConfirmedItems((prev) => [...(prev ?? []), ...addedItems]);
          setCartAddOns((current) => {
            const next = [...current];
            for (const added of addedItems) {
              const idx = next.findIndex((item) => item.id === added.id);
              if (idx >= 0) {
                next[idx] = {
                  ...next[idx],
                  quantity: (next[idx].quantity ?? 1) + (added.quantity ?? 1),
                };
              } else {
                next.push(added);
              }
            }
            return next;
          });
          setShowAddOns(false);
        }}
      />
    );
  }

  if (confirmedItems) {
    return (
      <OrderConfirmation
        items={confirmedItems}
        estimatedDelivery={confirmedEta}
        onBack={() => {
          setShowAddOns(false);
          setConfirmedItems(null);
        }}
        onExploreAddOns={() => setShowAddOns(true)}
        onSkipAndTrack={() => {
          setShowAddOns(false);
          setConfirmedItems(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#02060C]">
      {/* Swiggy Orange Hero Section */}
      <div className="bg-[#FF5200] text-white">
        {/* Top Navbar */}
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-2xl font-black text-[#FF5200] shadow-xs">
              S
            </span>
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Swiggy
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-bold text-white md:flex">
            <a href="#restaurants" className="hover:opacity-90">
              Swiggy Corporate
            </a>
            <a href="#instamart" className="hover:opacity-90">
              Partner with us
            </a>
            <a
              href="#about"
              className="rounded-xl border border-white/80 px-4 py-2 text-sm font-bold transition hover:bg-white/10"
            >
              Get the App ↗
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              style={{ backgroundColor: "#02060C", color: "#FFFFFF" }}
              className="flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold shadow-xs transition hover:opacity-90"
            >
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="rounded-full bg-[#FF5200] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Location + Search Bar Row */}
        <div className="mx-auto max-w-4xl px-4 pt-3 pb-7 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3.5 text-sm font-semibold text-[#3D4152] shadow-sm sm:w-64">
              <span className="text-[#FF5200]">📍</span>
              <span className="truncate">Indiranagar, Bengaluru</span>
              <span className="ml-auto text-xs text-[#686B78]">⌄</span>
            </div>

            <label className="flex flex-1 items-center gap-2 rounded-2xl bg-white px-4 py-3.5 shadow-sm">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for restaurant, item or more"
                className="w-full border-0 bg-transparent text-sm font-medium text-[#02060C] outline-none placeholder:text-[#686B78]"
              />
              <span className="text-[#686B78]">🔍</span>
            </label>
          </div>

          {/* Two Big White Promo Cards: FOOD DELIVERY & INSTAMART */}
          <div className="mt-7 grid grid-cols-1 gap-5 pb-4 md:grid-cols-2">
            <div className="relative flex min-h-52 flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 text-[#02060C] shadow-md">
              <div className="relative z-10 max-w-[60%]">
                <h2 className="text-2xl font-black tracking-tight text-[#3D4152]">
                  FOOD DELIVERY
                </h2>
                <p className="mt-0.5 text-sm font-bold text-[#686B78]">
                  FROM RESTAURANTS
                </p>
                <span className="mt-3 inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-extrabold text-[#FF5200]">
                  UPTO 60% OFF
                </span>
              </div>
              <a
                href="#restaurants"
                style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                className="relative z-10 mt-6 inline-flex w-fit items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-extrabold transition hover:opacity-90"
              >
                Explore <span>→</span>
              </a>
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80"
                alt="Food delivery"
                className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 rounded-full object-cover shadow-lg"
              />
            </div>

            <div className="relative flex min-h-52 flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 text-[#02060C] shadow-md">
              <div className="relative z-10 max-w-[60%]">
                <h2 className="text-2xl font-black tracking-tight text-[#3D4152]">
                  INSTAMART
                </h2>
                <p className="mt-0.5 text-sm font-bold text-[#686B78]">
                  INSTANT GROCERY
                </p>
                <span className="mt-3 inline-block rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-extrabold text-[#FF5200]">
                  UPTO 60% OFF
                </span>
              </div>
              <a
                href="#instamart"
                style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
                className="relative z-10 mt-6 inline-flex w-fit items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-extrabold transition hover:opacity-90"
              >
                Explore <span>→</span>
              </a>
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80"
                alt="Instamart groceries"
                className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 rounded-full object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* "What's on your mind?" Category Grid */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-extrabold tracking-tight text-[#02060C] sm:text-2xl">
            What&apos;s on your mind?
          </h2>
          {category !== "All" && (
            <button
              type="button"
              onClick={() => setCategory("All")}
              style={{ color: "#FF5200" }}
              className="cursor-pointer text-xs font-extrabold"
            >
              Show all
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-5 lg:grid-cols-7">
          {mindCategories.map((item) => {
            const isSelected = category === item.filter;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() =>
                  setCategory(isSelected ? "All" : item.filter)
                }
                className="group flex cursor-pointer flex-col items-center text-center"
              >
                <div
                  className={`h-24 w-24 overflow-hidden rounded-full border-4 p-1 transition group-hover:scale-105 ${
                    isSelected
                      ? "border-[#FF5200] bg-[#FFF0E6]"
                      : "border-[#F1F2F6] bg-[#F8F8FA]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <span
                  className={`mt-2 text-xs font-bold ${
                    isSelected ? "text-[#FF5200]" : "text-[#3D4152]"
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Shop groceries on Instamart */}
      <InstamartSection />

      {/* Discover Best Restaurants (Swiggy Cards + ADD+) */}
      <section id="restaurants" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#02060C] sm:text-2xl">
              Discover best restaurants
            </h2>
            <p className="mt-1 text-xs font-medium text-[#686B78]">
              {visibleRestaurants.length} restaurants delivering to Indiranagar
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategory("All")}
              style={
                category === "All"
                  ? { backgroundColor: "#02060C", color: "#FFFFFF" }
                  : { backgroundColor: "#FFFFFF", color: "#3D4152" }
              }
              className="cursor-pointer rounded-full border border-[#E2E2E7] px-3.5 py-1.5 text-xs font-bold transition"
            >
              All
            </button>
            {filters.map((filter) => {
              const active = activeFilters.includes(filter);
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => toggleFilter(filter)}
                  style={
                    active
                      ? { backgroundColor: "#FFF0E6", color: "#FF5200" }
                      : { backgroundColor: "#FFFFFF", color: "#3D4152" }
                  }
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    active ? "border-[#FF5200]" : "border-[#E2E2E7]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {visibleRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleRestaurants.map((restaurant) => (
              <article
                key={restaurant.id}
                className="overflow-hidden rounded-2xl border border-[#EAECEF] bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md"
              >
                {/* Photo with bottom gradient + name + rating */}
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                  <button
                    type="button"
                    onClick={() =>
                      setFavorites((current) =>
                        current.includes(restaurant.id)
                          ? current.filter((id) => id !== restaurant.id)
                          : [...current, restaurant.id],
                      )
                    }
                    className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-sm shadow-xs"
                    style={{
                      color: favorites.includes(restaurant.id)
                        ? "#E43B4F"
                        : "#3D4152",
                    }}
                    aria-label={`Favourite ${restaurant.name}`}
                  >
                    {favorites.includes(restaurant.id) ? "♥" : "♡"}
                  </button>

                  <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                    <h3 className="truncate text-base font-extrabold text-white">
                      {restaurant.name}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#1BA672] px-1.5 py-0.5 text-[11px] font-extrabold text-white">
                      ★ {restaurant.rating}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-3.5">
                  <div className="flex items-center justify-between text-xs text-[#686B78]">
                    <span className="truncate">
                      {restaurant.cuisines.join(" • ")}
                    </span>
                    <span className="shrink-0 font-semibold text-[#3D4152]">
                      ₹{restaurant.cost} for two
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-[#686B78]">
                    <span className="truncate">{restaurant.location}</span>
                    <span className="shrink-0">{restaurant.distance}</span>
                  </div>

                  {/* Swiggy Emerald Offer Pill */}
                  <div className="mt-3 rounded-lg bg-[#1BA672] px-2.5 py-1.5 text-[11px] font-bold text-white">
                    {restaurant.offer}
                  </div>

                  {/* Soft Mint Bank Offer Pill */}
                  <div className="mt-2 rounded-lg bg-[#E6F8F1] px-2.5 py-1.5 text-[11px] font-bold text-[#138A5B]">
                    Up to 10% off with bank offers
                  </div>

                  {/* Delivery time + ADD+ button */}
                  <div className="mt-3 flex items-center justify-between border-t border-dashed border-[#E5E7EB] pt-3">
                    <span className="text-xs font-semibold text-[#686B78]">
                      ⏱ {restaurant.time}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(restaurant.id)}
                      style={
                        cart[restaurant.id]
                          ? { backgroundColor: "#1BA672", color: "#FFFFFF" }
                          : { backgroundColor: "#FFFFFF", color: "#1BA672" }
                      }
                      className="cursor-pointer rounded-xl border border-[#1BA672] px-4 py-1.5 text-xs font-extrabold transition hover:opacity-90"
                    >
                      {cart[restaurant.id]
                        ? `ADDED ${cart[restaurant.id]} ✓`
                        : "ADD +"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#EAECEF] bg-[#F8F8FA] py-12 text-center">
            <p className="text-base font-bold text-[#02060C]">
              No restaurants match your search
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setActiveFilters([]);
                setQuery("");
              }}
              style={{ backgroundColor: "#FF5200", color: "#FFFFFF" }}
              className="mt-3 cursor-pointer rounded-xl px-5 py-2 text-xs font-extrabold"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* App Banner + Cities + Swiggy Footer */}
      <SwiggyBottomSections />

      {/* Cart Drawer (keeps your existing cart + Smart Add-Ons) */}
      {cartOpen && (
        <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
            aria-label="Your cart"
          >
            <div className="drawer-heading">
              <div>
                <span className="section-kicker">YOUR GOOD STUFF</span>
                <h2>
                  Your <em>cart.</em>
                </h2>
              </div>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                ×
              </button>
            </div>
            {cartItems.length + cartAddOns.length > 0 ? (
              <>
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div
                        className="cart-item-photo"
                        style={{ backgroundImage: `url("${item.image}")` }}
                      />
                      <div className="cart-item-info">
                        <strong>{item.name}</strong>
                        <span>
                          ₹{item.cost} · {item.cuisines[0]}
                        </span>
                      </div>
                      <div className="quantity-control">
                        <button
                          type="button"
                          onClick={() => changeQuantity(item.id, -1)}
                        >
                          −
                        </button>
                        <span>{cart[item.id]}</span>
                        <button
                          type="button"
                          onClick={() => changeQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                  {cartAddOns.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div
                        className="cart-item-photo"
                        style={{ backgroundImage: `url("${item.image}")` }}
                      />
                      <div className="cart-item-info">
                        <strong>{item.name}</strong>
                        <span>
                          ₹{item.price} · {item.restaurant} · Smart Add-On
                        </span>
                      </div>
                      <div className="quantity-control">
                        <button
                          type="button"
                          onClick={() => changeAddOnQuantity(item.id, -1)}
                        >
                          −
                        </button>
                        <span>{item.quantity ?? 1}</span>
                        <button
                          type="button"
                          onClick={() => changeAddOnQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <span>Subtotal</span>
                  <strong>₹{cartTotal}</strong>
                </div>
                <button
                  className="checkout-button"
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setConfirmedEta(
                      (cartItems[0]?.time ?? "30–35 min").replace(
                        "min",
                        "minutes",
                      ),
                    );
                    setConfirmedItems([
                      ...cartItems.map((item) => ({
                        id: item.id,
                        name: item.searchTerms[0]
                          ? formatDishName(item.searchTerms[0])
                          : item.name,
                        restaurant: item.name,
                        price: item.cost,
                        image: item.image,
                        quantity: cart[item.id],
                      })),
                      ...cartAddOns,
                    ]);
                  }}
                >
                  Continue to checkout <span>₹{cartTotal} ↗</span>
                </button>
                <p className="checkout-note">
                  Delivery and taxes calculated at checkout.
                </p>
              </>
            ) : (
              <div className="cart-empty">
                <span>🛍️</span>
                <h3>Your cart’s feeling lonely.</h3>
                <p>Add a favourite and make its day.</p>
                <button type="button" onClick={() => setCartOpen(false)}>
                  Explore the menu
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {cartCount > 0 && !cartOpen && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          style={{ backgroundColor: "#1BA672", color: "#FFFFFF" }}
          className="fixed right-5 bottom-5 z-30 flex cursor-pointer items-center gap-3 rounded-2xl px-5 py-3 text-xs font-extrabold shadow-lg transition hover:opacity-95"
        >
          <span>
            {cartCount} {cartCount === 1 ? "item" : "items"} · ₹{cartTotal}
          </span>
          <span>View Cart →</span>
        </button>
      )}
    </div>
  );
}