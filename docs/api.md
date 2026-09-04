# API Documentation

This document outlines the API endpoints implemented in the Express.js backend. 

> [!WARNING]
> **Integration Status:** The frontend currently utilizes local mock state and does not consume these endpoints. This API documentation reflects the backend capability that is available for future integration.

## 1. Authentication (`/api/v1/auth`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/register` | No | Registers a new user (Traveler/Host/Artisan). Returns JWT. |
| POST | `/login` | No | Authenticates a user. Returns stateless JWT. |
| POST | `/logout` | Yes | Revokes the current JWT. |
| GET | `/me` | Yes | Returns the authenticated user profile. |

### Authentication Mechanism
Protected routes require a valid JSON Web Token (JWT) sent via the `Authorization` header:
`Authorization: Bearer <token>`

## 2. Destinations & Search (`/api/v1/destinations`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/` | No | Returns paginated, searchable list of destinations. |
| GET | `/:id` | No | Returns rich destination details. |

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
| POST | `/webhook` | No (Sig-Check) | Processes provider webhooks securely. |

## 5. AI Trip Planner (`/api/v1/ai`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/planner` | Yes | Stub endpoint designed for generating structured JSON itineraries. |

## 6. Safety & Environment (`/api/v1/environment`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/weather` | No | Returns weather data for given coordinates. |
| POST | `/alert` | Yes (Admin) | Dispatches emergency safety notifications. |

## Rate Limiting
To prevent abuse, standard rate limiting is applied to the `/auth` and `/payments` routes:
- `/auth/*`: 20 requests per 15 minutes per IP.
- `/payments/intent`: 10 requests per 5 minutes per IP.

## Standard Error Responses
The API strictly returns standard JSON responses for errors:
```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Missing or invalid authentication token"
  }
}
```
