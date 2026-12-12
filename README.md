# Rabbit Service — Complete Home & Property Solutions (Full-Stack MERN)

An all-in-one **Home Maintenance, Repair & Property Solutions** platform built with the **MERN Stack** (MongoDB, Express.js, React + Vite + TypeScript, Node.js) serving Residential, Commercial, and Newly Constructed properties.

- **Company Category:** Home Maintenance & Property Solutions (`মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা`)
- **Primary Tagline:** আপনার প্রয়োজনে, আমরা হাজির | *One Call. Complete Property Solutions.*
- **Official Warranty Policy:** **5-Day Free Service Guarantee** (labour-only follow-up for the same reported issue within 5 days of completion; parts/materials & transportation excluded).

---

## Project Architecture

```text
rabbit-service/
├── client/                  # React + Vite + TypeScript + Tailwind CSS frontend (Vercel-ready)
│   ├── public/              # robots.txt, sitemap.xml
│   ├── src/
│   │   ├── components/      # BrandLogo, Illustrations (SVG), Header, Footer, UiStates
│   │   ├── context/         # SettingsContext, AuthContext, ToastContext
│   │   ├── layouts/         # PublicLayout, AdminLayout
│   │   ├── pages/           # Public pages + admin/ pages
│   │   ├── routes/          # ProtectedRoute
│   │   ├── services/        # Axios API client
│   │   └── types/           # TypeScript interfaces
│   └── vercel.json          # SPA rewrite rules for Vercel
├── server/                  # Node.js + Express + Mongoose REST API (Render-ready)
│   ├── src/
│   │   ├── config/          # env.js, db.js
│   │   ├── controllers/     # Auth, Categories, Services, Technicians, Bookings, Applications, Reviews, Settings, Analytics
│   │   ├── middleware/      # JWT auth, RBAC, Multer upload, error handling
│   │   ├── models/          # 9 Mongoose schemas
│   │   ├── routes/          # Express route modules
│   │   ├── services/        # Nodemailer SMTP notification service with retry
│   │   ├── utils/           # seedData.js, seed.js, sanitize.js, audit.js, apiResponse.js
│   │   └── validators/      # Zod request validation schemas (incl. BD 11-digit phone check)
│   └── tests/               # Node + Supertest + MongoDB Memory Server integration tests
├── .env.example
├── render.yaml
└── README.md
```

---

## Local Development Setup

### 1. Environment Variables
Copy `.env.example` to `.env` at the project root (or `server/.env`) and `client/.env`:

```bash
cp .env.example .env
```

For the frontend (`client/.env`), set:
```env
VITE_API_URL=http://localhost:5000/api
```

### 2. Install Dependencies
```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 3. Seed Database & Initial Admin Account
Make sure `MONGODB_URI`, `SEED_ADMIN_EMAIL`, and `SEED_ADMIN_PASSWORD` are set in `.env`, then run:
```bash
cd server
npm run seed
```
This seeds:
- **3 Service Categories** (`Home Repair & Care`, `Property Maintenance & Support`, `New Construction & Installation`)
- **24 Services** with tasks, demo pricing items, FAQs, and property type mappings
- **8 Sample Technicians** (`RS-101` to `RS-108`) clearly labeled as Demo Profiles
- **Default WebsiteSettings** (`info@rabbitservice.bd`, 10 Dhaka service areas, 5-day warranty terms)
- **Initial Admin User** from `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` (bcrypt hashed)

### 4. Start Development Servers
```bash
# Terminal 1 — Backend API (http://localhost:5000)
cd server
npm run dev

# Terminal 2 — Frontend Vite Dev Server (http://localhost:5173)
cd client
npm run dev
```

### 5. Run Tests & Build Checks
```bash
# Backend integration tests (runs against real in-memory MongoDB via mongodb-memory-server)
cd server
npm test

# Frontend TypeScript & production build check
cd client
npm run build
```

---

## API Documentation

Base URL: `/api`

| Group | Method | Endpoint | Access | Description |
|---|---|---|---|---|
| Health | `GET` | `/api/health` | Public | API health check |
| Auth | `POST` | `/api/auth/login` | Public | Admin login (returns JWT + httpOnly cookie) |
| Auth | `POST` | `/api/auth/logout` | Public | Clear auth cookie |
| Auth | `GET` | `/api/auth/me` | Admin | Get current authenticated admin |
| Categories | `GET` | `/api/categories` | Public | List active categories & service previews |
| Categories | `POST/PUT/DELETE` | `/api/categories/:id?` | Admin | Manage service categories |
| Services | `GET` | `/api/services` | Public | Filterable service catalog (`category`, `propertyType`, `featured`, `search`) |
| Services | `GET` | `/api/services/:slug` | Public | Full service details + matching technicians |
| Services | `POST/PUT/DELETE` | `/api/services/:id?` | Admin | Create, edit, delete services & demo prices |
| Technicians | `GET` | `/api/technicians` | Public | List technicians (private `phone` hidden from public) |
| Technicians | `GET` | `/api/technicians/:id` | Public | Get technician by `_id` or `RS-101` |
| Technicians | `POST/PUT/DELETE` | `/api/technicians/:id?` | Admin | Manage technicians & availability |
| Bookings | `POST` | `/api/bookings` | Public | Submit 3-step booking (multipart/form-data, up to 4 images) |
| Bookings | `GET` | `/api/bookings/track` | Public | Secure lookup requiring both `bookingId` + `phone` |
| Bookings | `GET` | `/api/bookings` | Admin | Paginated booking list with search/date/status filters |
| Bookings | `PATCH` | `/api/bookings/:id/assign-technician` | Admin | Assign compatible active technician |
| Bookings | `PATCH` | `/api/bookings/:id/status` | Admin | Update status & auto-calculate 5-day warranty on completion |
| Applications | `POST` | `/api/applications` | Public | Submit technician recruitment application |
| Applications | `GET / PATCH` | `/api/applications/:id?` | Admin | Review & approve/reject applications |
| Reviews | `POST` | `/api/reviews` | Public | Submit customer feedback (starts as `Pending`) |
| Reviews | `GET` | `/api/reviews/approved` | Public | Fetch only `Approved` customer reviews |
| Reviews | `GET / PATCH` | `/api/reviews/:id?/approval` | Admin | Moderate & approve/reject customer reviews |
| Settings | `GET / PUT` | `/api/settings` | Public / Admin | Central business contact, service areas & warranty config |
| Analytics | `GET` | `/api/admin/analytics` | Admin | Real MongoDB KPI counts, 7-day trend, category/service demand |

---

## Production Deployment Guide

### 1. MongoDB Atlas Setup
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (`0.0.0.0/0` for Render dynamic IPs).
3. Copy the SRV connection string (`MONGODB_URI`).

### 2. Backend Deployment on Render
1. Push this repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) (or import `render.yaml`):
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Configure Environment Variables in Render:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your_atlas_uri>`
   - `JWT_SECRET=<64_char_random_secret>`
   - `CLIENT_URL=https://your-vercel-app.vercel.app`
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFICATION_TO=info@rabbitservice.bd`
   - Temporarily set `SEED_ADMIN_EMAIL` & `SEED_ADMIN_PASSWORD` and run `npm run seed` in Render Shell once to create your production admin account, then remove `SEED_ADMIN_PASSWORD`.

### 3. Frontend Deployment on Vercel
1. Import the repository in [Vercel](https://vercel.com).
2. Set **Root Directory** to `client`.
3. Add Environment Variable:
   - `VITE_API_URL=https://your-render-service.onrender.com/api`
4. Deploy (`client/vercel.json` handles React Router SPA rewrites automatically).
