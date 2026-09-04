# Security & Privacy Guidelines

This document outlines the security architecture and privacy policies for the YATREN platform.

## Security Architecture Boundaries

```mermaid
graph TD
    Public[Public Internet] --> |HTTPS/TLS| WAF[Web Application Firewall]
    WAF --> LoadBalancer[Load Balancer]
    LoadBalancer --> Frontend[Frontend Assets CDN]
    LoadBalancer --> BackendAPI[Node.js Backend API]
    
    BackendAPI --> Auth[JWT Authorization Middleware]
    Auth --> |Role: Admin| AdminControllers
    Auth --> |Role: Traveler/Host| UserControllers
    
    AdminControllers --> DB[(PostgreSQL)]
    UserControllers --> DB
```

## Security Controls

### Authentication & Authorization
- **JWT (JSON Web Tokens)**: Used for stateless authentication across the backend API.
- **Role-Based Access Control (RBAC)**: Enforced via Express middleware. Roles include `TRAVELER`, `HOST`, `ARTISAN`, and `ADMIN`.
- **Resource Ownership**: Users can only modify resources (bookings, products, profile) associated with their `user_id`.

### API Security
- **Rate Limiting**: Applied to `/auth` and `/payment` routes to prevent brute-force and DDoS attacks.
- **Helmet**: Express Helmet is configured to set secure HTTP headers (e.g., HSTS, X-Content-Type-Options).
- **CORS**: Cross-Origin Resource Sharing is strictly configured to only allow requests from the designated frontend domain.
- **Sanitization**: Prisma ORM prevents SQL Injection, and input validation is handled via `zod` schemas.

### Secrets Management
- All secrets (JWT Keys, Database URLs, Payment API Keys, AI API Keys) must be injected via environment variables.
- Secrets must never be hardcoded into the repository. A CI check (`trufflehog`) is configured to block commits containing leaked secrets.

## Data Privacy & Retention

### Personal Data Collected
- **Travelers**: Names, Emails, Passwords (hashed), Booking history.
- **Hosts & Artisans**: Names, Emails, Passwords (hashed), Business details, Payout information.

### Retention Policy
- User accounts and associated non-financial data are retained until requested for deletion by the user.
- Financial transaction records (Payments, Payouts) are retained for 7 years for compliance.
- Analytics events are retained for 90 days before being aggregated and purged.

## Incident Response Procedure

If a security incident is detected, follow the **D.C.I.R.R.** procedure:
1. **Detect**: Identify the anomaly via alerts or reports.
2. **Contain**: Isolate the affected systems (e.g., revoke compromised API keys, block malicious IPs).
3. **Investigate**: Analyze logs and database records to determine the scope of the breach.
4. **Recover**: Restore from clean backups if data was corrupted, and deploy patches.
5. **Review**: Conduct a post-mortem to prevent future occurrences and notify affected users if necessary.
