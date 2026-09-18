# ----------------------------------------------------
# Stage 1: Build the React Application
# ----------------------------------------------------
FROM node:25-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy application code
COPY . .

# Build the Vite application for production
RUN npm run build

# ----------------------------------------------------
# Stage 2: Serve with Nginx
# ----------------------------------------------------
FROM nginx:alpine AS runner

# Create a non-root user and group
RUN addgroup -g 1001 -S nginxuser && \
    adduser -S nginxuser -u 1001 -G nginxuser

# Copy custom Nginx configuration (optional, we will create an inline config for SPA routing)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# We replace the default Nginx config to serve the SPA
RUN echo 'server { \
    listen 80; \
    server_name _; \
    root /usr/share/nginx/html; \
    index index.html; \
    \
    # Serve static assets directly \
    location /assets/ { \
        expires 1y; \
        add_header Cache-Control "public, immutable"; \
    } \
    \
    # SPA Routing: Fall back to index.html \
    location / { \
        try_files $uri $uri/ /index.html; \
        add_header Cache-Control "no-store, no-cache, must-revalidate"; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Copy compiled artifacts from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Grant permissions to the nginxuser for directories Nginx needs to write to
RUN chown -R nginxuser:nginxuser /usr/share/nginx/html && \
    chown -R nginxuser:nginxuser /var/cache/nginx && \
    chown -R nginxuser:nginxuser /var/log/nginx && \
    chown -R nginxuser:nginxuser /etc/nginx/conf.d && \
    touch /var/run/nginx.pid && \
    chown -R nginxuser:nginxuser /var/run/nginx.pid

# Switch to non-root user
USER nginxuser

EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
