# YATREN Smart Tourism Platform

## Project
YATREN is an integrated smart tourism platform designed to provide an end-to-end user journey for travelers exploring Jharkhand. It acts as a discovery engine, itinerary planner, booking platform, and local artisan marketplace.

## Features
- **Exploration & Discovery:** Discover destinations, cultural heritage, and local experiences.
- **GIS/Map Integration:** Interactive mapping for regional navigation.
- **AI Itinerary Planner:** AI-driven personalized trip planning based on budgets and interests.
- **Booking System:** Book local eco-stays and experiences.
- **Marketplace:** Purchase local artisan products.
- **Safety Center:** Access real-time safety alerts and emergency protocols.
- **Admin CMS:** Role-based administrative dashboard for content, users, and financials.

## Architecture
- **Frontend:** React + Vite, TailwindCSS (Monolithic SPA)
- **Backend:** Node.js + Express
- **Database:** PostgreSQL with Prisma ORM
- **Security:** Helmet, Zod validation, JWT, HMAC webhook verification.

## Setup
### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)

### Installation
1. Clone the repository.
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```

### Environment Variables
Copy the `server/.env.example` to `server/.env` and populate the required variables:
- `DATABASE_URL` (PostgreSQL)
- `JWT_SECRET`
- `PAYMENT_WEBHOOK_SECRET`

**Note:** Never commit `.env` containing real credentials.

## Database Setup
Run the Prisma migrations to set up your local PostgreSQL instance:
```bash
cd server
npx prisma migrate dev
```

## Development Commands
**Start Frontend:**
```bash
npm run dev
```
**Start Backend:**
```bash
cd server
npm run dev
```

## Build Commands
**Build Frontend:**
```bash
npm run build
```
**Build Backend:**
```bash
cd server
npm run build
```

## Testing & Linting
Currently in development. E2E and Unit testing frameworks to be integrated. Run type-checks via `tsc`.

## Deployment
The application is configured for a Git-based CI/CD pipeline via GitHub Actions.
Deployment is blocked until a production PostgreSQL database is reachable.
See `.github/workflows` for the CI/CD pipeline definition.
