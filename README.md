# Swiggy Food for Thought

A responsive food-discovery and ordering interface inspired by Swiggy. Browse local restaurant picks, search by restaurant, cuisine, or dish, and try the interactive cart.

## Features

- Search restaurants, cuisines, and sample dish names.
- Filter restaurant cards by cuisine, rating, price, and delivery time.
- Save restaurants to favourites.
- Add restaurant picks to the cart, update quantities, and see the subtotal.
- Responsive layouts for desktop and mobile.

This is a front-end demo: restaurant data and cart state are stored in the page, and checkout is not connected to an ordering service. Food photography is loaded from Unsplash.

## Getting started

### Requirements

- Node.js (LTS recommended)
- npm

### Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Razorpay demo checkout

The checkout is a local UI demo and does not require Razorpay credentials,
load the Razorpay Checkout script, call Razorpay, or collect/process real
payments.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Tech stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS 4 with custom global styles
