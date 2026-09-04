# Local Setup Guide

This guide details how to get the YATREN platform running locally on your machine. The architecture consists of a decoupled frontend UI prototype and a Node.js backend.

## Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18.0 or higher)
- **npm** (v9.0 or higher)
- **PostgreSQL** (v14.0 or higher)

> [!NOTE]
> Docker and Redis are not strictly required for local UI evaluation but may be required if testing the background job workers in the backend.

## Environment Variables

### Backend Environment Configuration
Navigate to the `server/` directory and create a `.env` file based on `.env.example`.

```env
# Required for Database Connection
DATABASE_URL="postgresql://user:password@localhost:5432/yatren?schema=public"

# Authentication (Optional for local UI demo, required for actual API requests)
JWT_SECRET="your_development_jwt_secret"
JWT_EXPIRES_IN="7d"

# Third-Party Integrations (Optional, currently not used by frontend)
RAZORPAY_KEY_ID="rzp_test_xxxxxx"
RAZORPAY_KEY_SECRET="secret_xxxxxx"
OPENWEATHER_API_KEY="weather_xxxxxx"
MAPBOX_ACCESS_TOKEN="pk.xxxxxx"
```

> [!CAUTION]
> Never commit your `.env` file or actual production secrets (like JWT or Payment API keys) into version control.

### Frontend Environment Configuration
The frontend currently uses static mock configurations and does not require a `.env` file for basic execution.

## Installation & Running

### 1. Database Setup
Ensure PostgreSQL is running locally and that you have a database named `yatren` created.

### 2. Start the Backend API
Open your terminal and navigate to the backend directory:
```bash
cd server/
npm install

# Push the Prisma schema to your PostgreSQL database
npx prisma db push

# Start the development server
npm run dev
```
The backend server will run on `http://localhost:3000`.

### 3. Start the Frontend Prototype
Open a new terminal window at the project root:
```bash
# Install frontend dependencies
npm install

# Start the Vite development server
npm run dev
```
The frontend UI will be accessible at `http://localhost:5173`.

## Demo Mode

When running locally, the frontend is by default in a "Demo Mode" state. It uses predefined mock state data injected within the React components to enable a seamless showcase of the user interface without requiring complex backend database seeding or active internet connections.

### Demo Location Workflows
- **Manual Location Input**: Users can type locations into search bars, which will utilize mocked fuzzy-matching to render destinations.
- **Map Selection**: Clicking the map (`MapCanvas.tsx`) simulates selecting geographic coordinates from the Leaflet plugin.

## Troubleshooting Startup
- **Port 5432 in use**: Ensure another instance of Postgres isn't already occupying the default port.
- **Prisma Client Missing**: Run `npx prisma generate` inside the `server/` folder if Prisma models fail to resolve.
