# Crunch Broast — Restaurant Website

A premium, frontend-only fried-chicken restaurant website built with React, Vite,
Tailwind CSS, Framer Motion, React Router and Lucide icons. Inspired by the vibe
of Egyptian broast restaurants — modernized with bold typography, rich food
photography, looping promo video and smooth motion throughout.

## Features

- Sticky navbar with scroll styling, animated mobile menu and live cart badge
- Animated hero with floating food elements and a marquee strip
- Promotional looping video section with poster fallback
- Filterable / searchable menu (5 categories, 20 mock products, EGP prices)
- Best-seller badges, wishlist toggle, add-to-cart with feedback
- Fully functional cart drawer: quantities, removal, subtotal, empty state,
  localStorage persistence
- Editorial featured-food showcase with scroll reveals
- Why-choose-us, sample branch cards with map links, review carousel
- Newsletter + contact forms with frontend-only validation
- Responsive (mobile-first), reduced-motion friendly, image fallbacks

No backend, no API calls, no real payments — everything runs in the browser
with mock data.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   Navbar, Hero, PromoVideo, MenuGrid, ProductCard, BestSellers,
                FeaturedShowcase, WhyUs, Locations, Reviews, Newsletter,
                CartDrawer, SectionHeading, Footer
  context/      CartContext (cart + wishlist + localStorage)
  data/         products.js, locations.js, reviews.js (mock data)
  lib/          images.js (fallback helpers)
  pages/        Home, MenuPage, AboutPage, LocationsPage, ContactPage
```

Images are hot-linked from Unsplash and the video from Pexels (free stock
licenses). For production, download and self-host the assets.
