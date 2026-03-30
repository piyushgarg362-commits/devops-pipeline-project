#!/usr/bin/env bash
# ============================================================
#  monitor.sh — Kubernetes health monitoring & log helper
#  BTech CSE Final Year DevOps Project
#
#  Usage:
#    ./scripts/monitor.sh status          # Show pod/deployment status
#    ./scripts/monitor.sh logs            # Tail app logs
#    ./scripts/monitor.sh health          # HTTP health check
#    ./scripts/monitor.sh describe        # Describe deployment
#    ./scripts/monitor.sh top             # Resource usage
# ============================================================

set -euo pipefail

NAMESPACE="${NAMESPACE:-production}"
APP_LABEL="app=devops-app"
SERVICE_URL="${SERVICE_URL:-http://localhost:3000}"

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'  # No Color

log()  { echo -e "${BLUE}[INFO]${NC}  $*"; }
ok()   { echo -e "${GREEN}[OK]${NC}    $*"; }
warn() { echo -e "${YELLOW}[WARN]${NC}  $*"; }
err()  { echo -e "${RED}[ERROR]${NC} $*"; }

# ── Commands ─────────────────────────────────────────────────
cmd_status() {
    log "=== Deployment Status | namespace: ${NAMESPACE} ==="
    kubectl get deployment -n "${NAMESPACE}" -l "${APP_LABEL}"
    echo ""
    log "=== Pod Status ==="
    kubectl get pods -n "${NAMESPACE}" -l "${APP_LABEL}" \
        -o custom-columns='NAME:.metadata.name,STATUS:.status.phase,READY:.status.containerStatuses[0].ready,RESTARTS:.status.containerStatuses[0].restartCount,AGE:.metadata.creationTimestamp'
    echo ""
    log "=== Service Status ==="
    kubectl get svc -n "${NAMESPACE}" -l "${APP_LABEL}"
    echo ""
    log "=== HPA Status ==="
    kubectl get hpa -n "${NAMESPACE}" 2>/dev/null || warn "HPA not found"
}

cmd_logs() {
    local lines="${1:-100}"
    log "Tailing last ${lines} lines from all pods (Ctrl+C to stop)..."
    kubectl logs \
        -n "${NAMESPACE}" \
        -l "${APP_LABEL}" \
        --all-containers=true \
        --follow \
        --tail="${lines}" \
        --prefix=true
}

cmd_health() {
    log "Checking HTTP health endpoint: ${SERVICE_URL}/health"
    if response=$(curl -sf "${SERVICE_URL}/health" 2>/dev/null); then
        ok "Health check passed:"
        echo "${response}" | python3 -m json.tool 2>/dev/null || echo "${response}"
    else
        err "Health check FAILED — service may be down!"
        exit 1
    fi
}

cmd_describe() {
    log "Describing deployment in namespace: ${NAMESPACE}"
    kubectl describe deployment -n "${NAMESPACE}" -l "${APP_LABEL}"
    echo ""
    log "Describing pods:"
    kubectl describe pods -n "${NAMESPACE}" -l "${APP_LABEL}"
}

cmd_top() {
    log "Resource usage for pods in namespace: ${NAMESPACE}"
    kubectl top pods -n "${NAMESPACE}" -l "${APP_LABEL}" || \
        warn "metrics-server not installed. Run: kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml"
}

cmd_events() {
    log "Recent events in namespace: ${NAMESPACE}"
    kubectl get events -n "${NAMESPACE}" \
        --sort-by='.lastTimestamp' \
        --field-selector "involvedObject.kind=Pod" | tail -30
}

# ── Dispatch ─────────────────────────────────────────────────
COMMAND="${1:-status}"

case "${COMMAND}" in
    status)   cmd_status ;;
    logs)     cmd_logs "${2:-100}" ;;
    health)   cmd_health ;;
    describe) cmd_describe ;;
    top)      cmd_top ;;
    events)   cmd_events ;;
    *)
        echo "Usage: $0 {status|logs|health|describe|top|events}"
        exit 1
        ;;
esac
