"use client";

import { useState } from "react";
import type { OrderedItem } from "./OrderConfirmation";

interface DeliveryTrackingProps {
  items: OrderedItem[];
  estimatedDelivery: string;
  onBack: () => void;
  onDone: () => void;
}

const deliverySteps = [
  { title: "Order confirmed", detail: "The restaurant is preparing your food." },
  { title: "Picked up", detail: "Your delivery partner has collected the order." },
  { title: "On the way", detail: "Your order is getting closer." },
  { title: "Delivered", detail: "Enjoy your meal!" },
];

const riderPositions = [
  { x: 150, y: 315 },
  { x: 286, y: 247 },
  { x: 447, y: 253 },
  { x: 644, y: 121 },
];

export default function DeliveryTracking({
  items,
  estimatedDelivery,
  onBack,
  onDone,
}: DeliveryTrackingProps) {
  const [step, setStep] = useState(0);
  const firstItem = items[0];
  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&origin=The%20Saffron%20House%2C%20Indiranagar%2C%20Bengaluru&destination=100%20Feet%20Road%2C%20Indiranagar%2C%20Bengaluru&travelmode=driving";

  function advanceDemo() {
    if (step === deliverySteps.length - 1) {
      onDone();
      return;
    }
    setStep((current) => Math.min(current + 1, deliverySteps.length - 1));
  }

  return (
    <main className="tracking-page">
      <header className="tracking-header">
        <button className="tracking-back" type="button" onClick={onBack}>
          <span aria-hidden="true">←</span> Order details
        </button>
        <span className="tracking-brand"><span>S</span> food for thought</span>
        <span className="tracking-demo-pill">PROTOTYPE</span>
      </header>

      <div className="tracking-content">
        <div className="tracking-title">
          <span className="section-kicker">YOUR ORDER, ON ITS WAY</span>
          <h1>Delivery <em>tracker.</em></h1>
          <p>Follow a sample delivery around Indiranagar, Bengaluru.</p>
        </div>

        <section className="tracking-map-card" aria-label="Sample delivery route map">
          <div className="tracking-map-label">
            <span className="map-live-dot" />
            SAMPLE DELIVERY ROUTE
            <span>NOT LIVE GPS</span>
          </div>
          <div className="tracking-map">
            <svg
              className="route-map-svg"
              viewBox="0 0 800 440"
              role="img"
              aria-label="Illustrated route from The Saffron House in Indiranagar to your delivery address"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="800" height="440" fill="#edf0e7" />
              <path d="M0 0h215l-35 90H0zM536 0h264v116L662 97zM0 356l170-31 67 115H0z" fill="#dfe9d6" />
              <path d="M225 0h100l-38 83-100 7zM360 0h101l-31 74-102 5zM504 0h26l102 91-50 30-88-72zM0 106l127 21 29 86-156-8zM266 105l121 24-39 77-122-24zM450 139l144 18-61 65-121-17zM94 256l115 8 25 73-98 17zM281 272l118-25 46 61-104 55zM482 271l108-21 73 59-123 28z" fill="#e1e6dc" />
              <path d="M-20 235 830 203M126-30l123 510M415-25l-47 500M678-30l-118 500M-30 115l850 96M-30 350l850-144" fill="none" stroke="#fff" strokeWidth="22" />
              <path d="M-20 235 830 203M126-30l123 510M415-25l-47 500M678-30l-118 500M-30 115l850 96M-30 350l850-144" fill="none" stroke="#d7dcd3" strokeWidth="1.5" />
              <path d="M-10 69 809 329M-20 408 799 61M40-20 753 470" fill="none" stroke="#f8f8f3" strokeWidth="9" />
              <path d="M150 315 C205 296 222 247 286 247 S371 307 447 253 S548 229 644 121" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
              <path d="M150 315 C205 296 222 247 286 247 S371 307 447 253 S548 229 644 121" fill="none" stroke="#ef7635" strokeWidth="6" strokeLinecap="round" strokeDasharray={step === 3 ? "0" : "none"} />
              <g transform={`translate(${riderPositions[step].x} ${riderPositions[step].y})`}>
                <circle r="19" fill="#fff" opacity=".8" />
                <circle r="14" fill="#325b42" stroke="#fff" strokeWidth="3" />
                <path d="M-7 4h14l-2-8H-4zM-4-7h6l3 3h-9z" fill="#fff" />
                <circle cx="-4" cy="6" r="2" fill="#f3a05d" />
                <circle cx="5" cy="6" r="2" fill="#f3a05d" />
              </g>
              <g transform="translate(150 315)">
                <circle r="17" fill="#ed763a" stroke="#fff" strokeWidth="4" />
                <path d="M0-8c-4 0-7 3-7 7 0 5 7 12 7 12S7 4 7-1c0-4-3-7-7-7zm0 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="#fff" />
              </g>
              <g transform="translate(644 121)">
                <circle r="17" fill="#325b42" stroke="#fff" strokeWidth="4" />
                <path d="M0-8c-4 0-7 3-7 7 0 5 7 12 7 12S7 4 7-1c0-4-3-7-7-7zm0 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="#fff" />
              </g>
              <g className="map-place place-pickup" transform="translate(70 352)">
                <rect width="151" height="29" rx="14.5" fill="#fff" />
                <text x="12" y="19" fill="#343a33" fontSize="11" fontWeight="700">THE SAFFRON HOUSE</text>
              </g>
              <g className="map-place place-dropoff" transform="translate(571 79)">
                <rect width="144" height="29" rx="14.5" fill="#fff" />
                <text x="12" y="19" fill="#343a33" fontSize="11" fontWeight="700">YOUR DELIVERY</text>
              </g>
              <text x="343" y="161" fill="#92998d" fontSize="12" fontWeight="600" transform="rotate(-3 343 161)">100 FEET ROAD</text>
              <text x="500" y="365" fill="#92998d" fontSize="12" fontWeight="600" transform="rotate(-9 500 365)">INDIRANAGAR</text>
              <text x="59" y="182" fill="#92998d" fontSize="11" fontWeight="600" transform="rotate(5 59 182)">CMH ROAD</text>
            </svg>
            <div className="map-zoom-controls" aria-hidden="true"><span>+</span><span>−</span></div>
            <span className="map-attribution">Map illustration · sample route</span>
          </div>
          <div className="tracking-map-footer">
            <div><span className="route-key route-pickup" />Restaurant <span className="route-key route-dropoff" />Delivery address</div>
            <a href={directionsUrl} target="_blank" rel="noreferrer">
              Open in Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="tracking-details">
          <div className="tracking-status-card">
            <div className="tracking-status-top">
              <div>
                <span className="section-kicker">ESTIMATED ARRIVAL</span>
                <h2>{step === 3 ? "Your order is here!" : estimatedDelivery}</h2>
              </div>
              <span className={`tracking-status-badge ${step === 3 ? "status-delivered" : ""}`}>
                <span /> {step === 3 ? "DELIVERED" : "IN PROGRESS"}
              </span>
            </div>
            <div className="tracking-progress">
              {deliverySteps.map((deliveryStep, index) => (
                <div
                  className={`progress-step ${index <= step ? "step-complete" : ""} ${index === step ? "step-current" : ""}`}
                  key={deliveryStep.title}
                >
                  <span className="progress-marker">{index < step ? "✓" : index + 1}</span>
                  <div>
                    <strong>{deliveryStep.title}</strong>
                    <small>{deliveryStep.detail}</small>
                  </div>
                </div>
              ))}
            </div>
            <button className="simulate-button" type="button" onClick={advanceDemo}>
              {step === 3 ? "Back to restaurants" : "Simulate next update"}
              <span aria-hidden="true">{step === 3 ? "↗" : "→"}</span>
            </button>
            <p className="prototype-note">Demo only: use “Simulate next update” to move the rider along the sample route.</p>
          </div>

          <aside className="tracking-order-card">
            <span className="section-kicker">ORDER SUMMARY</span>
            <h2>{firstItem?.restaurant ?? "The Saffron House"}</h2>
            <p>{items.reduce((count, item) => count + (item.quantity ?? 1), 0)} items · Indiranagar, Bengaluru</p>
            <div className="tracking-order-items">
              {items.map((item) => (
                <div key={item.id}>
                  <span>{item.quantity ?? 1} × {item.name}</span>
                  <strong>₹{item.price * (item.quantity ?? 1)}</strong>
                </div>
              ))}
            </div>
            <div className="tracking-address">
              <span className="address-dot" />
              <div><strong>Delivering to</strong><span>100 Feet Road, Indiranagar</span></div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
