# System Architecture

The YATREN platform currently follows a decoupled architecture where the Frontend UI Prototype operates independently of the robust Backend API skeleton.

## High-Level Architecture Diagram

```mermaid
graph TD
    Client[Web Browser] --> |HTTP / Static| Frontend[React + Vite Frontend]
    
    subgraph "Frontend Architecture"
        Frontend --> Router[Internal State Router]
        Router --> UI[Framer Motion & Tailwind UI]
        Router --> Mocks[Mock Data & Configs]
        Mocks --> GIS[Leaflet GIS Mock]
    end

    subgraph "Backend Architecture (Disconnected)"
        API[Express.js REST API]
        API --> Auth[Authentication Middleware]
        API --> Controllers[Controllers]
        Controllers --> Services[Business Services]
        Services --> ORM[Prisma ORM]
        ORM --> DB[(PostgreSQL)]
    end
```

## System Components

### Frontend Component
- **Routing**: `App.tsx` controls view rendering using a top-level `useState` string to mimic routing (e.g., `explore`, `checkout`).
- **Styling & Animation**: Uses Tailwind CSS for responsive layouts and Framer Motion for micro-interactions and page transitions (e.g., `PageTransition.tsx`, `Reveal.tsx`).
- **Data Fetching**: Does not currently fetch from the backend. Relies on internal state mockups (e.g., `plannerConfig.ts`, `gisConfig.ts`).

### Backend Component
- **Server**: Node.js utilizing Express.js for REST endpoints.
- **Data Access**: Prisma ORM maps directly to a PostgreSQL database schema containing relationships for bookings, payments, and users.
- **Workers**: A background queue simulator in `server/scripts/` tests analytics and background ingestion.
- **Security**: Basic rate limiting and helmet-based security headers are configured.

## Missing Integrations
> [!WARNING]
> While both the frontend and backend are thoroughly developed independently, there is currently no network link between them. The frontend does not make HTTP requests to the backend endpoints.

## Future Data Flow (Post-Integration)

When properly integrated, the data flow for standard operations like **Tourism Discovery** will look like this:

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Express API
    participant PostgreSQL

    User->>Frontend: Clicks "Explore"
    Frontend->>Express API: GET /api/v1/destinations
    Express API->>PostgreSQL: SELECT * FROM destinations
    PostgreSQL-->>Express API: Return destinations
    Express API-->>Frontend: JSON Payload
    Frontend-->>User: Render Destination Cards
```
