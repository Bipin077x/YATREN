# Troubleshooting Guide

This guide provides solutions for common errors and operational issues encountered in the YATREN platform.

## Common Development Errors

### `PrismaClientInitializationError: Can't reach database server`
**Cause**: The Node.js backend cannot connect to the PostgreSQL database.
**Resolution**:
1. Verify PostgreSQL is running locally (`pg_isready`).
2. Ensure the `DATABASE_URL` in `server/.env` is correct.
3. Check if another service is occupying port 5432.

### `TS2322: Type 'X' is not assignable to type 'Y'`
**Cause**: Strict TypeScript validation failed during `npm run build`.
**Resolution**: 
Ensure that union types match exactly. During the audit phase, errors involving conditional narrowing in `MapCanvas.tsx` and `CheckoutPage.tsx` were resolved by ensuring conditional rendering didn't inadvertently exclude required types from subsequent ternary operators.

### `Warning: React does not recognize the X prop on a DOM element.`
**Cause**: Passing custom props to standard HTML elements in Framer Motion or styled components.
**Resolution**: Use transient props (`$propName`) if using styled-components, or ensure custom props are destructured and not passed down to native HTML elements.

## Operational Troubleshooting

### Database Unavailable
If the production database goes down:
1. The backend API will immediately begin returning `503 Service Unavailable` or `500 Internal Server Error`.
2. **Action**: Check your managed database provider's status page. If a failover is required, initiate it. The application will automatically reconnect once the DB is available.

### Payment Provider Unavailable
If the payment gateway (e.g., Razorpay) API is unreachable:
1. The `/api/v1/payments/intent` endpoint will fail.
2. **Action**: The frontend will gracefully display an error: "Unable to process payment at this time. Please try again later."
3. **Action**: Verify your API keys in the `.env` and check the provider's status page.

### AI Service Unavailable
If the AI trip planner generation fails:
1. **Action**: Currently, the frontend UI relies on a simulated timer (`setTimeout`) so it does not actually hit the API. Once integrated, ensure the frontend handles 5xx errors by falling back to a pre-defined generic itinerary or prompting the user to try again later.

### GIS Provider Unavailable
If Mapbox or Leaflet tile servers are unreachable:
1. **Action**: The map will render gray tiles.
2. **Action**: Ensure `MAPBOX_ACCESS_TOKEN` is correct. If the provider is down, the platform remains usable through the list-view destination explorer.
