
# Stage 1: Build / Install Dependencies

FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Copy package files first (Docker layer cache optimization)
COPY app/package*.json ./

# Install only production dependencies
RUN npm ci --only=production

# ─────────────────────────────────────────────
# Stage 2: Production Image
# ─────────────────────────────────────────────
FROM node:20-alpine AS production

# Create non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /usr/src/app

# Copy installed node_modules from builder stage
COPY --from=builder /usr/src/app/node_modules ./node_modules

# Copy application source code
COPY app/src ./src

# Set ownership to non-root user
RUN chown -R appuser:appgroup /usr/src/app

USER appuser

# Expose application port
EXPOSE 3000

# Health check baked into image
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

# Environment defaults
ENV NODE_ENV=production \
    PORT=3000

CMD ["node", "src/server.js"]
