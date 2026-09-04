# API Inventory

This document represents the finalized API contract for the YATREN Platform in production.

## 1. Authentication (`/api/v1/auth`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/register` | No | Registers a new user (Traveler/Host/Artisan). Returns JWT. |
| POST | `/login` | No | Authenticates a user. Returns stateless JWT. |
| POST | `/logout` | Yes | Revokes the current JWT (via Redis/Prisma blacklist). |
| GET | `/me` | Yes | Returns the authenticated user profile. |

## 2. Destinations & Search (`/api/v1/destinations`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/` | No | Returns paginated, searchable list of destinations. |
| GET | `/:id` | No | Returns rich destination details. |
| GET | `/nearby` | No | Spatial PostGIS query requiring `lat` and `lng`. |

## 3. Booking Engine (`/api/v1/bookings`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/` | Yes (Traveler) | Creates a new booking. Checks real-time availability. |
| GET | `/:id` | Yes (Owner/Host) | Returns booking details. |
| GET | `/mine` | Yes (Traveler) | Lists user's bookings. |
| PUT | `/:id/status` | Yes (Host/Admin)| Updates booking status (e.g. Cancelled). |

## 4. Payment Gateway (`/api/v1/payments`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/intent` | Yes | Generates a secure client secret for the frontend to process payment. |
| POST | `/webhook` | No (Sig-Check) | Processes provider webhooks securely (simulated/drop-in). |

## 5. AI Trip Planner (`/api/v1/ai`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/planner` | Yes | Generates a structured JSON itinerary constrained by platform DB. |

## 6. Safety & Environment (`/api/v1/environment`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/weather` | No | Returns cached weather data for given coordinates. |
| POST | `/alert` | Yes (Admin) | Dispatches emergency safety push/SMS notifications. |

---

> **Note on Versioning:** All endpoints are prefixed with `/api/v1`. Breaking schema changes must be deployed under `/api/v2`.
