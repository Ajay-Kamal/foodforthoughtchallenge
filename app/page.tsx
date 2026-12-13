"use client";

import { useMemo, useState } from "react";
import OrderConfirmation, {
  type OrderedItem,
} from "@/components/OrderConfirmation";
import SmartAddOns from "@/components/SmartAddOns";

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
};

const restaurants: Restaurant[] = [
  {
    id: 1,
    name: "The Saffron House",
    cuisines: ["North Indian", "Biryani"],
    rating: "4.6",
    time: "25–30 min",
    cost: 320,
    offer: "ITEMS AT ₹99",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85",
    tag: "BESTSELLER",
    searchTerms: ["chicken biryani", "paneer tikka", "butter chicken"],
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
  },
];

const cuisines = [
  { name: "Biryani", icon: "🍛" },
  { name: "Pizza", icon: "🍕" },
  { name: "Burgers", icon: "🍔" },
  { name: "Asian", icon: "🥢" },
  { name: "Healthy", icon: "🥗" },
  { name: "Desserts", icon: "🍰" },
  { name: "Cafe", icon: "☕" },
  { name: "North Indian", icon: "🫓" },
];

const filters = ["Rating 4.5+", "Under ₹300", "Fast delivery"];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" />
      <circle cx="10" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [confirmedItems, setConfirmedItems] = useState<OrderedItem[] | null>(null);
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
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="Swiggy home">
          <span className="brand-mark">S</span>
          <span className="brand-name">swiggy</span>
        </a>
        <button className="location" type="button">
          <span className="location-pin">⌖</span>
          <span>
            <strong>Work</strong>
            <small>Indiranagar, Bengaluru</small>
          </span>
          <span className="chevron">⌄</span>
        </button>
        <nav className="top-nav" aria-label="Main navigation">
          <a href="#restaurants">Restaurants</a>
          <a href="#offers">Offers <span className="nav-new">NEW</span></a>
          <a href="#about">Help</a>
        </nav>
        <button
          className="cart-button"
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart, ${cartCount} items`}
        >
          <CartIcon />
          <span>Cart</span>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> GOOD FOOD. GOOD MOOD.</div>
          <h1>
            Your next
            <br />
            <span>great meal</span>
            <br />
            is a tap away.
          </h1>
          <p>From your favourite comfort food to something new — find your kind of delicious.</p>
          <label className="hero-search">
            <SearchIcon />
            <input
              aria-label="Search dishes, restaurants, or cuisines"
              placeholder="Dishes, restaurants, cuisines..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <span className="search-shortcut">↵</span>
          </label>
          <div className="hero-footnote">
            <span className="live-dot" /> Delivering happiness in <strong>30 mins</strong>
          </div>
        </div>
        <div className="hero-art" aria-label="A table filled with delicious food" role="img">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-photo">
            <span className="photo-sticker sticker-top">MADE FOR<br />YOUR MOOD</span>
            <span className="photo-sticker sticker-bottom">a little treat<br />goes a long way ✳</span>
          </div>
          <div className="floating-note">
            <span className="note-icon">✦</span>
            <span><strong>Good things</strong><small>are on the menu</small></span>
          </div>
          <span className="hero-sparkle sparkle-one">✳</span>
          <span className="hero-sparkle sparkle-two">✦</span>
        </div>
        <div className="hero-bottom-line">
          <span>01 — MADE FOR YOUR CRAVINGS</span>
          <span>SCROLL TO EXPLORE <span className="down-arrow">↓</span></span>
        </div>
      </section>

      <section className="content-section categories-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">A LITTLE BIT OF EVERYTHING</span>
            <h2>What are you <em>craving?</em></h2>
          </div>
          <button
            className="text-button"
            type="button"
            onClick={() => setCategory("All")}
          >
            View all <span>↗</span>
          </button>
        </div>
        <div className="category-list">
          {cuisines.map((cuisine, index) => (
            <button
              className={`category-item ${category === cuisine.name ? "selected" : ""}`}
              key={cuisine.name}
              type="button"
              onClick={() => setCategory(category === cuisine.name ? "All" : cuisine.name)}
            >
              <span className={`category-visual category-color-${index}`}>
                <span>{cuisine.icon}</span>
              </span>
              <span>{cuisine.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="offer-band" id="offers">
        <div className="offer-content">
          <span className="offer-kicker">A LITTLE EXTRA JOY</span>
          <h2>Good food.<br /><em>Better plans.</em></h2>
          <p>Delicious deals for whatever kind of day you’re having.</p>
          <a href="#restaurants">See what’s cooking <span>↗</span></a>
        </div>
        <div className="offer-art" aria-hidden="true">
          <div className="offer-sun" />
          <div className="offer-food offer-food-main" />
          <div className="offer-food offer-food-small" />
          <span className="offer-badge">A GOOD<br />DEAL ✳</span>
          <span className="offer-doodle">✳</span>
        </div>
        <div className="offer-side-label">THE GOOD STUFF · EST. EVERY DAY</div>
      </section>

      <section className="content-section restaurant-section" id="restaurants">
        <div className="section-heading restaurant-heading">
          <div>
            <span className="section-kicker">PICKED FOR YOU · IN INDIRANAGAR</span>
            <h2>Local <em>favourites.</em></h2>
          </div>
          <span className="results-note">{visibleRestaurants.length} delicious options</span>
        </div>
        <div className="filter-row">
          <button
            type="button"
            className={`filter-chip ${category === "All" ? "filter-active" : ""}`}
            onClick={() => setCategory("All")}
          >
            <span className="filter-icon">☷</span> All restaurants
          </button>
          {filters.map((filter) => (
            <button
              type="button"
              className={`filter-chip ${activeFilters.includes(filter) ? "filter-active" : ""}`}
              key={filter}
              onClick={() => toggleFilter(filter)}
            >
              {filter === "Rating 4.5+" ? "★ " : filter === "Under ₹300" ? "₹ " : "◷ "}
              {filter}
            </button>
          ))}
          {(category !== "All" || activeFilters.length > 0 || query) && (
            <button
              type="button"
              className="clear-filter"
              onClick={() => {
                setCategory("All");
                setActiveFilters([]);
                setQuery("");
              }}
            >
              Clear all
            </button>
          )}
        </div>

        {visibleRestaurants.length > 0 ? (
          <div className="restaurant-grid">
            {visibleRestaurants.map((restaurant, index) => (
              <article className="restaurant-card" key={restaurant.id}>
                <div
                  className="restaurant-image"
                  style={{ backgroundImage: `url("${restaurant.image}")` }}
                  role="img"
                  aria-label={`${restaurant.cuisines[0]} from ${restaurant.name}`}
                >
                  <span className="restaurant-tag">{restaurant.tag}</span>
                  <span className="offer-ribbon">{restaurant.offer}</span>
                  <button
                    type="button"
                    className={`favorite-button ${favorites.includes(restaurant.id) ? "is-favorite" : ""}`}
                    onClick={() =>
                      setFavorites((current) =>
                        current.includes(restaurant.id)
                          ? current.filter((id) => id !== restaurant.id)
                          : [...current, restaurant.id],
                      )
                    }
                    aria-label={`${favorites.includes(restaurant.id) ? "Remove" : "Add"} ${restaurant.name} ${favorites.includes(restaurant.id) ? "from" : "to"} favourites`}
                  >
                    {favorites.includes(restaurant.id) ? "♥" : "♡"}
                  </button>
                </div>
                <div className="restaurant-info">
                  <div className="restaurant-title-row">
                    <h3>{restaurant.name}</h3>
                    <span className="rating"><span>★</span> {restaurant.rating}</span>
                  </div>
                  <p>{restaurant.cuisines.join(", ")}</p>
                  <div className="restaurant-meta">
                    <span>◷ &nbsp;{restaurant.time}</span>
                    <span>₹{restaurant.cost} for two</span>
                  </div>
                  <div className="card-bottom">
                    <span className="card-pick">A GOOD PICK <span>✳</span></span>
                    <button
                      className={`add-button ${cart[restaurant.id] ? "added" : ""}`}
                      type="button"
                      onClick={() => addToCart(restaurant.id)}
                      aria-label={`Add ${restaurant.name} to cart`}
                    >
                      {cart[restaurant.id] ? `ADDED ${cart[restaurant.id]} ✓` : "ADD +"}
                    </button>
                  </div>
                </div>
                <span className="card-index">0{index + 1}</span>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span>🍽️</span>
            <h3>No bites found just yet.</h3>
            <p>Try a different search or clear the filters to see all the good stuff.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setActiveFilters([]);
                setQuery("");
              }}
            >
              Show me everything
            </button>
          </div>
        )}
      </section>

      <footer id="about">
        <a className="footer-brand" href="#">swiggy<span>✳</span></a>
        <p>Made for hungry hearts, everywhere.</p>
        <span className="footer-note">© 2026 · GOOD FOOD CLUB</span>
      </footer>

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
                <h2>Your <em>cart.</em></h2>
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
                      <div className="cart-item-photo" style={{ backgroundImage: `url("${item.image}")` }} />
                      <div className="cart-item-info">
                        <strong>{item.name}</strong>
                        <span>₹{item.cost} · {item.cuisines[0]}</span>
                      </div>
                      <div className="quantity-control">
                        <button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button>
                        <span>{cart[item.id]}</span>
                        <button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button>
                      </div>
                    </div>
                  ))}
                  {cartAddOns.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-item-photo" style={{ backgroundImage: `url("${item.image}")` }} />
                      <div className="cart-item-info">
                        <strong>{item.name}</strong>
                        <span>₹{item.price} · {item.restaurant} · Smart Add-On</span>
                      </div>
                      <div className="quantity-control">
                        <button type="button" onClick={() => changeAddOnQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button>
                        <span>{item.quantity ?? 1}</span>
                        <button type="button" onClick={() => changeAddOnQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <span>Subtotal</span><strong>₹{cartTotal}</strong>
                </div>
                <button
                  className="checkout-button"
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setConfirmedEta(
                      (cartItems[0]?.time ?? "30–35 min").replace("min", "minutes"),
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
                <p className="checkout-note">Delivery and taxes calculated at checkout.</p>
              </>
            ) : (
              <div className="cart-empty">
                <span>🛍️</span>
                <h3>Your cart’s feeling lonely.</h3>
                <p>Add a favourite and make its day.</p>
                <button type="button" onClick={() => setCartOpen(false)}>Explore the menu</button>
              </div>
            )}
          </aside>
        </div>
      )}
      {cartCount > 0 && !cartOpen && (
        <button className="floating-cart" type="button" onClick={() => setCartOpen(true)}>
          <CartIcon /> <span>{cartCount} {cartCount === 1 ? "item" : "items"} added</span> <strong>View cart ↗</strong>
        </button>
      )}
    </main>
  );
}
