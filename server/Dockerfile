# ----------------------------------------------------
# Stage 1: Build & Dependencies
# ----------------------------------------------------
FROM node:26-alpine AS builder

WORKDIR /app

# Install dependencies required for Prisma and native extensions
RUN apk add --no-cache openssl python3 make g++

# Copy package management files
COPY package.json package-lock.json ./

# Install all dependencies (including devDependencies needed for build)
RUN npm ci

# Copy application code and Prisma schema
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build TypeScript to JavaScript
RUN npm run build

# ----------------------------------------------------
# Stage 2: Production Dependencies
# ----------------------------------------------------
FROM node:26-alpine AS deps

WORKDIR /app

RUN apk add --no-cache openssl

COPY package.json package-lock.json ./
COPY prisma ./prisma

# Install only production dependencies
RUN npm ci --only=production
RUN npx prisma generate

# ----------------------------------------------------
# Stage 3: Production Image
# ----------------------------------------------------
FROM node:26-alpine AS runner

WORKDIR /app

ENV NODE_ENV production

# Install OpenSSL for Prisma
RUN apk add --no-cache openssl

# Set non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 -G nodejs

# Copy dependencies and built files
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/prisma ./prisma

# Create directory for logs/storage if needed and set permissions
RUN mkdir -p /app/storage && chown -R nodejs:nodejs /app

USER nodejs

EXPOSE 3000

# Provide a health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Start the application
CMD ["npm", "start"]
