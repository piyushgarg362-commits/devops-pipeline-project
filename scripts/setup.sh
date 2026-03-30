#!/usr/bin/env bash
# ============================================================
#  setup.sh — One-command local dev environment setup
#  BTech CSE Final Year DevOps Project
# ============================================================

set -euo pipefail

GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'
ok()   { echo -e "${GREEN}✓${NC} $*"; }
info() { echo -e "${YELLOW}→${NC} $*"; }
err()  { echo -e "${RED}✗${NC} $*"; exit 1; }

echo ""
echo "╔══════════════════════════════════════╗"
echo "║  DevOps CI/CD Project — Local Setup  ║"
echo "╚══════════════════════════════════════╝"
echo ""

# ── Check tools ───────────────────────────────────────────────
info "Checking required tools..."
for tool in node npm docker docker-compose; do
    if command -v "$tool" &>/dev/null; then
        ok "$tool found: $(${tool} --version 2>&1 | head -1)"
    else
        err "$tool is not installed. Please install it first."
    fi
done

# ── Install Node deps ─────────────────────────────────────────
info "Installing Node.js dependencies..."
cd app && npm install && cd ..
ok "npm install complete"

# ── Run tests ─────────────────────────────────────────────────
info "Running unit tests..."
cd app && npm test && cd ..
ok "All tests passed"

# ── Docker build ──────────────────────────────────────────────
info "Building Docker image..."
docker build -f docker/Dockerfile -t devops-app:local .
ok "Docker image built: devops-app:local"

# ── Docker Compose ────────────────────────────────────────────
info "Starting services with Docker Compose..."
docker-compose -f docker/docker-compose.yml up -d
ok "Services started"

# ── Health check ──────────────────────────────────────────────
info "Waiting for app to be ready..."
sleep 5
if curl -sf http://localhost:3000/health > /dev/null; then
    ok "App is healthy at http://localhost:3000"
else
    err "App health check failed. Check: docker-compose -f docker/docker-compose.yml logs"
fi

echo ""
echo "╔══════════════════════════════════════╗"
echo "║  Setup Complete! 🚀                  ║"
echo "║                                      ║"
echo "║  App URL  : http://localhost:3000    ║"
echo "║  Health   : http://localhost:3000/health║"
echo "║  API Info : http://localhost:3000/api/info║"
echo "╚══════════════════════════════════════╝"
echo ""
