# Pawsy — Premium Pet Store & Pet Lifestyle Ecommerce Template

**Pawsy — Because Every Paw Deserves the Best.**
Designed by PixelCoderStudio at Megamart.

A complete, premium, fully responsive pet ecommerce template built with **React + Vite + Tailwind CSS + React Router + Framer Motion + Lucide**. Everything runs in the browser — no backend, no database, no real payments.

## Features

- **Homepage** with announcement bar, sticky navigation with hover dropdowns and live search, hero, trust bar, category grid, bestsellers with tabs, seasonal banner, shop-by-pet, new arrivals, bundles, pet-profile teaser, testimonials, journal preview and newsletter.
- **Shop catalog** with 56 sample products, category landing heroes, filters (category, pet type, price, rating, labels), sorting, grid/list view, pagination, active filter chips, skeleton loading and empty states.
- **Product detail** with zoomable gallery and thumbnails, variants, quantity, add to cart, buy now, wishlist, shipping accordions, specifications, reviews (with demo review form), related and recently viewed products.
- **Quick view modal** and **cart drawer** with variant switching and free-shipping meter.
- **Pet profiles** (stored in LocalStorage) that drive personalised recommendations.
- **Wishlist** and **cart** pages with discount codes (`PAWSY10`, `WELCOME15`, `FREESHIP`), demo shipping and tax.
- **Bundles & subscription demo** with delivery frequency pricing (clearly labelled as a demonstration).
- **Build-your-own bundle** with tiered savings (10% / 12% / 15%) applied per line in the bag, plus seasonal offer countdown, testimonial carousel, "#pawsypack" photo gallery, same-day dispatch countdown, sticky add-to-cart bar, Paw Points and pet birthday reminders.
- **Multi-step checkout** with validation, demo payment, paw-print confetti and order confirmation.
- **Order tracking** with an animated 5-step timeline and demo progress control.
- **Journal** with 12 editorial articles, categories, article pages and related posts.
- **About, Our Story, Contact, FAQ, Shipping & Returns, Account, Order History, Privacy, Terms** and a 404 page.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build (dist/index.html — a single self-contained file)
npm run preview  # preview the production build
```

## Project structure

```
src/
  assets/          generated brand imagery (inlined at build time)
  data/            products, categories, articles, reviews, bundles, orders, images
  context/         StoreContext — cart, wishlist, pets, orders, user, toasts (LocalStorage)
  components/
    layout/        announcement bar, navbar, footer, layout with page transitions
    home/          homepage sections
    product/       product card, quick view, variant picker
    cart/          cart drawer + free shipping meter
    journal/       article card
    ui/            buttons, primitives, overlays, forms, toaster, image with fallback
  pages/           all routed pages
```

## Customisation

- **Brand colours & fonts** — edit the `@theme` tokens in `src/index.css` (`--color-cream`, `--color-mint`, `--color-teal`, `--color-coral`, `--color-butter`, `--font-display`, `--font-sans`).
- **Products** — add or edit entries in `src/data/products.ts`. Categories and counts update automatically.
- **Discount codes** — `DISCOUNT_CODES` in `src/context/StoreContext.tsx`.
- **Shipping & tax** — `FREE_SHIPPING_THRESHOLD`, `STANDARD_SHIPPING`, `EXPRESS_SHIPPING`, `TAX_RATE` in the same file.
- **Journal** — `src/data/articles.ts`; bundles and subscription frequencies — `src/data/bundles.ts`; FAQs and testimonials — `src/data/reviews.ts`.
- **Imagery** — 78 key catalog photos (every product, category, article and bundle image) are bundled in `src/assets/pexels/` as compressed WebP and inlined into the build, so the site is complete offline; higher-resolution versions load automatically when online, and any image that fails renders a designed fallback tile. Replace files in `src/assets/` (brand imagery) or `src/assets/pexels/` (catalog) to customise.
- **Routing** — the app uses `HashRouter` so that deep links work when the single built file is served from any path. Switch to `BrowserRouter` in `src/App.tsx` if you deploy to a server that can rewrite routes to `index.html`.

## Deployment

The production build is a single `dist/index.html` with all JS, CSS and brand images inlined. Deploy it to any static host (Netlify, Vercel, GitHub Pages, S3, Cloudflare Pages) by uploading the `dist` folder. No environment variables are required.

## Notes

This is a front-end demonstration template. No real payments are processed, no emails are sent and no data leaves the browser.
"# pawasy" 
