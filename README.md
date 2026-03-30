# 🚀 End-to-End DevOps CI/CD Pipeline with Node.js
 
> A production-grade DevOps pipeline demonstrating containerization, orchestration, Infrastructure as Code, and automated CI/CD.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Quick Start (Local)](#quick-start-local)
- [CI/CD Pipeline Flow](#cicd-pipeline-flow)
- [Kubernetes Deployment](#kubernetes-deployment)
- [Helm Charts](#helm-charts)
- [Infrastructure as Code (Terraform)](#infrastructure-as-code-terraform)
- [Automation Scripts](#automation-scripts)
- [Monitoring & Debugging](#monitoring--debugging)
- [Key Concepts Demonstrated](#key-concepts-demonstrated)

---

## Project Overview

This project implements a **complete DevOps CI/CD pipeline** for a Node.js (Express) web application. The pipeline automates the journey from a developer pushing code on GitHub, all the way to the application running in a production Kubernetes cluster on AWS — with zero manual intervention.

### What It Does

1. Developer pushes code → GitHub webhook triggers Jenkins
2. Jenkins runs lint, unit tests, and generates a coverage report
3. Jenkins builds a Docker image and scans it for vulnerabilities
4. Image is pushed to Docker Hub registry
5. Helm deploys the new image to a Kubernetes cluster
6. Kubernetes performs a zero-downtime rolling update
7. Deployment is verified via rollout status and health checks

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Application** | Node.js 20, Express 4 |
| **Testing** | Jest, Supertest |
| **Containerization** | Docker (multi-stage builds) |
| **Orchestration** | Kubernetes (Deployments, Services, HPA, Ingress) |
| **Package Management** | Helm 3 |
| **CI/CD** | Jenkins (Declarative Pipeline) |
| **Infrastructure** | Terraform (AWS EKS + VPC) |
| **Automation** | Python 3, Bash |
| **Reverse Proxy** | Nginx |
| **Cloud** | AWS (EKS, VPC, IAM, NAT Gateway) |

---

## Architecture

```
  Developer
     │
     │  git push
     ▼
  GitHub ──────────────── webhook ──────────────────────────────────►  Jenkins
                                                                          │
                        ┌─────────────────────────────────────────────────┤
                        │             CI/CD Pipeline Stages                │
                        │                                                  │
                        │  1. Checkout  →  2. npm install                  │
                        │  3. ESLint    →  4. Jest Tests + Coverage        │
                        │  5. Docker Build  →  6. Trivy Security Scan      │
                        │  7. Docker Push   →  8. Helm Deploy to K8s       │
                        │  9. Verify Rollout                               │
                        └─────────────────────────────────────────────────┘
                                                │
                                                │ helm upgrade
                                                ▼
                              ┌─────────────────────────────┐
                              │   AWS EKS Kubernetes Cluster │
                              │                             │
                              │  ┌──────┐ ┌──────┐ ┌─────┐ │
                              │  │ Pod1 │ │ Pod2 │ │Pod3 │ │  ← 3 Replicas (HA)
                              │  └──────┘ └──────┘ └─────┘ │
                              │        ↑ Rolling Update      │
                              │   Service → Ingress → Users  │
                              └─────────────────────────────┘
                                         ▲
                              ┌──────────┴───────────┐
                              │  Terraform (IaC)      │
                              │  VPC + EKS + IAM      │
                              └──────────────────────┘
```

---

## Project Structure

```
devops-pipeline-project/
│
├── app/                          # Node.js Express Application
│   ├── src/
│   │   ├── app.js                # Express app (routes, middleware)
│   │   └── server.js             # HTTP server + graceful shutdown
│   ├── tests/
│   │   └── app.test.js           # Jest unit & integration tests
│   └── package.json
│
├── docker/                       # Docker Configuration
│   ├── Dockerfile                # Multi-stage production build
│   ├── docker-compose.yml        # Local dev environment
│   └── nginx.conf                # Nginx reverse proxy config
│
├── jenkins/
│   └── Jenkinsfile               # Declarative CI/CD pipeline (9 stages)
│
├── kubernetes/
│   ├── manifests/                # Raw Kubernetes YAML files
│   │   ├── deployment.yaml       # Deployment with probes & resource limits
│   │   ├── service.yaml          # ClusterIP + LoadBalancer services
│   │   └── configmap-hpa-ingress.yaml  # ConfigMap, Secret, HPA, Ingress
│   │
│   └── helm/
│       └── devops-app/           # Helm Chart
│           ├── Chart.yaml
│           ├── values.yaml       # All configurable defaults
│           └── templates/
│               ├── deployment.yaml
│               └── _helpers.tpl
│
├── terraform/                    # Infrastructure as Code
│   ├── main.tf                   # Root module (EKS + VPC)
│   ├── variables.tf
│   ├── terraform.tfvars.example
│   └── modules/
│       ├── eks/                  # EKS cluster, node groups, IAM
│       │   ├── main.tf
│       │   └── variables.tf
│       └── vpc/                  # VPC, subnets, NAT, route tables
│           ├── main.tf
│           └── variables.tf
│
├── scripts/
│   ├── deploy.py                 # Python deployment automation
│   ├── monitor.sh                # Kubernetes monitoring & log helper
│   └── setup.sh                  # One-command local dev setup
│
└── README.md
```

---

## Quick Start (Local)

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- Git

### Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/your-username/devops-pipeline-project.git
cd devops-pipeline-project

# 2. One-command setup (installs deps, runs tests, starts Docker Compose)
chmod +x scripts/setup.sh
./scripts/setup.sh

# App is now running at:
#   http://localhost:3000        → Welcome message
#   http://localhost:3000/health → Health check
#   http://localhost:3000/ready  → Readiness check
#   http://localhost:3000/api/info → App metadata
```

### Run Tests Manually

```bash
cd app
npm install
npm test              # Run Jest tests
npm test -- --coverage  # With coverage report
```

---

## CI/CD Pipeline Flow

The `jenkins/Jenkinsfile` defines a **9-stage declarative pipeline**:

| Stage | Description |
|---|---|
| **1. Checkout** | Clones source code from GitHub |
| **2. Install Dependencies** | `npm ci` — reproducible installs |
| **3. Lint** | ESLint static analysis |
| **4. Unit Tests** | Jest tests with JUnit XML + HTML coverage report |
| **5. Docker Build** | Multi-stage Docker image with build args |
| **6. Security Scan** | Trivy scans image for HIGH/CRITICAL CVEs |
| **7. Push to Registry** | Pushes to Docker Hub (main branch only) |
| **8. Deploy via Helm** | `helm upgrade --install` to Kubernetes |
| **9. Verify Deployment** | `kubectl rollout status` confirms success |

### Jenkins Setup

1. Install Jenkins with plugins: `NodeJS`, `Docker Pipeline`, `Kubernetes CLI`, `GitHub`
2. Create credentials:
   - `dockerhub-credentials` — Docker Hub username/password
   - `kubeconfig-credentials` — kubeconfig file for your EKS cluster
3. Create a Pipeline job pointing to `jenkins/Jenkinsfile`
4. Enable GitHub webhook: `http://your-jenkins/github-webhook/`

---

## Kubernetes Deployment

### Apply Raw Manifests

```bash
# Create namespace + config
kubectl apply -f kubernetes/manifests/configmap-hpa-ingress.yaml

# Deploy application
kubectl apply -f kubernetes/manifests/deployment.yaml

# Expose service
kubectl apply -f kubernetes/manifests/service.yaml
```

### Key Kubernetes Features Implemented

- **Rolling Updates** — zero downtime with `maxUnavailable: 0`
- **Liveness Probe** — auto-restarts hung containers via `/health`
- **Readiness Probe** — only routes traffic when app is ready via `/ready`
- **HPA** — auto-scales pods (3–10) based on CPU/memory
- **Resource Limits** — prevents noisy-neighbor resource contention
- **Pod Anti-Affinity** — spreads pods across nodes for HA
- **Non-root Security Context** — containers run as UID 1001
- **ConfigMap / Secret** — separates config from code
- **Ingress** — routes external HTTPS traffic to the service
- **Graceful Shutdown** — handles `SIGTERM` for clean pod termination

---

## Helm Charts

Helm simplifies Kubernetes deployments by templating manifests.

```bash
# Install / upgrade (used by Jenkins automatically)
helm upgrade --install devops-app kubernetes/helm/devops-app \
  --namespace production \
  --create-namespace \
  --set image.tag=42 \
  --wait

# List releases
helm list -n production

# Rollback to previous version
helm rollback devops-app -n production

# Uninstall
helm uninstall devops-app -n production
```

---

## Infrastructure as Code (Terraform)

Terraform provisions the entire AWS infrastructure.

```bash
cd terraform

# Initialize providers
terraform init

# Preview changes
terraform plan -var-file="terraform.tfvars"

# Apply infrastructure
terraform apply -var-file="terraform.tfvars"

# Update kubeconfig after cluster creation
aws eks update-kubeconfig --region us-east-1 --name devops-cicd-eks

# Destroy (cleanup)
terraform destroy -var-file="terraform.tfvars"
```

### Resources Provisioned

- **VPC** with 3 public + 3 private subnets across 3 AZs
- **Internet Gateway** + **NAT Gateways** (one per AZ for HA)
- **Route Tables** for public/private subnet routing
- **EKS Cluster** (Kubernetes 1.29) with control plane logging
- **Managed Node Groups** (t3.medium, auto-scaling 1–5 nodes)
- **IAM Roles** for cluster and worker nodes with least-privilege policies

---

## Automation Scripts

### Python Deploy Script

```bash
# Full deploy to production with build number 42
python3 scripts/deploy.py --env production --tag 42

# Deploy to staging, skip Docker build (use existing image)
python3 scripts/deploy.py --env staging --tag latest --skip-build

# Preview commands without executing
python3 scripts/deploy.py --env production --tag 42 --dry-run

# Rollback production to previous Helm revision
python3 scripts/deploy.py --env production --rollback
```

### Shell Monitor Script

```bash
chmod +x scripts/monitor.sh

./scripts/monitor.sh status     # Pod/Deployment/HPA status
./scripts/monitor.sh logs       # Tail logs from all pods
./scripts/monitor.sh health     # HTTP health endpoint check
./scripts/monitor.sh describe   # Full kubectl describe
./scripts/monitor.sh top        # CPU/Memory usage per pod
./scripts/monitor.sh events     # Recent Kubernetes events
```

---

## Monitoring & Debugging

```bash
# View pod logs
kubectl logs -n production -l app=devops-app --follow

# Get pod details
kubectl describe pod -n production -l app=devops-app

# Execute into a running container
kubectl exec -it -n production <pod-name> -- /bin/sh

# Check HPA scaling activity
kubectl get hpa -n production -w

# View rollout history
kubectl rollout history deployment/devops-app -n production

# Manually rollback
kubectl rollout undo deployment/devops-app -n production
```

---

## Key Concepts Demonstrated

| Concept | Implementation |
|---|---|
| **CI/CD Automation** | Jenkins declarative pipeline triggered by GitHub push |
| **Containerization** | Multi-stage Docker build with non-root user |
| **Container Orchestration** | Kubernetes Deployments, Services, Ingress |
| **High Availability** | 3 replicas + pod anti-affinity across nodes |
| **Auto-scaling** | HorizontalPodAutoscaler (CPU + Memory) |
| **Zero-downtime Deploys** | Rolling update strategy |
| **Infrastructure as Code** | Terraform modules for EKS + VPC |
| **Configuration Management** | Helm charts with parameterized values |
| **Security** | Non-root containers, secrets management, Trivy scanning |
| **Observability** | Health/readiness probes, structured logs, Prometheus annotations |
| **Automation** | Python + Shell scripts for deploy, monitor, rollback |
| **Graceful Shutdown** | SIGTERM handling for clean Kubernetes pod termination |

---

*BTech CSE Final Year Project — Demonstrating end-to-end DevOps engineering practices used in production environments.*
# devops-pipeline-project
