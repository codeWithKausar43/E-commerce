# 🌿 Veda Wellness — Full-Stack E-Commerce Platform

A production-ready, full-stack E-commerce web application inspired by Ayurvedic healing. Built with Next.js 14 (App Router), Tailwind CSS (Deep Dark Green & Glassmorphism Design System), Prisma ORM, PostgreSQL (Docker), and NextAuth v5.

![Design Theme](https://img.shields.io/badge/Theme-Deep%20Dark%20Green%20%26%20Glassmorphism-3d8c3d?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![Database](https://img.shields.io/badge/PostgreSQL-Docker-336791?style=for-the-badge&logo=postgresql)
![Mobile First](https://img.shields.io/badge/Mobile--First-100%25-green?style=for-the-badge)

---

## ✨ Features

### 🛍️ Customer Experience
- **Mobile-First Responsive Layout**: Optimized for 360px+ small screens up to 4K ultra-wide monitors.
- **Glassmorphic UI**: Deep forest green backdrop (`#050f05` to `#0e1f0e`) with blurred glass cards, subtle glow accents, and responsive navigation.
- **Dynamic Category Navigation**: Real-time category hierarchy populated directly from the database without static hardcoding.
- **Product Exploration**: Search by keywords, advanced filtering (category, price range, featured status), and sorting options.
- **Product Details**: Multi-angle image viewing, real customer reviews & star ratings, inventory counters, and trust badges.
- **Persistent Cart & Wishlist**: Client-side Zustand state synced with localStorage and real-time drawer preview.
- **Secure Checkout**: Server-calculated totals (subtotal, shipping fees based on delivery zones, discount promo codes like `VEDA10`), and multi-method payment architecture (COD, bKash, Nagad, SSLCommerz).
- **Customer Portal**: Account profile, order history, and live order progression timeline tracking.

### 🛡️ Admin Dashboard (`/admin`)
- **Executive Analytics**: Real-time KPIs (Total Revenue, Orders, Products, Customers, Low-stock alerts).
- **Dynamic Category Management**: Full CRUD operations for categories and unlimited nested subcategories with instant storefront updates.
- **Product Management**: Full CRUD, image uploads, SKU/stock management, and pricing controls.
- **Order Management**: Order inspection, timeline status workflow (`PENDING` ➔ `CONFIRMED` ➔ `PROCESSING` ➔ `SHIPPED` ➔ `DELIVERED`), and tracking notes.
- **Coupon & Discounts**: Percentage and flat discount vouchers with minimum order and usage caps.
- **Customer Management**: Customer directory, total spend tracking, and account statuses.
- **Review Moderation**: Approve or hide customer reviews.
- **Shipping Rates**: Inside Dhaka and Outside Dhaka dynamic delivery fees and free-shipping thresholds.
- **Store Configuration**: Store name, tagline, email, phone, and currency symbol.

---

## 🔑 Default Credentials

| Role | Email | Password |
|---|---|---|
| **Super Admin** | `admin@vedawellness.com` | `Admin@1234` |
| **Customer** | `customer@example.com` | `Customer@1234` |

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router, Server Components, API Route Handlers)
- **Database**: PostgreSQL (Running in Docker container) / SQLite fallback
- **ORM**: Prisma 5.22
- **Authentication**: NextAuth.js v5 (JWT Session, RBAC)
- **Styling**: Tailwind CSS + Custom Glassmorphic design tokens
- **Icons**: Lucide React
- **State Management**: Zustand
- **Form Validation**: Zod

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/codeWithKausar43/E-commerce.git
cd E-commerce
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/veda_ecommerce?schema=public"
NEXTAUTH_SECRET="your-super-secret-key-32-chars-min"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Veda Wellness"
```

### 3. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 4. Push Database Schema & Seed Data
```bash
npx prisma db push
node prisma/seed.js
```

### 5. Run the Application
```bash
# Development mode
npm run dev

# Production build and run
npm run build
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
