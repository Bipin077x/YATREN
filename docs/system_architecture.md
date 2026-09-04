# System Architecture & Module Inventory

This document represents the definitive architecture of the YATREN production environment.

## 1. Subsystems & Services

| Module | Type | Description |
|--------|------|-------------|
| **Frontend** | React SPA | The traveler-facing application, built with Vite and served statically by Nginx. |
| **Backend API** | Node/Express | The monolith serving `/api/v1/*`. Handles all business logic, authorization, and data mapping. |
| **Relational DB** | PostgreSQL | Source of truth for users, bookings, products, locations, and transactions. |
| **Spatial Engine** | PostGIS | PostgreSQL extension used for `nearby` and radius-based geographic queries. |
| **Cache/Queue** | Redis | Used for session invalidation, global rate-limiting state, and caching weather API responses. |

## 2. External Provider Ecosystem

The platform relies on the following simulated or drop-in external providers:

1. **Authentication:** 
   - Internal JWT stateless authentication (No external provider required).
2. **Artificial Intelligence:** 
   - **Google Gemini (Mocked/Simulated)**: Powers the Trip Planner. Architected behind the `AIService` abstraction to prevent direct vendor lock-in.
3. **Payments:** 
   - **Razorpay/Stripe (Simulated)**: Handled by `PaymentService`. Includes a secure webhook endpoint for out-of-band payment confirmation.
4. **Communications (Email/SMS):** 
   - **Mailtrap / Twilio (Mocked)**: Notification dispatching is architected to be swapped out for real credentials safely via Environment Variables.

## 3. Data Flow Diagram (Bookings)

1. **Traveler** requests `POST /api/v1/bookings`.
2. **Express Middleware** validates JWT (`authMiddleware`) and rate-limits (`globalLimiter`).
3. **BookingService** calculates total price and requests `AvailabilityService` to query **PostgreSQL** for overlapping `ExperienceBlocks` or existing `Bookings`.
4. If available, a `PENDING` booking is created.
5. **PaymentService** generates a transaction intent.
6. The frontend processes the payment and the provider fires a webhook to `POST /api/v1/payments/webhook`.
7. **Webhook Handler** validates the signature, updates the DB to `CONFIRMED`, and triggers the **NotificationService**.

## 4. Security Controls
- **API Boundary:** Strict CORS matching the `$FRONTEND_URL`.
- **Edge:** `xssMiddleware` strips HTML scripts from incoming JSON bodies to prevent Stored XSS.
- **Access Control:** `ownershipMiddleware` prevents Insecure Direct Object References (IDOR).
