import React, { useState } from 'react';

const STEPS = [
  {
    num: '01',
    icon: '💻',
    title: 'Write Code',
    color: '#aa88ff',
    desc: 'Developer writes Node.js application code on their laptop and pushes it to GitHub.',
    detail: 'The app is a REST API built with Express.js. It exposes /health and /ready endpoints that Kubernetes uses to check if the app is alive and ready for traffic.',
  },
  {
    num: '02',
    icon: '⚙️',
    title: 'Jenkins Runs Tests',
    color: '#d33833',
    desc: 'GitHub notifies Jenkins automatically. Jenkins runs 9 checks — lint, tests, security scan.',
    detail: 'If any check fails (e.g. a broken test), the pipeline stops immediately. Bad code NEVER reaches production. This is the safety net.',
  },
  {
    num: '03',
    icon: '🐳',
    title: 'Docker Packages App',
    color: '#0088ff',
    desc: 'Jenkins builds a Docker image — the app + all its dependencies in one sealed container.',
    detail: 'The Docker image runs identically on any machine. No more "works on my machine" problem. The image is tagged with the build number so we can roll back to any version.',
  },
  {
    num: '04',
    icon: '☸️',
    title: 'Kubernetes Runs It',
    color: '#326ce5',
    desc: '3 copies of the app run simultaneously. If one crashes, the others keep serving users.',
    detail: 'Kubernetes auto-restarts crashed pods, auto-scales from 3 to 10 copies under heavy load, and does zero-downtime rolling updates when new versions are deployed.',
  },
  {
    num: '05',
    icon: '⛵',
    title: 'Helm Manages Deploys',
    color: '#0f9689',
    desc: 'Helm tracks every deployment like Git tracks code. Roll back to any previous version instantly.',
    detail: 'Instead of editing Kubernetes YAML files manually, Helm uses templates. Jenkins just says helm upgrade --set image.tag=42 and the whole cluster updates.',
  },
  {
    num: '06',
    icon: '🏗️',
    title: 'Terraform Builds Cloud',
    color: '#7b42bc',
    desc: 'The entire AWS infrastructure is defined as code. Recreate everything with one command.',
    detail: 'VPC, subnets, EKS Kubernetes cluster, IAM roles — all provisioned automatically. If the cloud environment is deleted, terraform apply rebuilds it identically in 20 minutes.',
  },
];

const METRICS = [
  { val: '9',    label: 'Pipeline Stages',    sub: 'fully automated' },
  { val: '3',    label: 'K8s Replicas',       sub: 'always running'  },
  { val: '100%', label: 'Test Coverage',      sub: 'all routes tested' },
  { val: '0',    label: 'Manual Steps',       sub: 'push → production' },
];

export default function LandingPage() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div>
      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '40px 0 48px', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
        <div style={{ fontSize: '10px', color: 'var(--accent)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '16px' }}>
          BTech CSE Final Year Project
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 6vw, 56px)',
          fontWeight: '800', color: 'var(--text)', lineHeight: 1.05,
          letterSpacing: '-0.025em', marginBottom: '20px',
        }}>
          End-to-End<br />
          <span style={{ color: 'var(--accent)' }}>DevOps CI/CD</span><br />
          Pipeline
        </h1>
        <p style={{
          fontSize: '15px', color: 'var(--text2)', maxWidth: '500px',
          margin: '0 auto 32px', lineHeight: 1.7,
        }}>
          A production-grade pipeline that takes code from a developer's laptop
          to a live Kubernetes cluster on AWS — fully automated, zero manual steps.
        </p>

        {/* Tech chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
          {['Node.js', 'Docker', 'Jenkins', 'Kubernetes', 'Helm', 'Terraform', 'React', 'AWS EKS'].map(t => (
            <span key={t} style={{
              fontSize: '11px', padding: '5px 12px', borderRadius: '20px',
              border: '1px solid var(--border2)', color: 'var(--text2)',
              background: 'var(--bg2)',
            }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '48px' }}>
        {METRICS.map((m, i) => (
          <div key={m.label} className="animate-up" style={{
            animationDelay: `${i * 60}ms`,
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: '10px', padding: '20px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: '800', color: 'var(--accent)', lineHeight: 1 }}>
              {m.val}
            </div>
            <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text)', margin: '8px 0 4px' }}>{m.label}</div>
            <div style={{ fontSize: '10px', color: 'var(--text3)' }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* How it works — interactive steps */}
      <div style={{ marginBottom: '48px' }}>
        <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '20px' }}>
          How it works — click each step
        </div>

        {/* Step selector */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {STEPS.map((s, i) => (
            <button
              key={s.num}
              onClick={() => setActiveStep(i)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '8px 14px', borderRadius: '8px', cursor: 'pointer',
                border: `1px solid ${activeStep === i ? s.color : 'var(--border)'}`,
                background: activeStep === i ? `${s.color}15` : 'var(--bg2)',
                color: activeStep === i ? s.color : 'var(--text3)',
                fontSize: '11px', fontWeight: '500', fontFamily: 'var(--font-mono)',
                transition: 'all .15s',
              }}
            >
              <span style={{ fontSize: '14px' }}>{s.icon}</span>
              {s.title}
            </button>
          ))}
        </div>

        {/* Active step detail */}
        <div style={{
          background: 'var(--bg2)',
          border: `1px solid ${STEPS[activeStep].color}40`,
          borderLeft: `3px solid ${STEPS[activeStep].color}`,
          borderRadius: '10px', padding: '24px 28px',
          transition: 'border-color .2s',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
            <span style={{ fontSize: '32px' }}>{STEPS[activeStep].icon}</span>
            <div>
              <div style={{ fontSize: '9px', color: STEPS[activeStep].color, letterSpacing: '0.12em', marginBottom: '4px' }}>
                STEP {STEPS[activeStep].num}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '700', color: 'var(--text)' }}>
                {STEPS[activeStep].title}
              </div>
            </div>
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text)', marginBottom: '12px', lineHeight: 1.6 }}>
            {STEPS[activeStep].desc}
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: 1.7, borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
            {STEPS[activeStep].detail}
          </p>
        </div>
      </div>

      {/* Simple analogy section */}
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: '10px', padding: '28px', marginBottom: '48px',
      }}>
        <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>
          Simple Analogy
        </div>
        <p style={{ fontSize: '16px', color: 'var(--text)', lineHeight: 1.8, fontStyle: 'italic', borderLeft: '3px solid var(--accent)', paddingLeft: '20px' }}>
          "Think of it like a car factory assembly line. A worker (developer) designs a part (writes code).
          The moment it's placed on the belt, robots automatically test it, paint it, and install it into the car —
          without any human touching it again. If a part fails quality control, the line stops before the defective
          part reaches the customer."
        </p>
      </div>

      {/* File structure */}
      <div>
        <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>
          Project Structure
        </div>
        <div style={{
          background: 'var(--bg)', border: '1px solid var(--border)',
          borderRadius: '8px', padding: '20px 22px',
          fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '2',
        }}>
          {[
            { text: 'devops-pipeline-project/',     color: 'var(--text)',  indent: 0 },
            { text: '├── app/                    # Node.js Express backend', color: 'var(--text2)', indent: 0 },
            { text: '├── frontend/               # React + Vite dashboard', color: 'var(--accent)', indent: 0 },
            { text: '├── docker/                 # Dockerfile + Compose',   color: 'var(--text2)', indent: 0 },
            { text: '├── jenkins/Jenkinsfile      # 9-stage CI/CD pipeline', color: 'var(--warn)',  indent: 0 },
            { text: '├── kubernetes/manifests/    # K8s Deployment, Service, HPA', color: 'var(--text2)', indent: 0 },
            { text: '├── kubernetes/helm/         # Helm chart + templates', color: 'var(--text2)', indent: 0 },
            { text: '├── terraform/              # AWS EKS + VPC (IaC)',    color: '#7b42bc',      indent: 0 },
            { text: '└── scripts/                # Python + Shell automation', color: 'var(--text2)', indent: 0 },
          ].map((l, i) => (
            <div key={i} style={{ color: l.color, paddingLeft: `${l.indent * 16}px` }}>{l.text}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
