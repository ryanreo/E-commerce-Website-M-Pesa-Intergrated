# Peekaboo E-Commerce — M-Pesa Integrated

A Next.js e-commerce storefront for kids' fashion with **M-Pesa STK push checkout** built on Supabase.

## Features

- **Product catalog** — served from a Supabase `products` table (with local fallback data)
- **Shopping cart** — React context, persisted to `localStorage`, live totals
- **M-Pesa checkout** — STK push via the Daraja API (sandbox `174379` shortcode)
- **Success page** — post-payment confirmation with order reference
- **Admin panel** — auth-gated dashboard for products & orders, with image uploads to Supabase Storage

## Tech Stack

- Next.js 16 (App Router, TypeScript), React 19
- Supabase (Postgres, auth, storage)
- M-Pesa Daraja API
- Tailwind CSS 4, Poppins font

## Getting Started

```bash
cd web
npm install
npm run dev
```

Runs on `http://localhost:3000`.

### Environment Variables

Create `web/.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
```

### Supabase Setup

- `products` table — `id, name, price, description, image_url`
- `orders` table — `customer_name, customer_phone, total_amount, status, created_at`
- Storage bucket `product-images`
- Auth enabled (for the admin login)

## Note

The M-Pesa `CallBackURL` must be a publicly reachable URL for callbacks to work in production. Order persistence on successful payment is a work in progress (callback handler logs results).
