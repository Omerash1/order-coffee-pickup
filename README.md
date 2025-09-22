# Coffee Shop - Order Pickup System

A modern web application for coffee ordering with scheduled pickup in cities. Built with Vue 3, Nuxt 4, and TypeScript.

## Features

- **Product Catalog** - Browse premium coffee selection with search
- **Smart Cart** - Real-time totals with VAT handling
- **Pickup Scheduling** - Choose date, time, and location across Israel
- **Order Tracking** - Full workflow from pending to pickup
- **Admin Panel** - Manage orders and update statuses
- **Tax Logic** - 17% VAT (0% for Eilat)

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/Omerash1/order-coffee-pickup.git
cd coffee-shop

# 2. Install dependencies
npm install

# 3. Set up environment
cp env.example .env
# windows
Copy-Item .env.example .env

# 4. Initialize database
npx prisma migrate dev --name init
npx prisma db seed

# 5. Start development server
npm run dev
```

Visit `http://localhost:3000` to see the app!

I am assuming no need for auth for the admin panel

## Tech Stack

- **Framework**: Vue 3 + Nuxt 4
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Prisma + SQLite
- **Features**: SSR, Auto-routing, Type safety

## Pickup Locations

- Tel Aviv (Center & North)
- Jerusalem
- Haifa  
- Beer Sheva
- Eilat (Tax-free zone)

## Usage

1. **Browse** coffee products on homepage
2. **Add items** to cart with quantity controls
3. **Checkout** with customer details and pickup scheduling
4. **Track orders** through status updates
5. **Admin** can manage all orders at `/admin`

## Project Structure

```
├── app/
│   ├── components/    # Vue components
│   ├── pages/        # Routes (auto-generated)
│   ├── layouts/      # Page layouts
│   └── composables/  # Shared logic
├── server/api/       # Backend endpoints
├── prisma/          # Database schema
└── public/          # Static assets
```

## Development

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npx prisma studio    # Database browser
npx prisma db seed   # Reset sample data
```
