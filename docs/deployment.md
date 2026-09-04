# YATREN Deployment Runbook

This runbook outlines the standard operating procedures for deploying, maintaining, and recovering the YATREN platform in a production environment.

## 🏗 Architecture
YATREN uses a containerized, decoupled architecture:
1. **Frontend:** React + Vite served via a standalone Nginx container.
2. **Backend:** Express.js + Prisma served via Node.js containers.
3. **Database:** PostgreSQL + PostGIS.
4. **Cache:** Redis.
5. **Ingress:** A reverse proxy or Application Load Balancer sitting in front of the frontend and backend instances.

## 🚀 Deployment Flow (CI/CD)

Deployments are entirely automated through GitHub Actions.

### 1. Pre-Deployment
- Developers create a feature branch from `main`.
- Pull Requests trigger the **CI Pipeline**:
  - `trufflehog` scans for leaked secrets.
  - `npm audit` scans for known dependency vulnerabilities.
  - Vitest runs unit and E2E security tests.
  - `docker build` verifies that images compile successfully.
  - `trivy` scans the built images for OS and library vulnerabilities.

### 2. Deployment to Staging
- Merges to `staging` build and push the images, tagged with the commit SHA and `staging-latest`.
- Staging environment pulls the images and automatically runs Prisma Migrations.
- Staging is verified through QA smoke testing.

### 3. Deployment to Production
- A Release (Tag) or merge to `main` triggers the Production release.
- Immutable artifacts (the exact Docker images tested in Staging) are pushed to the container registry with the `latest` and `vX.Y.Z` tags.
- Production orchestrator (e.g. AWS ECS, Kubernetes, or Docker Swarm) performs a rolling update.

---

## 🗄 Database Migrations (Zero Downtime Strategy)

We follow the **Expand/Contract** pattern for zero-downtime database migrations.

1. **Expand (Pre-Deployment):** Run migrations that add new tables, columns, or views without touching existing ones.
2. **Deploy Code:** Deploy the new application version that writes to both old and new schemas (or reads from the new schema).
3. **Data Migration:** Run background scripts to backfill existing data to the new schema.
4. **Contract (Post-Deployment):** Only after ensuring all old application instances are terminated, run a migration to drop the old columns or tables.

**Never run destructive migrations (Drops, Renames) in a single deployment step.**

---

## 🚑 Incident Response & Runbooks

### 🚨 Scenario 1: Bad Deployment (High Error Rate)
**Symptoms:** The `/health` endpoint is failing, or monitoring tools report 5xx errors spiking.
**Response:** 
1. **Stop Rollout:** Immediately pause the orchestrator deployment.
2. **Rollback Code:** Revert the container image tag to the previous immutable version (e.g., `v1.2.0` instead of `v1.2.1`).
3. **Investigate:** Pull the logs from the failed containers. 

### 🚨 Scenario 2: Database Outage
**Symptoms:** Backend logs show `PrismaClientInitializationError` or timeouts.
**Response:**
1. **Check DB Health:** Verify if the managed database instance is in a failure state or restarting.
2. **Failover:** If using a Multi-AZ setup, initiate a manual failover if automatic failover didn't trigger.
3. **Throttling:** The application will automatically return `503 Service Unavailable` on the `/ready` endpoint, which will temporarily stop the load balancer from sending traffic to backend instances.

### 🚨 Scenario 3: Compromised Secret
**Symptoms:** TruffleHog detects a secret in a commit, or suspicious API activity is noticed.
**Response:**
1. **Rotate Immediately:** Revoke the secret on the provider's end (e.g. Razorpay, AWS, OpenAI).
2. **Update Environment Variable:** Update the secret in the CI/CD platform (GitHub Secrets) and the orchestrator's secret manager.
3. **Restart Services:** Perform a rolling restart of the backend containers to pick up the new secret.

---

## 💾 Backups and Disaster Recovery

### Recovery Point Objective (RPO)
- Database: Continuous Point-In-Time Recovery (PITR) up to 7 days, daily snapshots retained for 30 days. Maximum acceptable data loss: 5 minutes.
- Object Storage (S3): Versioning enabled.
- Application Code: Immutable images in the container registry.

### Recovery Time Objective (RTO)
- Maximum acceptable downtime: 4 hours.

### Disaster Recovery Steps (Full Region Loss)
1. Provision a new Database cluster from the latest snapshot in a secondary region.
2. Update DNS records to point to the new Load Balancer in the secondary region.
3. Update CI/CD deployment targets to deploy containers to the new region.
4. Run `docker-compose up -d` or the equivalent orchestrator command in the new region.
