# Database Documentation

The YATREN platform utilizes PostgreSQL as its primary datastore, interacted with via the Prisma ORM.

## Schema Overview

The database is structured to support the core domains of the platform:
- **Authentication & Authorization**: `User`, `Role`, `Session`.
- **Tourism & Entities**: `Destination`, `Experience`, `EcoStay`.
- **Commerce**: `Product`, `Order`, `Booking`, `Payment`, `Payout`.
- **Platform Integrity**: `Review`, `SafetyIncident`, `AnalyticsEvent`.

## Database Schema Diagram

```mermaid
erDiagram
    User ||--o{ Booking : creates
    User ||--o{ Order : places
    User ||--o{ SafetyIncident : reports
    
    Destination ||--o{ Experience : hosts
    Destination ||--o{ EcoStay : hosts
    
    Booking ||--|| Payment : has
    Order ||--|| Payment : has
    
    User ||--o{ Product : sells
    Product ||--o{ OrderItem : included_in
    Order ||--o{ OrderItem : contains
```

## Migration Management

Prisma is used for schema management and migrations. The schema definition is located at `server/prisma/schema.prisma`.

### Creating Migrations
When changes are made to the `schema.prisma` file, generate a new migration to track the change:
```bash
# Run inside the /server directory
npx prisma migrate dev --name describe_your_change
```

### Applying Migrations (Production)
In production or staging environments, apply the migrations safely using:
```bash
npx prisma migrate deploy
```

### Schema Generation
After pulling changes, ensure your local Prisma client is up-to-date:
```bash
npx prisma generate
```

## Database Seed

Currently, because the frontend is decoupled and utilizes its own hardcoded configurations, a database seed script is not actively required to view the UI. 
If testing the backend locally, you can create a `seed.ts` file in the Prisma folder and execute it using:
```bash
npx prisma db seed
```

## Backup & Restore Strategy

### Production Backup
We recommend utilizing continuous WAL (Write-Ahead Logging) archiving provided by managed PostgreSQL providers (like AWS RDS or Supabase) for Point-In-Time-Recovery (PITR).
For manual logical backups:
```bash
pg_dump -U username -h hostname -d yatren -F c -f yatren_backup.dump
```

### Production Restore
To restore from a logical backup:
```bash
pg_restore -U username -h hostname -d yatren -1 yatren_backup.dump
```

> [!WARNING]
> Database rollback in Prisma (`prisma migrate resolve --rolled-back`) only tracks the migration history. It does not magically restore lost data. Always take snapshots before major schema changes.
