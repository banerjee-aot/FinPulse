# FinPulse UK — Full-Stack UK Financial Dashboard & Private Banking Platform

**FinPulse UK** is a scalable, full-stack UK personal banking, client wealth, and financial analytics web application built to demonstrate **production-grade Redux Toolkit state architecture**, **Tailwind CSS v4 canonical design tokens**, **shadcn/ui** component engineering, interactive data visualization, and a dual **Express.js REST + GraphQL** backend.

Developed by [**Sayan Banerjee**](https://github.com/banerjee-aot) · [View Repository](https://github.com/banerjee-aot/FinPulse) · [Report an Issue](https://www.google.com/search?q=https://github.com/banerjee-aot/FinPulse/issues)

## Screenshots

### Landing Page — Three.js Minimal Dot-Wave Background & Auth Gate
<img src="./docs/screenshots/landing_page.png" alt="FinPulse UK Landing Page" width="800" />

### Authenticated Dashboard — 2D Blob & Ring Radial Graph, Triple-Bar Cashflow & UK Cards
<img src="./docs/screenshots/Dashboard_overview.png" alt="FinPulse UK Dashboard" width="800" />

> **Instant Offline Preview:** Open `./preview/uk-finpulse-dashboard.html` directly in any modern browser to explore the complete interactive interface without running Node.js.

## Design System & Visual Identity

Inspired by modern European fintech editorial dashboards, FinPulse UK enforces a strict 4-token monochrome and lime-accent palette across **Light**, **Dark**, and **System** themes, with concentric border-radius nesting (`24px` outer cards → `16px` inner surfaces), tabular numerals (`JetBrains Mono`), and dedicated layouts for **Mobile (bottom dock)**, **Tablet**, and **Desktop**.

| Token | Hex | Usage | 
| ----- | ----- | ----- | 
| **Brand Black** | `#000000` | Primary surfaces, navigation rail, high-contrast KPI hero cards | 
| **Light Beige** | `#eaecdf` | Light-mode canvas backdrop, secondary pills, warm card surfaces | 
| **Lime Green** | `#c6ef4e` | Primary CTAs, active indicators, inflow bars, focus rings, click ripples | 
| **Brand White** | `#f6f7f7` | Elevated light-mode cards, dark-mode primary typography & expense bars |

### Figma Layout Grid & Responsive Breakpoints

| Breakpoint | Viewport Width | Grid System | Outer Padding | Gutter | Navigation Pattern |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop (`lg`+)** | `>= 1024px` (Max `1440px`) | 12-Column CSS Grid (`5/12 + 7/12`, `4/12 × 3`) | `20px` | `20px` | Sticky Left Rail (`256px` wide) |
| **Tablet (`sm`–`md`)** | `640px – 1023px` | 2-Column Adaptive Grid (`2×2` KPIs) | `20px` | `20px` | Compact Horizontal Top Bar |
| **Mobile (`< sm`)** | `< 640px` (`375px–430px`) | Single-Column Stack (`pb-24` clearance) | `12px` | `16px` | Floating Pill Bottom Dock (`56px` tall) |

### Figma Base Component Dimensions (Pixels)

| Component | Width | Height / Min-Height | Padding | Border Radius | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **App Container** | `100%` (max `1440px`) | `100dvh` | `20px` (`12px` mobile) | `0px` | Centered horizontally |
| **Sidebar Rail** | `256px` (`w-64`) | `calc(100vh - 40px)` | `20px` | `32px` (`2rem`) | Sticky `top: 20px`, `#000000` fill |
| **Top Editorial Header** | `100%` | `72px` min | `16px 24px` | `24px` (`1.5rem`) | Greeting, Sort Code pill & action icons |
| **KPI Metric Card** | 3 cols (`25%`) | `132px` min | `20px` | `24px` (`1.5rem`) | Equal-height stretch across 4 cards |
| **Chart Card & Plot Area** | `5/12` & `7/12` cols | Plot `288px` (`h-72`) | `24px` (`p-6`) | `24px` (`1.5rem`) | Radial SVG viewBox `408 × 300px` |
| **Virtual UK Bank Card** | `100%` | `136px` min | `16px` | `16px` (`1rem`) | EMV chip `28px × 20px`, 3D hover tilt |
| **Primary / Secondary Button** | Auto / Full | `40px` (`32px` sm / `48px` lg) | `0 20px` | `9999px` (Pill) | `active:scale(0.97)` press feedback |
| **Icon Circle Button** | `36px` | `36px` (`size-9`) | `0px` | `9999px` (Circle) | Reload, Privacy Eye, Bell, Theme |
| **Input & Select Fields** | `100%` | `40px` (`h-10`) | `8px 14px` | `16px` (`1rem`) | `3px` lime focus ring (`rgba(198,239,78,0.45)`) |
| **Budget Progress Bar** | `100%` | `8px` (`h-2`) | `0px` | `9999px` (Pill) | Paired with `6px` lime range slider |
| **Auth / Legal Modal** | Max `768px` (`max-w-3xl`) | Max `85vh` | `24px` | `32px` (`2rem`) | Add Card modal max `448px` (`max-w-md`) |
| **Mobile Bottom Dock** | `calc(100% - 24px)` | `56px` | `8px` | `9999px` (Pill) | Fixed `bottom: 12px`, blurred `#000000` |

### Typography Scale & Spacing Tokens

| Style Role | Font Family | Size (px) | Weight | Line Height / Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`H1`)** | `Plus Jakarta Sans` | `48px – 60px` | `800` (ExtraBold) | `1.06` / `-0.025em` |
| **Page Title (`H1`)** | `Plus Jakarta Sans` | `24px` (`18px` mobile) | `800` (ExtraBold) | `1.2` / `-0.02em` |
| **KPI Numeric Value** | `JetBrains Mono` | `24px – 30px` | `800` (ExtraBold) | `1.15` / `tabular-nums` |
| **Card Heading (`H2`)** | `Plus Jakarta Sans` | `16px` | `800` (ExtraBold) | `1.3` / `-0.015em` |
| **Body & Table Row** | `Inter` | `14px` | `500 – 700` | `1.5` |
| **Helper / Subtitle** | `Inter` | `12px` | `500 – 600` | `1.45` |
| **Minimum UI Floor** | `Inter` / `JetBrains Mono` | `11px` (WCAG AA floor) | `600 – 700` | `1.35` (no sub-`11px` UI text) |

- **Base Spacing Scale (`4px` unit):** `4px` (`1`), `8px` (`2`), `12px` (`3`), `16px` (`4`), `20px` (`5`), `24px` (`6`), `32px` (`8`).
- **Concentric Radius System:** `32px` (Sidebar / Modals) → `24px` (Outer Cards) → `16px` (Nested Cards / Inputs) → `12px` (Inner Badges) → `9999px` (Buttons / Pills).

### Prototype & Micro-Interaction Motion Specs

| Interaction | Motion Curve & Timing | Behavior |
| :--- | :--- | :--- |
| **Card Hover Lift** | `240ms cubic-bezier(0.22, 1, 0.36, 1)` | `translateY(-3px)` + soft shadow (Light) or `#c6ef4e` rim glow (Dark) |
| **3D Bank Card Tilt** | `280ms cubic-bezier(0.22, 1, 0.36, 1)` | `translateY(-4px) rotateX(2deg) rotateY(-2deg)` |
| **2D Blob Petal Focus** | `240ms cubic-bezier(0.22, 1, 0.36, 1)` | Active petal `scale(1.055)`, sibling petals dimmed to `0.35–0.42` opacity |
| **Cursor Click Ripple** | `520ms cubic-bezier(0.16, 1, 0.3, 1)` | `16px` ring expands `scale(0.35 → 3.2)` with `#c6ef4e` border & fade-out |
| **Branded Reload Overlay** | `600ms` transition (`900ms` spin loop) | `80px × 80px` lime spinner ring + `176px` sweeping progress bar |
| **Three.js Dot-Wave BG** | `60fps` damped lerp (`0.025`) | `48 × 28` undulating lime/beige point grid with subtle mouse parallax | 

## Key Features

### Authentication, Security & UK Onboarding

* **Strict Auth Gate:** Dashboard routes are protected via React Router `ProtectedLayout`; unauthenticated visitors remain on the Three.js landing page until signed in.

* **Default Credentials:** Instant access using Username `admin` and Password `admin`, alongside one-click **Demo Profiles** (`User`, `Client`, `Developer`) and **Google Sign-In**.

* **Create UK Bank Account Online:** Interactive onboarding with a **4-rule Strong Password Checker** (8+ characters, uppercase & lowercase, numeric digit, and special symbol) with a live 4-segment strength meter.

* **Link Existing UK Bank (Open Banking):** Connect UK institutions (Barclays UK, Monzo, Starling, HSBC UK, Lloyds, NatWest) using UK Sort Code and 8-digit Account Number.

* **Deterministic Unique Account ID:** Every user receives a consistent, collision-resistant identifier derived from normalized email + UK mobile number (`UKF-<ROLE>-<HASH8>`), implemented identically on both client and server.

### UK Banking & Analytics Workspace

* **Dual-Mode Radial Expense Visualizer:** Switch seamlessly between a **2D Static Organic Blob** wind-rose chart (with hemisphere-aware optical labels and hover spotlight) and a **Concentric Ring Graph**; clicking any category filters the transactions ledger.

* **Triple-Bar + Net Surplus Overlay Chart:** Recharts `ComposedChart` comparing **Inflow (£)**, **ISA & Pots (£)**, and **Expenses (£)** with a live **Net Surplus (£)** trendline across `7D`, `1M`, `6M`, and `1Y` timeframes.

* **Interactive UK Cards:** 3D hover-tilt cards with **Reveal/Hide PAN & CVV**, instant **Freeze/Unfreeze**, and an **Add Card** modal.

* **UK Faster Payments (Quick Transfer):** Quick-select payee pills, UK Sort Code & Account Number validation, and optimistic Redux state updates.

* **Budgets & UK Savings Pots:** Live animated Framer Motion progress bars, draggable budget limit sliders, and UK ISA / 4.80% AER Savings Pots with one-click `+£50` top-ups.

* **TanStack Table v8 Ledger:** Live search, category filtering, multi-column sorting, and one-click **CSV Export**.

* **Micro-Interactions & UX Polish:** Branded Framer Motion reload overlay, balance privacy blur toggle, live notifications popover, cursor click ripple toggle, and a **4-tab UK Legal Suite** (UK GDPR Privacy Policy, Bank Terms & PSR APP Fraud Rules, FSCS £85,000 Safeguarding, and Cookie Preferences).

### Multi-Role Workspaces & Developer Console

* **User Side (`/dashboard`):** Personal UK GBP accounts, analytics, cards, transfers, budgets, and pots.

* **Client Side (`/client-portal`):** Multi-client UK corporate AUM overview, HMRC VAT escrow tracking, interactive `+£25,000` capital allocation, and AUM vs. VAT grouped bar analytics.

* **Developer Console (`/dev-console`):** Live Redux Toolkit dispatched action stream, serialized store slice inspector (`auth`, `finance`, `cards`, `theme`, `api`), GraphQL & Axios endpoint testers, and dedicated **404 / 500 / 403** error-page boundary triggers.

## Tech Stack

| Layer | Technologies | 
| ----- | ----- | 
| **Frontend Core** | React 19, Vite 6, TypeScript 5.7, React Router DOM v7 (object-style routes) | 
| **State Management** | Redux Toolkit (`configureStore`, `createSlice`, `createAsyncThunk`, `createEntityAdapter`, `createListenerMiddleware`, RTK Query) | 
| **Styling & UI** | Tailwind CSS v4 (`@import "tailwindcss"`, `@theme`, canonical classNames), shadcn/ui (Radix UI + `cva`), Lucide React | 
| **Data Viz & Motion** | Recharts, Custom SVG 2D Blob & Ring Charts, Framer Motion, Three.js (minimal dot-wave landing background) | 
| **Data Tables & Networking** | TanStack Table v8, Axios (JWT + custom header interceptors), GraphQL | 
| **Backend Server** | Node.js, Express.js, GraphQL (`graphql`), CORS, `dotenv` | 

## Redux Toolkit Architecture

This project is structured as a scalable reference for modern Redux Toolkit:

1. **Store & Middleware (`client/src/store/store.ts`):** Combines `auth`, `theme`, `finance`, `cards`, `ui`, and `financeApi` reducers with a `createListenerMiddleware` that persists auth/theme state safely to `localStorage` and streams every dispatched action into the Developer Console audit log.

2. **Normalized Transactions (`client/src/store/slices/financeSlice.ts`):** Uses `createEntityAdapter` for O(1) transaction lookups and memoized `createSelector` derivations (`selectWindRoseExpenseData`).

3. **Async Thunks & RTK Query (`client/src/store/api/financeApi.ts`):** Demonstrates `createAsyncThunk` for Express REST & GraphQL mutations alongside a custom Axios-backed RTK Query `baseQuery` with cache invalidation tags.

## Project Structure

```
uk-finpulse-rtk-app/
├── .gitignore                        # Excludes .env, node_modules, dist, logs
├── .env.example                      # Root port configuration template
├── package.json                      # Workspace scripts (npm run dev)
├── README.md                         # Project documentation
├── docs/
│   └── screenshots/
│       ├── landing-hero.png          # Landing page preview
│       └── dashboard-overview.png    # Dashboard preview
├── preview/
│   └── uk-finpulse-dashboard.html    # Standalone offline browser preview
├── client/                           # React 19 + Vite 6 + TypeScript frontend
│   ├── .env.example                  # Frontend API, GraphQL & OAuth placeholders
│   ├── package.json
│   └── src/
│       ├── components/
│       │   ├── charts/               # StaticBlobRadialChart, SpendingPatternsChart
│       │   ├── dashboard/            # TransactionsDataTable (TanStack Table v8)
│       │   ├── landing/              # ThreeWaveBackground (Three.js)
│       │   ├── layout/               # AppShell, ReloadOverlay, CursorRippleOverlay, ToastStack
│       │   ├── legal/                # LegalPrivacyModal (UK GDPR, Terms, FSCS, Cookies)
│       │   └── ui/                   # shadcn/ui primitives (button, card, badge, input)
│       ├── hooks/                    # useAuth, useTheme, useUniqueUserId, useCursorRipple, useFinancialAnalytics
│       ├── lib/                      # utils (cn), uniqueId, passwordStrength, currency (GBP)
│       ├── pages/                    # AuthPage, UserDashboardPage, ClientPortalPage, DeveloperConsolePage, ErrorPage
│       ├── router/                   # routes.tsx (createBrowserRouter + ProtectedLayout)
│       ├── services/                 # axiosClient.ts, graphqlClient.ts
│       ├── store/                    # store.ts, hooks.ts, api/financeApi.ts, slices/*
│       └── styles/globals.css        # Tailwind CSS v4 @import & theme tokens
└── server/                           # Node.js + Express.js + GraphQL backend
    ├── .env.example                  # Backend port, CORS & JWT secret template
    ├── package.json
    └── src/
        ├── index.js                  # Express app, CORS, REST routers & /graphql
        ├── data/ukSeedData.js        # UK GBP seed transactions & budgets
        ├── routes/                   # authRoutes.js, financeRoutes.js
        ├── schema/                   # typeDefs.js, resolvers.js
        └── utils/uniqueId.js         # Deterministic Unique ID generator


```

## Backend API Overview (Express.js + GraphQL)

| Method | Endpoint | Description | 
| ----- | ----- | ----- | 
| `GET` | `/health` | Service health check | 
| `POST` | `/api/v1/auth/login` | Authenticates credentials (default `admin` / `admin`) | 
| `POST` | `/api/v1/auth/signup` | Registers a new UK user and returns deterministic `uniqueId` | 
| `POST` | `/api/v1/auth/demo` | Issues a demo session for `user`, `client`, or `developer` | 
| `GET` | `/api/v1/finance/uk-rates` | Returns GBP/USD, GBP/EUR, and Bank of England base rate | 
| `POST` | `/api/v1/finance/transfers` | Executes a UK Faster Payment transfer | 
| `POST` | `/graphql` | Executes GraphQL queries (`ukDashboard(role: String!)`) | 

## Environment Variables

Real `.env` files are excluded via `.gitignore`. Copy the templates before running:

**macOS / Linux / Git Bash:**

```
cp .env.example .env
cp client/.env.example client/.env
cp server/.env.example server/.env


```

**Windows PowerShell:**

```
Copy-Item .env.example .env
Copy-Item client\.env.example client\.env
Copy-Item server\.env.example server\.env


```

* `client/.env`: `VITE_API_BASE_URL`, `VITE_GRAPHQL_URL`, plus optional `VITE_GOOGLE_CLIENT_ID` and `VITE_APPWRITE_*` placeholders.

* `server/.env`: `PORT=4000`, `CORS_ORIGIN=http://localhost:5173`, `JWT_SECRET`.

## Getting Started

**Prerequisites:** Node.js `>= 20.x` and npm `>= 10.x`.

```
# 1. Clone the repository and enter the directory
git clone https://github.com/banerjee-aot/FinPulse.git
cd FinPulse

# 2. Install dependencies for root, client, and server
npm install
npm --prefix client install
npm --prefix server install

# 3. Copy environment templates (see Environment Variables above)

# 4. Run both Express.js/GraphQL server (:4000) and Vite React client (:5173)
npm run dev


```

Open **`http://localhost:5173`** and sign in with **`admin` / `admin`**, test **Open Account** with the strong password checker, or switch to the **Developer** workspace to inspect live Redux Toolkit actions.

## Author

**Sayan Banerjee**

Full-Stack Frontend & React Developer

## License & Copyright

© 2026 **Sayan Banerjee** · FinPulse UK Project Assignment. All rights reserved.

*Disclaimer: Financial figures, UK Sort Codes, and FSCS/FCA references in this project are simulated for educational and demonstration purposes.*