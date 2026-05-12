# Store — E-Commerce Platform

A high-performance, modern e-commerce front-end built with React, TypeScript, and Tailwind CSS. Features a complete shopping flow including product catalog, user authentication, shopping cart, checkout, customer dashboard, and admin panel.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build tool:** Vite 8
- **Styling:** Tailwind CSS 4
- **Routing:** React Router 7
- **SEO:** react-helmet-async
- **State:** React Context + useReducer

## Features

### Storefront
- Product catalog with grid layout, multi-criteria filtering, and infinite scroll
- Product detail page with image gallery (hover zoom + fullscreen), size selector with guide, quantity picker, and bundle discount logic
- Search with autocomplete suggestions and dedicated results page
- New Arrivals and Sale landing pages
- Related products and recently viewed sections

### Authentication
- Login, Sign Up, and Password Reset pages with form validation
- Session persistence via localStorage
- Role-based access (user / admin)

### Shopping Cart
- Add/remove/update items with size selection
- localStorage persistence across sessions
- Coupon code support (`SAVE10` = 10% off)
- Bundle discounts (buy 3+, save 10%)

### Checkout
- Protected route — redirects unauthenticated users to login
- Shipping address form with validation
- Dynamic shipping calculator (region + method selection)
- Payment method selector (Card / Digital Wallet / Cash on Delivery)
- Real-time total updates

### Customer Dashboard (`/dashboard`)
- Overview with order stats and recent activity
- Order history with sorting and pagination
- Order detail with tracking timeline, invoice download, and return requests
- Wishlist management
- Account settings (password, address, account deletion)

### Admin Panel (`/admin`)
- Analytics dashboard with revenue, orders, product, and user counts
- All orders table with status filtering and date sorting
- User management with order history per user
- Product CRUD (list, create, delete)

### Post-Purchase
- Order tracking timeline
- HTML invoice download
- Return/refund request system
- FAQ, Shipping Policy, Return Policy, and Terms of Service pages

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── auth/          # Toast notifications
│   ├── cart/          # Cart item row, coupon input
│   ├── checkout/      # Shipping form, payment selector, shipping rates
│   ├── dashboard/     # StatsCard, Pagination
│   ├── home/          # Hero, CategorySection
│   ├── layout/        # Header, Footer, Layout, MegaMenu
│   ├── products/      # ProductCard, ProductGrid, filters, gallery, stock badge, etc.
│   ├── reviews/       # Reviews section with conditional posting
│   ├── search/        # SearchAutocomplete
│   └── support/       # ReturnForm
├── context/           # Auth, Cart, Wishlist, Notification, RecentlyViewed
├── data/              # Mock products, orders, reviews
├── hooks/             # useInfiniteScroll, useProducts
├── pages/
│   ├── admin/         # Admin dashboard, orders, users, products
│   ├── dashboard/     # User dashboard, orders, wishlist, settings
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── FAQ.tsx
│   ├── ForgotPassword.tsx
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── NewArrivals.tsx
│   ├── ProductDetail.tsx
│   ├── Products.tsx
│   ├── ReturnPolicy.tsx
│   ├── Sale.tsx
│   ├── SearchResults.tsx
│   ├── ShippingPolicy.tsx
│   ├── Signup.tsx
│   └── TermsOfService.tsx
├── types/             # TypeScript interfaces
└── utils/             # SEO helpers, invoice generator
```

## Admin Access

Register with email **admin@store.com** to automatically receive admin privileges.

## Coupon Code

Use **SAVE10** at checkout for 10% off.
