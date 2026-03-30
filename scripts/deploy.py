#!/usr/bin/env python3
"""
deploy.py — Deployment automation script
BTech CSE Final Year DevOps Project

Usage:
    python3 scripts/deploy.py --env production --tag 42
    python3 scripts/deploy.py --env staging --tag latest --dry-run
"""

import argparse
import subprocess
import sys
import os
import json
import logging
from datetime import datetime

# ── Logging setup ──────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
log = logging.getLogger(__name__)


# ── Config ────────────────────────────────────────────────────
ENVIRONMENTS = {
    "production": {
        "namespace": "production",
        "replicas": 3,
        "helm_values": "kubernetes/helm/devops-app/values.yaml",
    },
    "staging": {
        "namespace": "staging",
        "replicas": 1,
        "helm_values": "kubernetes/helm/devops-app/values-staging.yaml",
    },
}

HELM_RELEASE  = "devops-app"
HELM_CHART    = "kubernetes/helm/devops-app"
DOCKER_IMAGE  = "your-dockerhub-username/devops-app"


def run(cmd: str, dry_run: bool = False, capture: bool = False):
    """Run a shell command with logging. Honours dry_run flag."""
    log.info("$ %s", cmd)
    if dry_run:
        log.info("[DRY-RUN] Skipped.")
        return ""
    result = subprocess.run(
        cmd, shell=True, text=True,
        capture_output=capture
    )
    if result.returncode != 0:
        log.error("Command failed (exit %d):\n%s", result.returncode, result.stderr)
        sys.exit(result.returncode)
    return result.stdout.strip() if capture else ""


def check_prerequisites():
    """Verify required CLI tools are installed."""
    tools = ["kubectl", "helm", "docker"]
    log.info("Checking prerequisites: %s", tools)
    for tool in tools:
        result = subprocess.run(
            f"which {tool}", shell=True, capture_output=True
        )
        if result.returncode != 0:
            log.error("Required tool not found: %s", tool)
            sys.exit(1)
    log.info("All prerequisites satisfied ✓")


def docker_build(tag: str, dry_run: bool):
    """Build and tag the Docker image."""
    log.info("=== Docker Build ===")
    run(
        f"docker build -f docker/Dockerfile "
        f"-t {DOCKER_IMAGE}:{tag} "
        f"-t {DOCKER_IMAGE}:latest .",
        dry_run=dry_run,
    )


def docker_push(tag: str, dry_run: bool):
    """Push image to Docker registry."""
    log.info("=== Docker Push ===")
    run(f"docker push {DOCKER_IMAGE}:{tag}", dry_run=dry_run)
    run(f"docker push {DOCKER_IMAGE}:latest", dry_run=dry_run)


def helm_deploy(env: str, tag: str, dry_run: bool):
    """Deploy application to Kubernetes via Helm."""
    cfg = ENVIRONMENTS[env]
    log.info("=== Helm Deploy → %s (tag: %s) ===", env, tag)

    cmd = (
        f"helm upgrade --install {HELM_RELEASE} {HELM_CHART} "
        f"--namespace {cfg['namespace']} "
        f"--create-namespace "
        f"--values {cfg['helm_values']} "
        f"--set image.tag={tag} "
        f"--set image.repository={DOCKER_IMAGE} "
        f"--set replicaCount={cfg['replicas']} "
        f"--wait --timeout 5m"
    )
    run(cmd, dry_run=dry_run)


def verify_deployment(env: str, dry_run: bool):
    """Check rollout status and list running pods."""
    cfg = ENVIRONMENTS[env]
    ns  = cfg["namespace"]
    log.info("=== Verifying Deployment ===")
    run(
        f"kubectl rollout status deployment/{HELM_RELEASE} -n {ns} --timeout=120s",
        dry_run=dry_run,
    )
    pods = run(
        f"kubectl get pods -n {ns} -l app={HELM_RELEASE} -o json",
        dry_run=dry_run, capture=True,
    )
    if pods:
        data = json.loads(pods)
        log.info("Running pods (%d):", len(data.get("items", [])))
        for pod in data.get("items", []):
            name   = pod["metadata"]["name"]
            phase  = pod["status"].get("phase", "Unknown")
            log.info("  • %s  [%s]", name, phase)


def rollback(env: str, dry_run: bool):
    """Rollback to previous Helm release."""
    cfg = ENVIRONMENTS[env]
    log.info("=== Rolling Back %s ===", env)
    run(
        f"helm rollback {HELM_RELEASE} -n {cfg['namespace']}",
        dry_run=dry_run,
    )


# ── CLI ───────────────────────────────────────────────────────
def parse_args():
    parser = argparse.ArgumentParser(
        description="DevOps deployment automation script"
    )
    parser.add_argument(
        "--env", choices=list(ENVIRONMENTS.keys()),
        required=True, help="Target environment"
    )
    parser.add_argument(
        "--tag", default="latest", help="Docker image tag / build number"
    )
    parser.add_argument(
        "--skip-build", action="store_true",
        help="Skip Docker build (use existing image)"
    )
    parser.add_argument(
        "--skip-push", action="store_true",
        help="Skip Docker push"
    )
    parser.add_argument(
        "--rollback", action="store_true",
        help="Rollback to previous Helm revision"
    )
    parser.add_argument(
        "--dry-run", action="store_true",
        help="Print commands without executing"
    )
    return parser.parse_args()


def main():
    args = parse_args()
    start = datetime.now()

    log.info("=" * 60)
    log.info("  DevOps Deployment Script")
    log.info("  Environment : %s", args.env)
    log.info("  Image Tag   : %s", args.tag)
    log.info("  Dry Run     : %s", args.dry_run)
    log.info("=" * 60)

    check_prerequisites()

    if args.rollback:
        rollback(args.env, args.dry_run)
        verify_deployment(args.env, args.dry_run)
        return

    if not args.skip_build:
        docker_build(args.tag, args.dry_run)

    if not args.skip_push:
        docker_push(args.tag, args.dry_run)

    helm_deploy(args.env, args.tag, args.dry_run)
    verify_deployment(args.env, args.dry_run)

    elapsed = (datetime.now() - start).seconds
    log.info("✅ Deployment complete in %ds", elapsed)


if __name__ == "__main__":
    main()
