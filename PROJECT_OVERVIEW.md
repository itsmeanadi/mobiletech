# EcoCircuit – Project Overview & Academic Documentation

**Full Title:** EcoCircuit – A Digital Platform for Sustainable E-Waste Management  
**Tagline:** Give Electronics a Second Life. | Small Actions. Cleaner Tomorrow.  
**Context:** Student-Led Environmental Sustainability Prototype — Indore, Madhya Pradesh, India  
**Base Reference:** Adapted from [AsifQamar/rewire-app](https://github.com/AsifQamar/rewire-app)

---

## 1. Project Abstract

EcoCircuit is a web-based prototype designed to demonstrate how digital platforms can encourage responsible electronic waste (e-waste) disposal among students, households, and recycling partners. Built using React, Vite, Node.js, Express, and MongoDB architecture, the platform provides an intuitive workflow for categorizing old electronics, estimating indicative values by weight, submitting pickup requests, and reviewing partner collection queues. For academic demonstration, the frontend is customized to run reliably both as a standalone static website with sample data and alongside the backend API.

## 2. Problem Statement

Discarded electronic devices such as smartphones, laptops, chargers, batteries, and computer accessories often enter general household waste. Improper disposal can contribute to environmental pollution, waste valuable recoverable materials, and create health hazards. Many individuals also lack awareness about responsible disposal methods and convenient recycling options. EcoCircuit explores a technology-driven approach to addressing these challenges.

## 3. Proposed Solution

EcoCircuit organizes the e-waste disposal journey into a transparent, four-step digital workflow:
1. **Identify Your Electronics:** Users select common e-waste categories (smartphones, laptops, cables, batteries, circuit boards, peripherals, etc.).
2. **Check Estimated Value:** A client-side calculator multiplies the illustrative category rate by estimated weight.
3. **Schedule a Pickup:** Users select an Indore locality, preferred date, and sample recycling partner to submit a request.
4. **Recycle Responsibly:** Requests appear in a partner queue where collections can be tracked and points updated in a prototype wallet.

## 4. Social & Environmental Impact

- **Reducing Electronic Waste:** Encourages separating obsolete electronics from municipal trash.
- **Encouraging Responsible Disposal:** Lowers confusion around what items can be recycled and how to initiate collection.
- **Recovering Valuable Materials:** Highlights high-recovery components such as circuit boards, cables, and batteries.
- **Supporting Sustainable Consumption:** Reinforces reuse and recovery over unnecessary disposal.
- **Increasing Environmental Awareness:** Educates students and households through clear categorization and transparent workflows.

## 5. System Architecture

EcoCircuit uses a decoupled client-server monorepo architecture:
- **Presentation Layer (`rewire-app`):** React 19 SPA bundled with Vite 8 and styled with custom CSS variables. Handles routing (`/`, `/user`, `/recycler`, `/checkout`), responsive layouts, valuation calculations, and static demo fallbacks.
- **API & Business Logic Layer (`rewire-backend`):** Express 5 server exposing REST endpoints (`/api/auth`, `/api/user`, `/api/recycler`, `/api/payment`), protected by JWT verification (`authMiddleware.js`) and role checks (`recyclerOnly`).
- **Data Layer (MongoDB / Mongoose):** Three schemas: `User` (credentials, role, points, plan), `PickupRequest` (userId, wasteType, weight, area, estimatedPoints, status), and `Transaction` (redemption records).
- **Payment Sandbox:** Stripe Elements frontend integrated with `/api/payment/create-intent` using Stripe test keys.

## 6. Module Descriptions

- **Landing & Awareness Module (`Home.jsx`):** Presents EcoCircuit's mission, problem statement, supported categories, 4-step workflow, environmental benefits, and prototype transparency.
- **Navigation & Brand Identity (`App.jsx`, `EcoLogo.jsx`):** Responsive fixed header with custom circuitry-leaf-recycling SVG logo, section scroll navigation, mobile drawer menu, and login trigger.
- **Authentication Modal (`Login.jsx`):** Connects to `/api/auth/login` and `/api/auth/register` when the backend is running, while offering direct static preview navigation when offline.
- **Household Valuation & Pickup Module (`User.jsx`):** Live weight-based estimator, Indore locality selector, sample partner directory, prototype wallet, and pickup history table with QR code previews.
- **Partner Dashboard Module (`Recycler.jsx`):** Sample KPI overview, tabbed workspace (`Incoming Requests`, `Collection Workflow`, `Sample Summary`), request completion actions, and illustrative partner tiers.
- **Sandbox Checkout Module (`Checkout.jsx`):** Stripe Elements payment form for test-mode partner tier checkout, with graceful fallback messaging when offline.

## 7. Application Workflow

1. Visitor lands on `/` (`Home.jsx`), reviews e-waste categories and problem context, and clicks **Recycle Your E-Waste** or **Learn How It Works**.
2. On `/user`, the visitor selects an Indore locality, category, and weight; the summary panel calculates the indicative estimate immediately.
3. Visitor clicks **View Sample Recycling Partners**, chooses a partner card, and submits the request (persisted via `POST /api/user/request-pickup` when authenticated, or added to local demo history in static mode).
4. On `/recycler`, a partner reviews pending requests and marks a pickup complete (`PATCH /api/recycler/pickup/:id/complete` when authenticated, or updates local preview state when offline).

## 8. Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite 8, React Router DOM 7, Custom CSS (`Inter`, `Manrope`), `@stripe/react-stripe-js` |
| Backend | Node.js, Express 5, Mongoose 9, `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv`, `stripe` |
| Tooling | ESLint 10, Vite static build, Git, Vercel config (`vercel.json`) |

## 9. Customization Contributions

Building on `AsifQamar/rewire-app`, our team performed the following customizations:
- Designed a cohesive **EcoCircuit** brand identity, including a custom vector SVG logo and favicon combining circuitry, recycling arrows, and a leaf.
- Replaced the original styling with an accessible forest-and-sage environmental palette (`#183E2C`, `#347855`, `#BBDD91`, `#F0F5EB`) and `Inter` / `Manrope` typography.
- Rewrote all UI copy for clarity, grammatical accuracy, and realistic student-project positioning in Indore, Madhya Pradesh.
- Removed fabricated user testimonials, unverified metrics, and false regulatory/payout claims, replacing them with explicit sample/prototype labels.
- Added static preview fallbacks across `/user`, `/recycler`, `/checkout`, and `Login.jsx` so the entire frontend functions cleanly without a live database, and fixed all 10 pre-existing ESLint issues.

## 10. Limitations

- Static frontend mode does not persist form submissions across page reloads without the Express + MongoDB backend.
- Partner listings, pickup QR codes, wallet redemptions, and dashboard KPIs are demonstrative prototypes and do not connect to real courier fleets, UPI gateways, or voucher providers.
- Stripe checkout operates strictly in sandbox test mode and requires a backend `.env` with `STRIPE_SECRET_KEY`.

## 11. Conclusion

EcoCircuit demonstrates how a focused, accessible web interface can make electronic waste awareness and structured disposal workflows approachable for students and households. By preserving a modular React and Express architecture while delivering a polished static frontend experience, the project serves as a practical academic prototype for sustainable technology initiatives.

---

## 12. 15 Likely College Viva Questions & Answers

1. **What is EcoCircuit and what problem does it address?**  
   EcoCircuit is a student-led web prototype for sustainable e-waste management. It addresses the problem of discarded electronics (phones, laptops, chargers, batteries) entering general household trash due to lack of awareness and convenient disposal workflows.

2. **Why did you customize an existing open codebase (`Re-Wire`) instead of building from scratch?**  
   Reusing `AsifQamar/rewire-app` allowed us to preserve a proven React + Express + MongoDB architecture while focusing our engineering effort on UI/UX consistency, environmental branding, realistic content strategy, responsive accessibility, and static prototype usability—with proper attribution.

3. **How does the frontend work without a running backend?**  
   Each interactive route (`/user`, `/recycler`, `/checkout`) checks for an authentication token and backend availability. When the backend is offline, the frontend displays a clear Prototype Preview banner and renders sample Indore data and client-side state updates without crashing.

4. **How is the estimated e-waste value calculated?**  
   In `User.jsx`, `getReward()` multiplies the selected category's illustrative rate per kilogram (`form.cat`) by the entered weight (`form.wt`) and rounds to the nearest integer (`Math.round(rate * weight)`).

5. **What is the technology stack used in EcoCircuit?**  
   The frontend uses React 19, Vite 8, React Router 7, Vanilla CSS, and Stripe Elements. The backend uses Node.js, Express 5, Mongoose 9, JWT, `bcryptjs`, and the Stripe SDK.

6. **How is routing handled in the React application?**  
   `BrowserRouter` in `App.jsx` maps `/` to `Home`, `/user` to `User`, `/recycler` to `Recycler`, `/checkout` to `Checkout`, and redirects unknown routes (`*`) back to `/`.

7. **How did you ensure the website does not make misleading commercial claims?**  
   We removed fabricated customer testimonials, unverified recycling statistics, fake CPCB registration badges, and guaranteed payout promises, replacing them with explicit "Sample Data" and "Prototype Preview" indicators.

8. **What design system choices did you make and why?**  
   We used a natural green palette (`#183E2C` forest green, `#347855` primary green, `#BBDD91` accent, `#F0F5EB` light background) paired with `Manrope` headings and `Inter` body text to achieve high readability, strong contrast, and a calm, trustworthy sustainability aesthetic.

9. **How does authentication work when the backend is connected?**  
   `Login.jsx` sends credentials to `/api/auth/register` or `/api/auth/login`. The backend hashes passwords using `bcryptjs` in a Mongoose pre-save hook and returns a signed JWT (`30d` expiry), which is verified by `authMiddleware.js` on protected API routes.

10. **How are user and recycling partner roles separated on the backend?**  
    The `User` schema stores `role: { enum: ['user', 'recycler'] }`. Recycler endpoints in `recyclerRoutes.js` run an extra `recyclerOnly` middleware that returns HTTP `403` if `req.user.role !== 'recycler'`.

11. **Which payment gateway is actually implemented in the code?**  
    Although the original GitHub description mentioned Razorpay, inspecting `paymentController.js` and `Checkout.jsx` confirmed that **Stripe** (`PaymentIntent` + `@stripe/react-stripe-js`) is implemented. We preserved Stripe in sandbox test mode.

12. **What happens when a recycling partner completes a pickup in full-stack mode?**  
    `PATCH /api/recycler/pickup/:id/complete` updates the `PickupRequest` status to `'completed'` and increments the household user's `points` balance in MongoDB.

13. **What bugs or issues did you resolve in the inherited frontend?**  
   We resolved 10 pre-existing ESLint errors (including `ProtectedRoute` declared inside render in `App.jsx`, synchronous `setState` inside effects, and unused variables), added mobile hamburger navigation, and prevented `/checkout` from spinning indefinitely when offline.

14. **What are the main limitations of the current prototype?**  
   Static mode changes are stored only in browser memory during the session, QR codes are illustrative previews, and no real courier tracking, UPI payout, or government compliance integrations are connected.

15. **How could EcoCircuit be extended in future work?**  
   Future iterations could add verified partner onboarding, real-time pickup slot scheduling with geolocation, server-side rate validation, automated email/SMS notifications, and persistent audit logs for e-waste recovery weight.
