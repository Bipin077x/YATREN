# YATREN - Codebase Audit & Gap Report

This document maps out the absolute, verified state of the YATREN codebase based on a detailed inspection of the underlying structure, preventing any reliance on undocumented assumptions.

## A. CURRENT ARCHITECTURE
The current architecture is a highly polished but heavily decoupled monolith:
- **Frontend**: A React 18 / Vite SPA strictly acting as a state-based UI prototype. It uses CSS transitions and Tailwind for rich styling. It is NOT connected to any network APIs.
- **Backend**: A Node.js 24 / Express API connected to a PostgreSQL database via Prisma ORM. It possesses robust models and controllers but is completely headless due to the lack of frontend integration.

## B. IMPLEMENTED FEATURES (Confirmed Working)
- **Frontend Design System**: Entirely responsive, utilizing Tailwind CSS and CSS-based animations (`PageTransition.tsx`, `Reveal.tsx`). No third-party heavy animation libraries (like framer-motion) are used.
- **GIS UI (Mocked)**: `react-leaflet` mapping interface simulating eco-zones and markers via static configurations (`gisConfig.ts`).
- **Backend API Structure**: Complete skeleton for `/auth`, `/bookings`, `/payments`, `/ai`, and `/admin`.
- **Database Architecture**: Comprehensive PostgreSQL schema (`schema.prisma`) modeling Users, Roles, Destinations, Bookings, Payments, and Safety Incidents.
- **Security Basics**: Backend utilizes `helmet`, `cors`, `zod` validation, and `express-rate-limit`.

## C. PARTIALLY IMPLEMENTED FEATURES
- **Automated Tests**: Vitest is configured for the backend, but the frontend lacks any automated testing suite.
- **DevOps**: Docker and `docker-compose.yml` are present, but advanced CI/CD pipelines (GitHub Actions) are merely documented, not actively configured in `.github/workflows`.

## D. MISSING FEATURES
- **Frontend-Backend Integration**: The most critical gap. The frontend uses `useState` and static data. It does not use `fetch`, `axios`, or React Query.
- **True Authentication**: Frontend authentication is merely a UI state toggle.
- **External Providers**: The AI (Trip Planner), Weather, and Payment gateways are simulated using `setTimeout` locally and do not interact with OpenAI, OpenWeather, or Razorpay SDKs.

## E. BUGS
- **Missing API Client Error Handling**: Since there is no API client, there is no network error handling, retry logic, or global error boundary configured for data fetching failures on the frontend.

## F. SECURITY ISSUES
- **Unprotected UI Routes**: Any user can modify the `page` state in React DevTools to view Admin dashboards, bypassing security restrictions.

## G. ANIMATION STATUS
- **Status**: Intact and Functional.
- The UI uses custom CSS classes (e.g., `animate-in`, `fade-in`, `slide-in-from-bottom`) and a `PageTransition` wrapper. None of these have been removed or modified.

## H. DATA GAPS
- **Database Seeding**: The PostgreSQL database contains no actual tourism data. All destinations are hardcoded in the frontend's `gisConfig.ts` and `App.tsx` state.

## I. INTEGRATION GAPS
- **Zero API Connectivity**: There is a 100% integration gap between the React frontend and the Express backend.

## J. TESTING GAPS
- **Frontend Coverage**: 0% test coverage for the React application.
- **E2E Testing**: No end-to-end framework (e.g., Cypress or Playwright) is configured.

## K. DEPLOYMENT GAPS
- **Live Infrastructure**: There is no live staging environment or deployment manifest (e.g., Terraform or Helm charts) beyond basic local Docker setup.

---

## FEATURE MATRIX

| Module         | Exists | Functional | Partial | Missing | Priority |
| -------------- | ------ | ---------- | ------- | ------- | -------- |
| Authentication | Yes    | Backend    | UI Mock | Network | P0       |
| Destination    | Yes    | UI Mock    | Backend | Network | P1       |
| GIS            | Yes    | UI Mock    |         | Backend | P1       |
| Search         | Yes    | UI Mock    |         | Network | P2       |
| AI             | Yes    | UI Mock    |         | Backend | P2       |
| Booking        | Yes    | Backend    | UI Mock | Network | P0       |
| Payment        | Yes    | Backend    | UI Mock | Network | P0       |
| Marketplace    | Yes    | Backend    | UI Mock | Network | P2       |
| Weather        | No     |            |         | Missing | P3       |
| Safety         | Yes    | Backend    | UI Mock | Network | P1       |
| Admin          | Yes    | Backend    | UI Mock | Network | P1       |
| Testing        | Yes    | Backend    |         | Frontend| P2       |
| DevOps         | Yes    | Docker     |         | CI/CD   | P2       |

---

## PRIORITIZED ACTION PLAN

### STEP 1: Core Integration Fixes (P0)
Integrate an API client (e.g., `axios` or `@tanstack/react-query`) into the React frontend to replace hardcoded `useState` logic and connect to the existing Express `/api/v1/destinations` and `/auth` endpoints.

### STEP 2: Authentication & Route Guards (P0)
Implement JWT-based authentication on the frontend and wrap the `/admin` and `/profile` views with route guards to prevent unauthorized state manipulation.

### STEP 3: Data Population (P1)
Extract the mock data from `gisConfig.ts` and `plannerConfig.ts` into a Prisma seed script (`seed.ts`) to populate the PostgreSQL database.

### STEP 4: Booking & Payment Completion (P1)
Wire the React `CheckoutPage.tsx` to the backend `/api/v1/payments/intent` endpoint and implement a real payment provider SDK (e.g., Stripe or Razorpay) in the backend.

### STEP 5: AI & GIS Completion (P2)
Connect the AI Trip Planner UI to the backend `/api/v1/ai/planner` stub, and integrate an actual LLM provider (e.g., OpenAI) to process structured itinerary generation.

### STEP 6: Testing & Deployment (P2)
Configure Vitest for the frontend React components and deploy the application (Frontend + Backend + Postgres) to a staging environment for live E2E QA testing.
