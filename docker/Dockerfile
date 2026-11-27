# ─────────────────────────────────────────────
# Stage 1: Build Frontend (React + Vite)
# ─────────────────────────────────────────────
FROM node:20-alpine AS frontend-builder

WORKDIR /build/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build
# Output: /build/frontend/dist

# ─────────────────────────────────────────────
# Stage 2: Build Backend (install prod deps)
# ─────────────────────────────────────────────
FROM node:20-alpine AS backend-builder

WORKDIR /build/app

COPY app/package*.json ./
RUN npm ci --only=production

# ─────────────────────────────────────────────
# Stage 3: Production Image
# ─────────────────────────────────────────────
FROM node:20-alpine AS production
RUN npm install -g npm@11.21.3
RUN apk upgrade --no-cache

# Create non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /usr/src/app

# Copy backend prod dependencies
COPY --from=backend-builder /build/app/node_modules ./node_modules

# Copy backend source
COPY app/src ./src

# Copy built React frontend (served statically by Express in production)
COPY --from=frontend-builder /build/frontend/dist ./frontend/dist

# Set ownership
RUN chown -R appuser:appgroup /usr/src/app

USER appuser

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

ENV NODE_ENV=production \
    PORT=3000

CMD ["node", "src/server.js"]
