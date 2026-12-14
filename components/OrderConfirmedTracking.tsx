"use client";

import React from "react";
import type { SmartAddOnItem, TrackedOrderItem } from "./OrderTracking";

interface OrderConfirmedTrackingProps {
  mainItems: TrackedOrderItem[];
  addOnItems: { item: SmartAddOnItem; qty: number }[];
  onBack: () => void;
  onGoHome: () => void;
}

export default function OrderConfirmedTracking({
  mainItems,
  addOnItems,
  onBack,
  onGoHome,
}: OrderConfirmedTrackingProps) {
  const mainRestaurant = mainItems[0]?.restaurant || "Golden Juice Centre";
  const addOnRestaurant =
    addOnItems[0]?.item.category === "same"
      ? mainRestaurant
      : addOnItems[0]?.item.subtitle || "Cafe Brew House";

  const mainTotal = mainItems.reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 1),
    0,
  );
  const addOnTotal = addOnItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0,
  );
  const grandTotal = mainTotal + addOnTotal;

  const mainNames = mainItems.map((i) => i.name).join(", ");
  const addOnNames =
    addOnItems.length > 0
      ? addOnItems.map((e) => e.item.name).join(", ")
      : "No add-ons selected";

  const now = new Date();
  const formatTime = (offsetMins: number) => {
    const d = new Date(now.getTime() + offsetMins * 60000);
    return `Today, ${d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#02060C] flex flex-col">
      {/* Top Navbar */}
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

          {/* Search Bar */}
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

          {/* Right Nav Actions */}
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

      {/* Main Container */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-3 sm:px-6 py-4 space-y-4">
        {/* Top Green Confirmation Banner */}
        <section
          className="rounded-2xl border px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs"
          style={{ backgroundColor: "#F2FBF7", borderColor: "#C8EEDF" }}
        >
          <div className="flex items-center gap-3.5">
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 shadow-xs"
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
              <h1 className="text-[18px] font-extrabold text-[#02060C] leading-tight">
                Add-On Order Confirmed!
              </h1>
              <p className="text-[13px] font-medium text-[#3D4152] mt-0.5">
                Added to your existing order. It will be delivered together.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6 lg:border-l lg:border-[#C8EEDF] lg:pl-6">
            <div className="flex items-center gap-3">
              <img
                src={
                  mainItems[0]?.image ||
                  "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=120&q=80"
                }
                alt={mainNames}
                className="w-10 h-10 rounded-xl object-cover shrink-0 border border-black/10"
              />
              <div className="text-[12.5px] space-y-0.5">
                <div className="flex items-center justify-between gap-6">
                  <span className="text-[#3D4152]">
                    <strong className="text-[#02060C]">Main Order:</strong>{" "}
                    {mainNames}
                  </span>
                  <strong className="text-[#02060C]">₹{mainTotal}</strong>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <span className="text-[#3D4152]">
                    <strong className="text-[#02060C]">Add-Ons:</strong>{" "}
                    {addOnNames}
                  </span>
                  <strong className="text-[#02060C]">₹{addOnTotal}</strong>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[11px] font-semibold text-[#686B78]">
                Total Paid
              </div>
              <div
                className="text-[22px] font-extrabold leading-tight"
                style={{ color: "#1BA672" }}
              >
                ₹{grandTotal}
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left 8 Cols: Combined Route Map + Order Items Strip */}
          <div className="lg:col-span-8 space-y-4">
            {/* Map Card */}
            <div className="relative rounded-2xl overflow-hidden bg-white border border-black/5 shadow-xs min-h-[380px] sm:min-h-[410px]">
              {/* Floating Top-Left Order Header */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-3 bg-white/95 backdrop-blur-xs px-3.5 py-2.5 rounded-2xl shadow-md border border-black/5">
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="Go back"
                  className="w-8 h-8 rounded-full bg-[#F4F5F7] hover:bg-[#E7E9EE] flex items-center justify-center transition cursor-pointer"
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
                  <div className="text-[16px] font-extrabold text-[#02060C] leading-tight">
                    Order on the way
                  </div>
                  <div className="text-[12px] font-semibold text-[#686B78]">
                    Arriving in 16 mins
                  </div>
                </div>
              </div>

              {/* Vector Map */}
              <svg
                viewBox="0 0 900 440"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-[380px] sm:h-[410px] block"
              >
                <rect width="900" height="440" fill="#F2F3F5" />
                <path d="M80 120 L160 105 L175 165 L95 175 Z" fill="#DDF0DC" />
                <path d="M620 260 L710 245 L725 320 L635 330 Z" fill="#DDF0DC" />
                <path
                  d="M275 215 Q300 190 325 215 Q330 240 300 250 Q270 245 275 215 Z"
                  fill="#B9DCFA"
                />
                <path
                  d="M720 120 Q755 100 780 130 Q765 165 730 155 Q710 140 720 120 Z"
                  fill="#B9DCFA"
                />
                <g stroke="#E2E5EA" strokeWidth="3" fill="none">
                  <path d="M0 100 L900 90" />
                  <path d="M0 220 L900 205" />
                  <path d="M0 340 L900 325" />
                  <path d="M160 0 L185 440" />
                  <path d="M360 0 L345 440" />
                  <path d="M560 0 L535 440" />
                  <path d="M760 0 L785 440" />
                </g>
                <g
                  stroke="#FFFFFF"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                >
                  <path d="M0 150 Q300 125 600 160 T900 145" />
                  <path d="M80 390 Q280 345 440 330 T850 375" />
                  <path d="M400 430 Q435 280 480 190 T550 15" />
                </g>
                <g
                  fill="#7A818E"
                  fontFamily="sans-serif"
                  fontWeight="600"
                  fontSize="12"
                >
                  <text x="220" y="75">VINAYAKA NAGAR</text>
                  <text x="45" y="215">PRAGATHNAGAR</text>
                  <text x="165" y="275" fontSize="14" fill="#5B626E">
                    Kothaguda
                  </text>
                  <text x="640" y="220">JUBILEE ENCLAVE</text>
                  <text x="515" y="310" fontSize="14" fill="#5B626E">
                    WHITEFIELDS
                  </text>
                </g>
                <g fill="#9AA0AA" fontFamily="sans-serif" fontSize="10.5">
                  <text x="200" y="135">Hitech City Main Rd</text>
                  <text x="155" y="365">Kothaguda Rd</text>
                  <text x="530" y="385">Gachibowli - Miyapur Rd</text>
                </g>

                {/* Orange Combined Route Path */}
                <path
                  d="M445 75 L465 110 L515 130 L500 195 L435 265 L350 295 L345 330 L270 355"
                  fill="none"
                  stroke="#FF5200"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Orange Branch to Main Restaurant */}
                <path
                  d="M515 130 L525 115"
                  fill="none"
                  stroke="#FF5200"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Pin 1: Add-On Restaurant (Top) */}
              <div className="absolute left-[46%] top-[9%] flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#7F1D1D] text-white flex items-center justify-center shadow-md border-2 border-white shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1v1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8h14zm0 6h1a2 2 0 0 0 0-4h-1v4z" />
                  </svg>
                </span>
                <div className="bg-white px-3 py-1.5 rounded-xl shadow-md border border-black/5 leading-tight">
                  <div className="text-[11px] font-extrabold text-[#02060C]">
                    {addOnRestaurant}
                  </div>
                  <div className="text-[10px] font-semibold text-[#686B78]">
                    (Add-On)
                  </div>
                </div>
              </div>

              {/* Pin 2: Original Restaurant */}
              <div className="absolute left-[56%] top-[21%] flex items-center gap-2">
                <span
                  className="w-8 h-8 rounded-full text-white flex items-center justify-center shadow-md border-2 border-white shrink-0"
                  style={{ backgroundColor: "#F59E0B" }}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
                  </svg>
                </span>
                <div className="bg-white px-3 py-1.5 rounded-xl shadow-md border border-black/5 leading-tight">
                  <div className="text-[11px] font-extrabold text-[#02060C]">
                    {mainRestaurant}
                  </div>
                  <div className="text-[10px] font-semibold text-[#686B78]">
                    (Original Order)
                  </div>
                </div>
              </div>

              {/* Scooter Rider Mid-Route (Facing down-left toward Your Location) */}
              <div className="absolute left-[44%] top-[61%] -translate-x-1/2 -translate-y-1/2 drop-shadow-md">
                <svg
                  viewBox="0 0 84 74"
                  className="w-16 h-14 shrink-0 drop-shadow-md"
                  style={{ transform: "scaleX(-1) rotate(32deg)" }}
                  fill="none"
                >
                  {/* Back & Front Wheels */}
                  <circle cx="22" cy="55" r="9.5" fill="#18181B" />
                  <circle cx="22" cy="55" r="4.2" fill="#FFFFFF" />
                  <circle cx="22" cy="55" r="1.6" fill="#6B7280" />

                  <circle cx="59" cy="47" r="9.5" fill="#18181B" />
                  <circle cx="59" cy="47" r="4.2" fill="#FFFFFF" />
                  <circle cx="59" cy="47" r="1.6" fill="#6B7280" />

                  {/* Scooter Rear Body & Front Fender */}
                  <path
                    d="M11 49 C12 40 20 37 29 38 L44 37 L49 27 L55 27 L53 45 C47 48 39 49 32 49 L14 51 Z"
                    fill="#FF5200"
                  />
                  <path
                    d="M49 39 C53 34 62 34 67 39 L63 42 C59 39 54 40 51 43 Z"
                    fill="#FF5200"
                  />

                  {/* Black Seat */}
                  <path
                    d="M16 39 C22 36 30 35 35 37 L34 40 L15 41 Z"
                    fill="#1F2937"
                  />

                  {/* Rider Leg & Shoe */}
                  <path
                    d="M27 36 L40 33 L44 43 L49 43"
                    stroke="#1F2937"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Rider Orange Shirt & Arm */}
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

                  {/* Rider Head & Helmet */}
                  <circle cx="27.5" cy="16" r="4.5" fill="#FDBA74" />
                  <path d="M23 15 C23 10 31 9 32 14 L23 15 Z" fill="#FF5200" />
                  <path
                    d="M22 14.5 L33 13.5"
                    stroke="#EA580C"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  {/* Front Swiggy Delivery Box */}
                  <path
                    d="M45 22 L62 15 L67 30 L50 37 Z"
                    fill="#FF5200"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  {/* White Swiggy Pin on Box */}
                  <path
                    d="M56.5 22.5 C54.8 22.5 53.5 23.8 53.5 25.5 C53.5 27.6 56.5 30.5 56.5 30.5 C56.5 30.5 59.5 27.6 59.5 25.5 C59.5 23.8 58.2 22.5 56.5 22.5 Z"
                    fill="#FFFFFF"
                  />
                  <circle cx="56.5" cy="25.3" r="1.1" fill="#FF5200" />
                </svg>
              </div>

              {/* Pin 3: Your Location (Bottom-Left) */}
              <div className="absolute left-[26%] bottom-[10%] flex items-center gap-2">
                <span
                  className="w-9 h-9 rounded-full text-white flex items-center justify-center shadow-md border-2 border-white shrink-0"
                  style={{ backgroundColor: "#FF5200" }}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                  </svg>
                </span>
                <div className="bg-white px-3.5 py-1.5 rounded-xl shadow-md border border-black/5 leading-tight text-center">
                  <div className="text-[11px] font-extrabold text-[#02060C]">
                    Your Location
                  </div>
                  <div className="text-[10px] font-semibold text-[#686B78]">
                    (Delivery)
                  </div>
                </div>
              </div>

              <div className="absolute bottom-3 left-4 text-[13px] font-bold text-[#5F6368]/80 select-none">
                Google
              </div>

              <button
                type="button"
                aria-label="Center map"
                className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white shadow-md border border-black/10 flex items-center justify-center text-[#3D4152] cursor-pointer"
              >
                ⌖
              </button>
            </div>

            {/* Bottom Combined Order Strip */}
            <div className="bg-white rounded-2xl border border-black/5 shadow-xs p-4 flex flex-col md:flex-row md:items-center gap-5">
              {/* Original Order */}
              <div className="md:pr-5 md:border-r md:border-black/10 min-w-[230px]">
                <span
                  className="inline-block px-2.5 py-1 rounded-md text-[11px] font-extrabold mb-2.5"
                  style={{ backgroundColor: "#FFF0E6", color: "#B83B00" }}
                >
                  Your Order (Original)
                </span>
                <div className="space-y-2">
                  {mainItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={
                            item.image ||
                            "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=100&q=80"
                          }
                          alt={item.name}
                          className="w-11 h-11 rounded-xl object-cover shrink-0 bg-[#F4F5F7]"
                        />
                        <div className="min-w-0">
                          <div className="text-[13px] font-bold text-[#02060C] truncate">
                            {item.name} ×{item.quantity ?? 1}
                          </div>
                          <div className="text-[11px] text-[#686B78] truncate">
                            {item.restaurant}
                          </div>
                        </div>
                      </div>
                      <span className="text-[13.5px] font-extrabold text-[#02060C] shrink-0">
                        ₹{item.price * (item.quantity ?? 1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add-Ons */}
              <div className="flex-1">
                <span
                  className="inline-block px-2.5 py-1 rounded-md text-[11px] font-extrabold mb-2.5"
                  style={{ backgroundColor: "#F3E8FF", color: "#6B21A8" }}
                >
                  Your Add-Ons
                </span>
                {addOnItems.length > 0 ? (
                  <div className="flex flex-wrap gap-5">
                    {addOnItems.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 min-w-[200px]"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-11 h-11 rounded-xl object-cover shrink-0 bg-[#F4F5F7]"
                          />
                          <div className="min-w-0">
                            <div className="text-[13px] font-bold text-[#02060C] truncate">
                              {item.name} ×{qty}
                            </div>
                            <div className="text-[11px] text-[#686B78] truncate">
                              {item.category === "same"
                                ? mainRestaurant
                                : item.subtitle}
                            </div>
                          </div>
                        </div>
                        <span className="text-[13.5px] font-extrabold text-[#02060C] shrink-0">
                          ₹{item.price * qty}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[12.5px] text-[#686B78]">
                    No extra add-ons selected.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Delivery Details Timeline + Green Banner */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl border border-black/5 shadow-xs p-5">
              <div className="flex items-center gap-2.5 mb-5">
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "#FFF0E6", color: "#FF5200" }}
                >
                  🛍
                </span>
                <h2 className="text-[16px] font-extrabold text-[#02060C]">
                  Delivery Details
                </h2>
              </div>

              <div className="space-y-5 relative pl-7">
                {/* Vertical connector line */}
                <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-[#E5E7EB]" />

                {/* Step 1 */}
                <div className="relative">
                  <span
                    className="absolute -left-7 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-white text-[11px] font-bold"
                    style={{ backgroundColor: "#1BA672" }}
                  >
                    ✓
                  </span>
                  <div className="text-[13.5px] font-bold text-[#02060C]">
                    Order Placed
                  </div>
                  <div className="text-[11.5px] text-[#686B78]">
                    {formatTime(-8)}
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative">
                  <span
                    className="absolute -left-7 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-white text-[11px] font-bold"
                    style={{ backgroundColor: "#1BA672" }}
                  >
                    ✓
                  </span>
                  <div className="text-[13.5px] font-bold text-[#02060C]">
                    Add-On Confirmed
                  </div>
                  <div className="text-[11.5px] text-[#686B78]">
                    {formatTime(-6)}
                  </div>
                </div>

                {/* Step 3 (Active) */}
                <div className="relative">
                  <span
                    className="absolute -left-7 top-0.5 w-6 h-6 rounded-full border-4 bg-white flex items-center justify-center"
                    style={{ borderColor: "#FF5200" }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: "#FF5200" }}
                    />
                  </span>
                  <div
                    className="text-[13.5px] font-extrabold"
                    style={{ color: "#FF5200" }}
                  >
                    Picked Up
                  </div>
                  <div className="text-[12px] text-[#3D4152] mt-0.5">
                    Both orders picked up ({mainNames}
                    {addOnItems.length > 0 ? ` + ${addOnNames}` : ""})
                  </div>
                  <div className="text-[11.5px] text-[#686B78] mt-0.5">
                    {formatTime(0)}
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative">
                  <span className="absolute -left-7 top-0.5 w-6 h-6 rounded-full border-2 border-[#D1D5DB] bg-white" />
                  <div className="text-[13.5px] font-bold text-[#02060C]">
                    Out for Delivery
                  </div>
                  <div className="text-[11.5px] text-[#686B78]">
                    On the way to your location
                  </div>
                </div>

                {/* Step 5 */}
                <div className="relative">
                  <span className="absolute -left-7 top-0.5 w-6 h-6 rounded-full border-2 border-[#D1D5DB] bg-white" />
                  <div className="text-[13.5px] font-bold text-[#02060C]">
                    Arriving Soon
                  </div>
                  <div className="text-[11.5px] text-[#686B78]">
                    Est. in 16 mins
                  </div>
                </div>
              </div>
            </div>

            {/* Delivered Together Pill */}
            <div
              className="rounded-2xl border p-4 flex items-center justify-between gap-3"
              style={{ backgroundColor: "#F2FBF7", borderColor: "#C8EEDF" }}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">🛵</span>
                <div>
                  <div className="text-[13px] font-extrabold text-[#02060C]">
                    Both orders will be delivered together
                  </div>
                  <div className="text-[11.5px] font-medium text-[#686B78]">
                    No extra delivery charge
                  </div>
                </div>
              </div>
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[11px] font-bold shrink-0"
                style={{ backgroundColor: "#1BA672" }}
              >
                ✓
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}