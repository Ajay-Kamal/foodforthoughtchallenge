"use client";

import { useState } from "react";

const groceries = [
  {
    name: "Fresh Vegetables",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Fresh Fruits",
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Dairy, Bread and Eggs",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Rice, Atta and Dals",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Masalas and Dry Fruits",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Oils and Ghee",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Munchies",
    image:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=400&q=80",
  },
];

const cities = [
  "Bangalore",
  "Gurgaon",
  "Hyderabad",
  "Delhi",
  "Mumbai",
  "Pune",
  "Kolkata",
  "Chennai",
  "Ahmedabad",
  "Chandigarh",
  "Jaipur",
  "Kochi",
  "Coimbatore",
  "Lucknow",
  "Nagpur",
];

export function InstamartSection() {
  return (
    <section id="instamart" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-extrabold tracking-tight text-[#02060C] sm:text-2xl">
          Shop groceries on Instamart
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {groceries.map((item) => (
          <div
            key={item.name}
            className="group flex cursor-pointer flex-col items-center text-center"
          >
            <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#F2F3F7] p-2 transition group-hover:-translate-y-1 group-hover:shadow-md">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full rounded-xl object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs font-bold leading-snug text-[#3D4152]">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SwiggyBottomSections() {
  const [showAllCities, setShowAllCities] = useState(false);
  const visibleCities = showAllCities ? cities : cities.slice(0, 11);

  return (
    <>
      {/* Dark "Get the Swiggy App now!" Banner */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl bg-[#161A1F] px-8 pt-10 pb-0 text-white md:flex-row md:px-14">
          <div className="max-w-md pb-4 text-center md:pb-10 md:text-left">
            <div className="inline-flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF5200] text-sm font-black text-white">
                S
              </span>
              <span className="text-base font-extrabold tracking-tight text-[#FF5200]">
                Swiggy
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Get the Swiggy App now!
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              For best offers and discounts curated specially for you.
            </p>
          </div>

          {/* iPhone Mockup + Floating Food Accents */}
          <div className="relative mt-2 flex items-end justify-center pt-4">
            {/* Floating Left Accents */}
            <span
              aria-hidden="true"
              className="absolute top-6 -left-11 hidden h-10 w-10 -rotate-12 items-center justify-center rounded-full bg-[#242933] text-xl shadow-lg sm:flex"
            >
              🍩
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-4 -left-9 z-20 hidden h-12 w-12 rotate-6 items-center justify-center rounded-2xl bg-[#242933] text-2xl shadow-lg sm:flex"
            >
              🍔
            </span>

            {/* Floating Right Accents */}
            <span
              aria-hidden="true"
              className="absolute top-8 -right-11 hidden h-10 w-10 rotate-12 items-center justify-center rounded-full bg-[#242933] text-xl shadow-lg sm:flex"
            >
              🍽️
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-4 -right-9 z-20 hidden h-12 w-12 -rotate-6 items-center justify-center rounded-2xl bg-[#FF5200] text-2xl shadow-lg sm:flex"
            >
              🧺
            </span>

            {/* Phone Bezel */}
            <div className="relative z-10 w-52 rounded-t-[34px] border-[5px] border-b-0 border-[#4A4F59] bg-[#0B0D11] p-1.5 pb-0 shadow-2xl">
              {/* White Screen */}
              <div className="flex flex-col items-center rounded-t-[26px] bg-white px-5 pt-2.5 pb-5 text-[#02060C]">
                {/* Dynamic Island */}
                <div className="mb-4 h-3.5 w-14 rounded-full bg-[#0B0D11]" />

                {/* Sharp SVG QR Code */}
                <div className="rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-2xs">
                  <svg
                    viewBox="0 0 29 29"
                    className="h-28 w-28"
                    shapeRendering="crispEdges"
                    aria-label="Swiggy App QR Code"
                  >
                    <rect width="29" height="29" fill="#FFFFFF" />
                    {/* Top-Left Finder */}
                    <path
                      d="M1 1h7v7H1V1zm1 1v5h5V2H2zm1 1h3v3H3V3z"
                      fill="#02060C"
                    />
                    {/* Top-Right Finder */}
                    <path
                      d="M21 1h7v7h-7V1zm1 1v5h5V2h-5zm1 1h3v3h-3V3z"
                      fill="#02060C"
                    />
                    {/* Bottom-Left Finder */}
                    <path
                      d="M1 21h7v7H1v-7zm1 1v5h5v-5H2zm1 1h3v3H3v-3z"
                      fill="#02060C"
                    />
                    {/* Alignment & Data Modules */}
                    <path
                      d="M10 1h2v1h-2V1zm4 0h1v2h-1V1zm3 0h2v1h-2V1zm-7 2h1v2h-1V3zm3 0h3v1h-3V3zm5 1h1v2h-1V4zM10 6h2v2h-2V6zm4 0h1v1h-1V6zm2 1h3v1h-3V7zM1 10h2v1H1v-1zm4 0h2v2H5v-2zm4 0h1v3H9v-3zm3 0h2v1h-2v-1zm4 0h3v2h-3v-2zm5 0h2v1h-2v-1zm4 0h3v2h-3v-2zM2 12h2v2H2v-2zm9 1h2v2h-2v-2zm4 1h2v2h-2v-2zm5 0h2v3h-2v-3zm4 0h3v1h-3v-1zM1 15h1v3H1v-3zm3 1h3v1H4v-1zm4 0h2v2H8v-2zm5 1h3v2h-3v-2zm5 0h1v2h-1v-2zm6 0h3v2h-3v-2zM2 18h2v2H2v-2zm4 1h2v1H6v-1zm5 0h1v2h-1v-2zm4 1h2v2h-2v-2zm4 0h4v4h-4v-4zm1 1v2h2v-2h-2zm4-1h2v2h-2v-2zM10 22h2v2h-2v-2zm3 1h2v2h-2v-2zm3 1h1v3h-1v-3zm-6 2h2v2h-2v-2zm4 0h1v2h-1v-2zm4 0h3v2h-3v-2zm5 0h2v2h-2v-2zm4 0h2v2h-2v-2z"
                      fill="#02060C"
                    />
                  </svg>
                </div>

                <p className="mt-2.5 text-xs font-extrabold tracking-tight text-[#FF5200]">
                  Scan to download
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cities with food delivery */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="mb-5 text-xl font-extrabold tracking-tight text-[#02060C] sm:text-2xl">
          Cities with food delivery
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visibleCities.map((city) => (
            <button
              key={city}
              type="button"
              className="cursor-pointer rounded-xl border border-[#E2E2E7] bg-white px-4 py-3 text-center text-xs font-semibold text-[#3D4152] transition hover:border-[#FF5200] hover:text-[#FF5200]"
            >
              Order food online in {city}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowAllCities((prev) => !prev)}
            style={{ color: "#FF5200" }}
            className="cursor-pointer rounded-xl border border-[#E2E2E7] bg-white px-4 py-3 text-center text-xs font-bold transition hover:border-[#FF5200]"
          >
            {showAllCities ? "Show Less ⌃" : "Show More ⌄"}
          </button>
        </div>
      </section>

     {/* Swiggy Footer */}
      <footer id="about" className="mt-6 bg-[#F0F0F5] text-[#3D4152]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5200] text-lg font-black text-white">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C7.8 2 4.5 5.3 4.5 9.4c0 5.3 7.5 12.6 7.5 12.6s7.5-7.3 7.5-12.6C19.5 5.3 16.2 2 12 2zm0 10.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z" />
                </svg>
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-[#FF5200]">
                Swiggy
              </span>
            </div>
            <p className="mt-2.5 text-xs font-medium text-[#686B78]">
              © 2026 Swiggy Limited
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-extrabold text-[#02060C]">Company</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#686B78]">
              <li className="cursor-pointer hover:text-[#02060C]">About Us</li>
              <li className="cursor-pointer hover:text-[#02060C]">Swiggy Corporate</li>
              <li className="cursor-pointer hover:text-[#02060C]">Careers</li>
              <li className="cursor-pointer hover:text-[#02060C]">Team</li>
              <li className="cursor-pointer hover:text-[#02060C]">Swiggy One</li>
              <li className="cursor-pointer hover:text-[#02060C]">Swiggy Instamart</li>
            </ul>
          </div>

          {/* Contact us + Legal */}
          <div>
            <h3 className="text-sm font-extrabold text-[#02060C]">Contact us</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#686B78]">
              <li className="cursor-pointer hover:text-[#02060C]">Help &amp; Support</li>
              <li className="cursor-pointer hover:text-[#02060C]">Partner With Us</li>
              <li className="cursor-pointer hover:text-[#02060C]">Ride With Us</li>
            </ul>

            <h3 className="mt-7 text-sm font-extrabold text-[#02060C]">Legal</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#686B78]">
              <li className="cursor-pointer hover:text-[#02060C]">
                Terms &amp; Conditions
              </li>
              <li className="cursor-pointer hover:text-[#02060C]">Cookie Policy</li>
              <li className="cursor-pointer hover:text-[#02060C]">Privacy Policy</li>
            </ul>
          </div>

          {/* Available in */}
          <div>
            <h3 className="text-sm font-extrabold text-[#02060C]">Available in:</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#686B78]">
              <li className="cursor-pointer hover:text-[#02060C]">Bangalore</li>
              <li className="cursor-pointer hover:text-[#02060C]">Gurgaon</li>
              <li className="cursor-pointer hover:text-[#02060C]">Hyderabad</li>
              <li className="cursor-pointer hover:text-[#02060C]">Delhi</li>
              <li className="cursor-pointer hover:text-[#02060C]">Mumbai</li>
              <li className="cursor-pointer hover:text-[#02060C]">Pune</li>
            </ul>
            <button
              type="button"
              onClick={() => setShowAllCities((prev) => !prev)}
              className="mt-3.5 flex w-28 cursor-pointer items-center justify-between rounded-lg border border-[#D4D5D9] bg-[#F0F0F5] px-2.5 py-1.5 text-[11px] font-semibold text-[#686B78] transition hover:border-[#93959F]"
            >
              <span>685 cities</span>
              <span>⌄</span>
            </button>
          </div>

          {/* Life at Swiggy + Social Links */}
          <div>
            <h3 className="text-sm font-extrabold text-[#02060C]">Life at Swiggy</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#686B78]">
              <li className="cursor-pointer hover:text-[#02060C]">
                Explore With Swiggy
              </li>
              <li className="cursor-pointer hover:text-[#02060C]">Swiggy News</li>
              <li className="cursor-pointer hover:text-[#02060C]">Snackables</li>
            </ul>

            <h3 className="mt-9 text-sm font-extrabold text-[#02060C]">Social Links</h3>
            <div className="mt-3 flex items-center gap-3.5 text-[#3D4152]">
              {/* LinkedIn */}
              <a href="#about" aria-label="LinkedIn" className="hover:text-[#FF5200]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              {/* Instagram */}
              <a href="#about" aria-label="Instagram" className="hover:text-[#FF5200]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* Facebook */}
              <a href="#about" aria-label="Facebook" className="hover:text-[#FF5200]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              {/* Pinterest */}
              <a href="#about" aria-label="Pinterest" className="hover:text-[#FF5200]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-3.64 19.31c-.09-.82-.17-2.09.04-2.99.19-.81 1.22-5.18 1.22-5.18s-.31-.62-.31-1.54c0-1.45.84-2.53 1.88-2.53.89 0 1.32.67 1.32 1.47 0 .89-.57 2.23-.87 3.47-.25 1.04.52 1.88 1.54 1.88 1.85 0 3.27-1.95 3.27-4.77 0-2.49-1.79-4.24-4.35-4.24-2.96 0-4.7 2.22-4.7 4.52 0 .89.34 1.85.77 2.38.09.1.1.19.07.3-.08.33-.26 1.04-.29 1.18-.05.19-.15.23-.35.14-1.3-.61-2.12-2.51-2.12-4.04 0-3.29 2.39-6.31 6.89-6.31 3.62 0 6.43 2.58 6.43 6.02 0 3.59-2.26 6.48-5.41 6.48-1.06 0-2.05-.55-2.39-1.2l-.65 2.48c-.24.91-.88 2.05-1.31 2.75A10 10 0 1 0 12 2z" />
                </svg>
              </a>
              {/* Twitter */}
              <a href="#about" aria-label="Twitter" className="hover:text-[#FF5200]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Store Badges Strip */}
        <div className="mx-auto max-w-6xl border-t border-[#D4D5D9] px-4 py-6 sm:px-6">
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <p className="text-center text-sm font-extrabold tracking-tight text-[#3D4152] sm:text-base">
              For better experience, download the Swiggy app now
            </p>

            <div className="flex items-center gap-3">
              {/* App Store Badge */}
              <a
                href="#about"
                className="flex items-center gap-2 rounded-lg bg-[#02060C] px-3.5 py-2 text-white shadow-xs transition hover:opacity-90"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="leading-none">
                  <span className="block text-[8px] font-medium text-gray-300">
                    Download on the
                  </span>
                  <span className="text-xs font-bold tracking-tight">
                    App Store
                  </span>
                </div>
              </a>

              {/* Google Play Badge */}
              <a
                href="#about"
                className="flex items-center gap-2 rounded-lg bg-[#02060C] px-3.5 py-2 text-white shadow-xs transition hover:opacity-90"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M3.6 2.3c-.4.4-.6 1-.6 1.8v15.8c0 .8.2 1.4.6 1.8l.1.1 8.9-8.9v-.2L3.7 2.2l-.1.1z" />
                  <path fill="#34A853" d="M15.6 15.9l-3-3v-.2l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1 0z" />
                  <path fill="#FBBC05" d="M15.7 15.8l-3.1-3.1-9 9c.3.3.9.4 1.5 0l10.6-5.9z" />
                  <path fill="#EA4335" d="M15.7 8.2L5.1 2.3c-.6-.4-1.2-.3-1.5 0l9 9 3.1-3.1z" />
                </svg>
                <div className="leading-none">
                  <span className="block text-[8px] font-medium text-gray-300 uppercase">
                    GET IT ON
                  </span>
                  <span className="text-xs font-bold tracking-tight">
                    Google Play
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}