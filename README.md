# EcoCircuit – A Digital Platform for Sustainable E-Waste Management

**Tagline:** *Give Electronics a Second Life.*  
**Secondary Tagline:** *Small Actions. Cleaner Tomorrow.*  
**Category:** Environmental Sustainability & Social Welfare (Student-Led Prototype)  
**Location Context:** Indore, Madhya Pradesh, India  

---

## 1. Project Overview

EcoCircuit is a student-led environmental sustainability web prototype built to demonstrate how digital tools can simplify electronic waste (e-waste) identification, indicative valuation, and pickup coordination. It connects students, households, and individuals with recycling partners through a clean, organized interface.

> **Prototype Status:** EcoCircuit is an academic/college demonstration project. It is **not** a commercial company, government-authorized recycler, or live collection service. When run without the backend server, the frontend operates as a static showcase with clearly labeled sample data.

---

## 2. Social Problem Addressed

Discarded electronic devices—such as smartphones, laptops, chargers, batteries, and computer accessories—frequently end up in general household waste. Improper disposal contributes to environmental pollution, wastes recoverable materials, and poses health hazards, while many individuals lack clear information on safe disposal options.

## 3. Project Objectives

- Raise awareness about responsible electronic waste disposal among students and households.
- Demonstrate a structured digital workflow for categorizing e-waste and estimating indicative values.
- Provide a clean, accessible prototype interface for both waste generators (users) and recycling partners.
- Preserve a modular full-stack codebase while ensuring the frontend runs smoothly as a static website.

---

## 4. Features (Inherited & Prototype Behavior)

### For Students, Households & Individuals (`/user`)
- **Interactive Valuation Calculator:** Estimates indicative prototype value (`rate × weight`) across nine e-waste categories.
- **Pickup Request Form:** Captures Indore locality, preferred date, waste category, and weight, with sample partner selection.
- **Prototype Wallet & Collection History:** Displays sample or database-backed point balances, illustrative redemption actions, and a sample QR verification preview for pending pickups.

### For Recycling Partners (`/recycler`)
- **Partner Workspace Dashboard:** Displays queue metrics and tab views (`Incoming Requests`, `Collection Workflow`, `Sample Summary`).
- **Request Handling:** Allows marking pending pickups as complete (crediting points via backend when authenticated, or updating local demo state in static preview mode).
- **Illustrative Partner Tiers & Stripe Test Mode (`/checkout`):** Demonstrates subscription tiers connected to Stripe Elements in sandbox test mode when the backend is configured.

### Authentication Modal (`Login.jsx`)
- Supports account registration and login (`user` and `recycler` roles) against the Express/MongoDB backend, plus direct preview links to browse the static frontend without signing in.

---

## 5. Technology Stack

- **Frontend (`rewire-app`):** React 19, Vite 8, React Router DOM 7, Vanilla CSS (custom design system), Stripe Elements (`@stripe/react-stripe-js`, `@stripe/stripe-js`)
- **Backend (`rewire-backend`):** Node.js, Express 5, MongoDB with Mongoose 9, JWT (`jsonwebtoken`), `bcryptjs`, Stripe Node SDK (`stripe`)
- **Deployment Config:** `vercel.json` (static frontend build + Node serverless API routing)

---

## 6. Architecture Overview

The repository is structured as a monorepo with two packages:
- `rewire-app/`: Single-page React application with routes `/`, `/user`, `/recycler`, and `/checkout`. Vite proxies `/api` requests to `http://localhost:5000` during local full-stack development.
- `rewire-backend/`: REST API exposing `/api/auth`, `/api/user`, `/api/recycler`, and `/api/payment`, backed by MongoDB models (`User`, `PickupRequest`, `Transaction`).

---

## 7. Installation & Local Execution

> **Note:** The root `package.json` only defines `"build"`. Dependencies must be installed inside `rewire-app` and `rewire-backend` separately. On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1` (in Git Bash, `npm` works directly).

### Prerequisites
- Node.js v18+ (tested with Node.js v24.21.0)
- Optional (only for full-stack persistence & auth): Local or isolated MongoDB instance and a Stripe **test** secret key

### Option A: Run as a Static Frontend Website (Recommended for Demo)

```bash
cd rewire-app
npm install
npm run dev
```

Or build and preview the production static bundle:

```bash
cd rewire-app
npm run build
npm run preview
```

### Option B: Run Full-Stack Locally (With MongoDB & Stripe Test Mode)

1. Copy `rewire-backend/.env.example` to `rewire-backend/.env` and fill in local/test values:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/ecocircuit_dev
   JWT_SECRET=your_local_jwt_secret
   STRIPE_SECRET_KEY=sk_test_your_stripe_test_key
   ```
2. Install dependencies and start the backend:
   ```bash
   cd rewire-backend
   npm install
   npm run dev
   ```
3. In a second terminal, install dependencies and start the frontend:
   ```bash
   cd rewire-app
   npm install
   npm run dev
   ```

---

## 8. Known Limitations & Prototype Scope

- **Static / Offline Mode:** Without `rewire-backend` and MongoDB running, authentication, database persistence, and Stripe PaymentIntent creation are inactive; the UI operates in clearly labeled demo mode using sample data.
- **No Real Logistics or Payouts:** No real pickup fleet, UPI disbursements, brand voucher APIs, or CPCB compliance integrations exist.
- **Test Payment Configuration:** `Checkout.jsx` uses a Stripe test publishable key (`pk_test_...`) and requires `STRIPE_SECRET_KEY` on the backend to load the Stripe PaymentElement.
- **Original Repo License Notice:** The upstream repository (`AsifQamar/rewire-app`) does not include a root `LICENSE` file (`rewire-backend/package.json` lists `"ISC"`). This customization is maintained strictly for educational/prototype demonstration with full attribution.

---

## 9. Attribution & Customization Summary

### Original Project Acknowledgment
EcoCircuit is built upon the open codebase **Re-Wire** by **AsifQamar**:
- **Original Repository:** [https://github.com/AsifQamar/rewire-app](https://github.com/AsifQamar/rewire-app)
- **Original Live Reference:** [https://rewire-app1.vercel.app/](https://rewire-app1.vercel.app/)

### Inherited vs. Customized Work
- **Inherited Unchanged (Backend & Core Architecture):** Express routes, Mongoose schemas (`User`, `PickupRequest`, `Transaction`), JWT auth middleware, valuation formula (`rate × weight`), Stripe PaymentIntent endpoint, React Router page structure, and folder layout.
- **Customized for EcoCircuit (Frontend, Design, Realism & Docs):**
  - Complete EcoCircuit rebranding, custom SVG logo (`EcoLogo.jsx`), updated `favicon.svg`, and `index.html` metadata/Open Graph tags.
  - Environmental design system in `index.css` (`#183E2C`, `#347855`, `#BBDD91`, `#F0F5EB`, `#1D2922`, `#64736A`, `#DDE6DD`) with `Inter` & `Manrope` typography and responsive mobile navigation.
  - Rewritten, human-friendly sustainability copy localized to Indore, Madhya Pradesh, removing fabricated testimonials, CPCB-registration claims, and guaranteed payout assertions.
  - Added static prototype preview handling across `/user`, `/recycler`, `/checkout`, and `Login.jsx`, plus resolved all pre-existing ESLint errors.
  - Added `rewire-backend/.env.example`, updated `README.md`, and created `PROJECT_OVERVIEW.md`.
