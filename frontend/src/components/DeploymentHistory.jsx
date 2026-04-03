import React, { useState } from 'react';

const DEPLOYMENTS = [
  {
    id: 'build-009',
    tag: 'v1.0.9',
    status: 'success',
    branch: 'main',
    commit: 'a3f92bc',
    message: 'Add readiness probe endpoint',
    time: '2 min ago',
    duration: '3m 42s',
    stages: [
      { name: 'Checkout',      status: 'success', time: '2s'  },
      { name: 'Install Deps',  status: 'success', time: '14s' },
      { name: 'Lint',          status: 'success', time: '4s'  },
      { name: 'Unit Tests',    status: 'success', time: '9s'  },
      { name: 'Docker Build',  status: 'success', time: '58s' },
      { name: 'Sec Scan',      status: 'success', time: '27s' },
      { name: 'Push Image',    status: 'success', time: '41s' },
      { name: 'Helm Deploy',   status: 'success', time: '88s' },
      { name: 'Verify',        status: 'success', time: '9s'  },
    ],
    logs: [
      '[00:00] Checkout: Cloning from github.com/user/devops-pipeline-project',
      '[00:02] Checkout: HEAD at a3f92bc — "Add readiness probe endpoint"',
      '[00:04] Install: Running npm ci...',
      '[00:18] Install: 247 packages installed',
      '[00:22] Lint: Running ESLint on src/...',
      '[00:26] Lint: No issues found ✓',
      '[00:27] Tests: Running Jest with coverage...',
      '[00:36] Tests: 5 tests passed, coverage 100% ✓',
      '[00:37] Docker: Building devops-app:9...',
      '[01:35] Docker: Image built (87.4MB) ✓',
      '[01:36] Trivy: Scanning for CVEs...',
      '[02:03] Trivy: No HIGH/CRITICAL vulnerabilities ✓',
      '[02:04] Push: Pushing to docker.io/devops-app:9...',
      '[02:45] Push: Image pushed ✓',
      '[02:46] Helm: Running helm upgrade --install devops-app...',
      '[04:14] Helm: Release deployed, waiting for pods...',
      '[04:23] Verify: kubectl rollout status — 3/3 pods healthy ✓',
      '[04:24] Pipeline PASSED ✓ Total: 3m 42s',
    ],
  },
  {
    id: 'build-008',
    tag: 'v1.0.8',
    status: 'success',
    branch: 'main',
    commit: 'b7d14ae',
    message: 'Update Helm values — increase memory limits',
    time: '1 hour ago',
    duration: '3m 51s',
    stages: [
      { name: 'Checkout',      status: 'success', time: '2s'  },
      { name: 'Install Deps',  status: 'success', time: '13s' },
      { name: 'Lint',          status: 'success', time: '5s'  },
      { name: 'Unit Tests',    status: 'success', time: '11s' },
      { name: 'Docker Build',  status: 'success', time: '62s' },
      { name: 'Sec Scan',      status: 'success', time: '31s' },
      { name: 'Push Image',    status: 'success', time: '44s' },
      { name: 'Helm Deploy',   status: 'success', time: '94s' },
      { name: 'Verify',        status: 'success', time: '9s'  },
    ],
    logs: [
      '[00:00] Checkout: Cloning from github.com/user/devops-pipeline-project',
      '[00:02] Checkout: HEAD at b7d14ae — "Update Helm values"',
      '[00:04] Install: Running npm ci...',
      '[00:17] Install: 247 packages installed',
      '[00:22] Tests: 5 tests passed ✓',
      '[00:28] Docker: Building devops-app:8...',
      '[01:30] Docker: Image built ✓',
      '[02:01] Trivy: No vulnerabilities found ✓',
      '[02:45] Push: Image pushed ✓',
      '[04:19] Helm: Release deployed successfully ✓',
      '[04:28] Verify: Rollout complete, 3/3 pods healthy ✓',
      '[04:29] Pipeline PASSED ✓',
    ],
  },
  {
    id: 'build-007',
    tag: 'v1.0.7',
    status: 'failed',
    branch: 'main',
    commit: 'c9e28ff',
    message: 'Refactor API routes — broke test',
    time: '3 hours ago',
    duration: '0m 38s',
    stages: [
      { name: 'Checkout',     status: 'success', time: '2s'  },
      { name: 'Install Deps', status: 'success', time: '15s' },
      { name: 'Lint',         status: 'success', time: '4s'  },
      { name: 'Unit Tests',   status: 'failed',  time: '9s'  },
      { name: 'Docker Build', status: 'skipped', time: '—'   },
      { name: 'Sec Scan',     status: 'skipped', time: '—'   },
      { name: 'Push Image',   status: 'skipped', time: '—'   },
      { name: 'Helm Deploy',  status: 'skipped', time: '—'   },
      { name: 'Verify',       status: 'skipped', time: '—'   },
    ],
    logs: [
      '[00:00] Checkout: Cloning from github.com/user/devops-pipeline-project',
      '[00:02] Checkout: HEAD at c9e28ff — "Refactor API routes"',
      '[00:17] Install: 247 packages installed',
      '[00:21] Lint: No issues found ✓',
      '[00:22] Tests: Running Jest...',
      '[00:31] FAIL tests/app.test.js',
      '[00:31]   ● GET /api/info › should return application metadata',
      '[00:31]     Expected: 200, Received: 404',
      '[00:31] Tests: 1 failed, 4 passed ✗',
      '[00:31] Pipeline FAILED at stage: Unit Tests',
      '[00:31] Deployment blocked — code never reached production ✓',
    ],
  },
  {
    id: 'build-006',
    tag: 'v1.0.6',
    status: 'success',
    branch: 'main',
    commit: 'd1a55c3',
    message: 'Add CORS middleware to Express app',
    time: '1 day ago',
    duration: '3m 38s',
    stages: [
      { name: 'Checkout',      status: 'success', time: '2s'  },
      { name: 'Install Deps',  status: 'success', time: '14s' },
      { name: 'Lint',          status: 'success', time: '4s'  },
      { name: 'Unit Tests',    status: 'success', time: '10s' },
      { name: 'Docker Build',  status: 'success', time: '55s' },
      { name: 'Sec Scan',      status: 'success', time: '28s' },
      { name: 'Push Image',    status: 'success', time: '40s' },
      { name: 'Helm Deploy',   status: 'success', time: '85s' },
      { name: 'Verify',        status: 'success', time: '8s'  },
    ],
    logs: [
      '[00:00] Checkout: HEAD at d1a55c3 — "Add CORS middleware"',
      '[00:16] Install: packages installed',
      '[00:26] Tests: 5 tests passed ✓',
      '[04:16] Helm: Deployment successful ✓',
    ],
  },
];

const statusColor = { success: 'var(--accent)', failed: 'var(--danger)', skipped: 'var(--text3)', running: 'var(--warn)' };
const statusBg   = { success: 'rgba(0,255,136,0.08)', failed: 'rgba(255,68,85,0.08)', skipped: 'transparent', running: 'rgba(255,170,0,0.08)' };
const statusBdr  = { success: 'rgba(0,255,136,0.2)',  failed: 'rgba(255,68,85,0.2)',  skipped: 'var(--border)', running: 'rgba(255,170,0,0.2)' };

export default function DeploymentHistory() {
  const [expanded, setExpanded] = useState('build-009');

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {DEPLOYMENTS.map((d, i) => {
          const isOpen = expanded === d.id;
          return (
            <div
              key={d.id}
              className="animate-up"
              style={{
                animationDelay: `${i * 60}ms`,
                background: 'var(--bg2)',
                border: `1px solid ${isOpen ? statusBdr[d.status] : 'var(--border)'}`,
                borderRadius: '8px',
                overflow: 'hidden',
                transition: 'border-color .2s',
              }}
            >
              {/* Row header */}
              <div
                onClick={() => setExpanded(isOpen ? null : d.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  padding: '14px 18px', cursor: 'pointer',
                  flexWrap: 'wrap',
                }}
              >
                {/* Status dot */}
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: statusColor[d.status], flexShrink: 0 }} />

                {/* Build tag */}
                <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text)', minWidth: '60px' }}>{d.tag}</span>

                {/* Commit + message */}
                <div style={{ flex: 1, minWidth: '120px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>{d.commit}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text2)', marginLeft: '10px' }}>{d.message}</span>
                </div>

                {/* Meta */}
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '10px', color: 'var(--text3)' }}>{d.duration}</span>
                  <span style={{ fontSize: '10px', color: 'var(--text3)' }}>{d.time}</span>
                  <span style={{
                    fontSize: '10px', fontWeight: '500', padding: '2px 8px', borderRadius: '4px',
                    color: statusColor[d.status], background: statusBg[d.status], border: `1px solid ${statusBdr[d.status]}`,
                    letterSpacing: '0.06em',
                  }}>
                    {d.status.toUpperCase()}
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text3)' }}>{isOpen ? '▲' : '▼'}</span>
                </div>
              </div>

              {/* Expanded detail */}
              {isOpen && (
                <div style={{ borderTop: '1px solid var(--border)', padding: '16px 18px' }}>
                  {/* Stage pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                    {d.stages.map(st => (
                      <div key={st.name} style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        padding: '5px 10px', borderRadius: '6px',
                        border: `1px solid ${statusBdr[st.status]}`,
                        background: statusBg[st.status],
                      }}>
                        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: statusColor[st.status] }} />
                        <span style={{ fontSize: '10px', color: statusColor[st.status], fontWeight: '500' }}>{st.name}</span>
                        <span style={{ fontSize: '9px', color: 'var(--text3)' }}>{st.time}</span>
                      </div>
                    ))}
                  </div>

                  {/* Log output */}
                  <div style={{
                    background: 'var(--bg)', border: '1px solid var(--border)',
                    borderRadius: '6px', padding: '14px 16px',
                    fontFamily: 'var(--font-mono)', fontSize: '11px',
                    lineHeight: '1.8', maxHeight: '240px', overflowY: 'auto',
                  }}>
                    {d.logs.map((line, li) => {
                      const isErr  = line.includes('FAIL') || line.includes('failed') || line.includes('FAILED');
                      const isOk   = line.includes('✓') || line.includes('PASSED');
                      const isWarn = line.includes('●');
                      const color  = isErr ? 'var(--danger)' : isOk ? 'var(--accent)' : isWarn ? 'var(--warn)' : 'var(--text2)';
                      return (
                        <div key={li} style={{ color }}>
                          {line}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
