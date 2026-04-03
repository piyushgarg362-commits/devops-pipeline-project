import React, { useState } from 'react';
import LiveStatus from './components/LiveStatus.jsx';
import PipelineStages from './components/PipelineStages.jsx';
import TechStack from './components/TechStack.jsx';
import DeploymentHistory from './components/DeploymentHistory.jsx';
import LandingPage from './components/LandingPage.jsx';

const NAV = [
  { id: 'Landing',    label: 'About'      },
  { id: 'Dashboard',  label: 'Dashboard'  },
  { id: 'Pipeline',   label: 'Pipeline'   },
  { id: 'Deployments',label: 'Deploys'    },
  { id: 'Stack',      label: 'Stack'      },
];

const ARCH_ITEMS = [
  { label: 'Developer', icon: '💻', desc: 'git push to GitHub', color: '#aa88ff' },
  { label: 'GitHub',    icon: '🐙', desc: 'webhook trigger',    color: '#e8e8f0' },
  { label: 'Jenkins',   icon: '⚙️', desc: '9-stage pipeline',   color: '#d33833' },
  { label: 'Docker Hub',icon: '🐳', desc: 'image registry',     color: '#0088ff' },
  { label: 'Kubernetes',icon: '☸️', desc: '3 pods, HPA, rolling',color: '#326ce5' },
  { label: 'Terraform', icon: '🏗️', desc: 'AWS EKS + VPC',      color: '#7b42bc' },
];

function MetricCard({ label, value, sub, delay = 0 }) {
  return (
    <div className="animate-up" style={{
      animationDelay: `${delay}ms`,
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: '8px', padding: '18px 20px',
    }}>
      <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</div>
      <div style={{ fontSize: '24px', fontFamily: 'var(--font-display)', fontWeight: '700', color: 'var(--text)', lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>{sub}</div>}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('Landing');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* ── Header ─────────────────────────────────────────── */}
      <header style={{
        background: 'rgba(10,10,15,0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        padding: '0 24px',
        position: 'sticky', top: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', height: '56px', gap: '24px',
      }}>
        {/* Logo */}
        <div
          onClick={() => setActiveTab('Landing')}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0, cursor: 'pointer' }}
        >
          <div style={{
            width: '28px', height: '28px', borderRadius: '6px',
            background: 'var(--accent)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '14px',
          }}>⚡</div>
          <div>
            <div style={{ fontSize: '13px', fontFamily: 'var(--font-display)', fontWeight: '700', color: 'var(--text)', letterSpacing: '-0.01em' }}>
              DevOps Pipeline
            </div>
            <div style={{ fontSize: '9px', color: 'var(--text3)', letterSpacing: '0.1em' }}>BTECH CSE FINAL YEAR</div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ display: 'flex', gap: '2px' }}>
          {NAV.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: activeTab === tab.id ? 'var(--bg3)' : 'none',
                border: activeTab === tab.id ? '1px solid var(--border)' : '1px solid transparent',
                color: activeTab === tab.id ? 'var(--text)' : 'var(--text3)',
                padding: '5px 14px', borderRadius: '6px', cursor: 'pointer',
                fontSize: '11px', fontFamily: 'var(--font-mono)', fontWeight: '500',
                letterSpacing: '0.06em', transition: 'all .15s',
              }}
            >
              {tab.label.toUpperCase()}
            </button>
          ))}
        </nav>

        {/* Live dot */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', animation: 'pulse-dot 1.5s ease-in-out infinite' }} />
          <span style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.08em' }}>LIVE</span>
        </div>
      </header>

      {/* ── Main ───────────────────────────────────────────── */}
      <main style={{ flex: 1, maxWidth: '1100px', width: '100%', margin: '0 auto', padding: '32px 24px' }}>

        {/* ─── ABOUT / LANDING ─────────────────────────────── */}
        {activeTab === 'Landing' && (
          <div className="animate-fade">
            <LandingPage />
          </div>
        )}

        {/* ─── DASHBOARD ───────────────────────────────────── */}
        {activeTab === 'Dashboard' && (
          <div className="animate-fade">
            <div style={{ marginBottom: '36px' }}>
              <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>
                Live Dashboard
              </div>
              <h1 style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 5vw, 42px)',
                fontWeight: '800', color: 'var(--text)', lineHeight: 1.1,
                letterSpacing: '-0.02em', marginBottom: '10px',
              }}>
                System <span style={{ color: 'var(--accent)' }}>Overview</span>
              </h1>
              <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: 1.6 }}>
                Live data fetched from your Node.js backend every 10 seconds.
              </p>
            </div>

            {/* Live backend status */}
            <section style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: '10px', padding: '24px', marginBottom: '20px',
            }}>
              <LiveStatus />
            </section>

            {/* Quick stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '20px' }}>
              {[
                { label: 'K8s Replicas',     value: '3',    sub: 'always running'     },
                { label: 'Pipeline Stages',  value: '9',    sub: 'fully automated'    },
                { label: 'Test Coverage',    value: '100%', sub: 'all endpoints'      },
                { label: 'Infra Resources',  value: '12+',  sub: 'via Terraform'      },
              ].map((s, i) => (
                <MetricCard key={s.label} {...s} delay={i * 60} />
              ))}
            </div>

            {/* Pipeline stages */}
            <section style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: '10px', padding: '24px', marginBottom: '20px',
            }}>
              <PipelineStages />
            </section>

            {/* Architecture flow */}
            <section style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: '10px', padding: '24px', overflowX: 'auto',
            }}>
              <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Architecture Flow
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 0, minWidth: 'fit-content' }}>
                {ARCH_ITEMS.map((item, i) => (
                  <React.Fragment key={item.label}>
                    <div style={{
                      background: 'var(--bg3)', border: '1px solid var(--border)',
                      borderRadius: '8px', padding: '14px 12px', textAlign: 'center',
                      width: '100px', position: 'relative', flexShrink: 0,
                    }}>
                      <div style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: '2px', background: item.color, borderRadius: '2px' }} />
                      <div style={{ fontSize: '22px', marginBottom: '5px' }}>{item.icon}</div>
                      <div style={{ fontSize: '10px', fontWeight: '500', color: 'var(--text)', marginBottom: '3px' }}>{item.label}</div>
                      <div style={{ fontSize: '9px', color: 'var(--text3)', lineHeight: 1.3 }}>{item.desc}</div>
                    </div>
                    {i < ARCH_ITEMS.length - 1 && (
                      <div style={{ padding: '0 6px', flexShrink: 0 }}>
                        <div style={{ fontSize: '16px', color: 'var(--accent)' }}>›</div>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ─── PIPELINE TAB ────────────────────────────────── */}
        {activeTab === 'Pipeline' && (
          <div className="animate-fade">
            <div style={{ marginBottom: '32px' }}>
              <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>Jenkins CI/CD</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>
                Pipeline <span style={{ color: 'var(--accent)' }}>Stages</span>
              </h2>
              <p style={{ color: 'var(--text2)', fontSize: '13px' }}>
                Every git push to main triggers this 9-stage Jenkins pipeline automatically.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { stage: '01', name: 'Checkout',         icon: '⬇', desc: 'Jenkins clones latest code from GitHub via webhook trigger.', tech: 'Git', time: '~2s', color: '#aa88ff' },
                { stage: '02', name: 'Install Deps',     icon: '📦', desc: 'npm ci installs exact dependency versions from package-lock.json — reproducible every time.', tech: 'npm ci', time: '~15s', color: '#aa88ff' },
                { stage: '03', name: 'Lint',             icon: '🔍', desc: 'ESLint checks code quality and catches syntax errors before they reach production.', tech: 'ESLint', time: '~5s', color: '#0088ff' },
                { stage: '04', name: 'Unit Tests',       icon: '🧪', desc: 'Jest runs all tests with coverage. Pipeline stops immediately if any test fails.', tech: 'Jest + Supertest', time: '~10s', color: '#0088ff' },
                { stage: '05', name: 'Docker Build',     icon: '🐳', desc: 'Multi-stage Docker build creates a lean production image tagged with the build number.', tech: 'Docker', time: '~60s', color: '#0088ff' },
                { stage: '06', name: 'Security Scan',    icon: '🔒', desc: 'Trivy scans the Docker image for known CVE vulnerabilities before it can be pushed.', tech: 'Trivy', time: '~30s', color: '#ffaa00' },
                { stage: '07', name: 'Push to Registry', icon: '🚀', desc: 'Pushes image to Docker Hub tagged as devops-app:BUILD_NUMBER and :latest.', tech: 'Docker Hub', time: '~45s', color: '#00ff88' },
                { stage: '08', name: 'Helm Deploy',      icon: '⛵', desc: 'helm upgrade --install deploys to Kubernetes. --wait blocks until all pods are healthy.', tech: 'Helm 3', time: '~90s', color: '#00ff88' },
                { stage: '09', name: 'Verify',           icon: '✅', desc: 'kubectl rollout status confirms zero-downtime rolling update completed successfully.', tech: 'kubectl', time: '~10s', color: '#00ff88' },
              ].map((s, i) => (
                <div key={s.stage} className="animate-up" style={{
                  animationDelay: `${i * 50}ms`,
                  background: 'var(--bg2)', border: '1px solid var(--border)',
                  borderRadius: '8px', padding: '16px 20px',
                  display: 'flex', alignItems: 'flex-start', gap: '16px',
                  borderLeft: `3px solid ${s.color}`,
                }}>
                  <div style={{ fontSize: '22px', flexShrink: 0, marginTop: '2px' }}>{s.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '9px', color: s.color, letterSpacing: '0.1em' }}>STAGE {s.stage}</span>
                      <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text)' }}>{s.name}</span>
                      <span style={{ fontSize: '10px', color: 'var(--text3)', background: 'var(--bg3)', padding: '2px 8px', borderRadius: '4px' }}>{s.tech}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text2)', lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text3)', flexShrink: 0 }}>{s.time}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── DEPLOYMENTS TAB ─────────────────────────────── */}
        {activeTab === 'Deployments' && (
          <div className="animate-fade">
            <div style={{ marginBottom: '32px' }}>
              <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>Jenkins Build History</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>
                Deployment <span style={{ color: 'var(--accent)' }}>History</span>
              </h2>
              <p style={{ color: 'var(--text2)', fontSize: '13px' }}>
                Click any deployment to see stage breakdown and live logs. Notice how build-007 was automatically blocked before reaching production.
              </p>
            </div>
            <DeploymentHistory />
          </div>
        )}

        {/* ─── STACK TAB ───────────────────────────────────── */}
        {activeTab === 'Stack' && (
          <div className="animate-fade">
            <div style={{ marginBottom: '32px' }}>
              <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>Technologies Used</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>
                Tech <span style={{ color: 'var(--accent)' }}>Stack</span>
              </h2>
              <p style={{ color: 'var(--text2)', fontSize: '13px' }}>Every tool in this project and what it does.</p>
            </div>
            <section style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: '10px', padding: '24px',
            }}>
              <TechStack />
            </section>
          </div>
        )}

      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '16px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px',
      }}>
        <span style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.08em' }}>
          DEVOPS CI/CD PIPELINE — BTECH CSE FINAL YEAR PROJECT
        </span>
        <span style={{ fontSize: '10px', color: 'var(--text3)' }}>
          Node.js · Docker · Jenkins · Kubernetes · Helm · Terraform
        </span>
      </footer>
    </div>
  );
}
