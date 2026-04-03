import React from 'react';

const STAGES = [
  { id: 1, name: 'Checkout',       icon: '⬇', tech: 'Git',       status: 'done' },
  { id: 2, name: 'Install Deps',   icon: '📦', tech: 'npm ci',    status: 'done' },
  { id: 3, name: 'Lint',           icon: '🔍', tech: 'ESLint',    status: 'done' },
  { id: 4, name: 'Unit Tests',     icon: '🧪', tech: 'Jest',      status: 'done' },
  { id: 5, name: 'Docker Build',   icon: '🐳', tech: 'Docker',    status: 'done' },
  { id: 6, name: 'Sec Scan',       icon: '🔒', tech: 'Trivy',     status: 'done' },
  { id: 7, name: 'Push Image',     icon: '🚀', tech: 'DockerHub', status: 'done' },
  { id: 8, name: 'Helm Deploy',    icon: '⛵', tech: 'Helm',      status: 'done' },
  { id: 9, name: 'Verify',         icon: '✅', tech: 'kubectl',   status: 'done' },
];

const statusColor = {
  done:    'var(--accent)',
  running: 'var(--warn)',
  failed:  'var(--danger)',
  pending: 'var(--text3)',
};

export default function PipelineStages() {
  return (
    <div style={{ marginBottom: '32px' }}>
      <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>
        CI/CD Pipeline — Jenkins (9 stages)
      </div>

      {/* Stage row */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 0,
        overflowX: 'auto', paddingBottom: '8px',
      }}>
        {STAGES.map((stage, i) => (
          <React.Fragment key={stage.id}>
            {/* Stage box */}
            <div
              className="animate-up"
              style={{
                animationDelay: `${i * 60}ms`,
                flexShrink: 0,
                background: 'var(--bg2)',
                border: `1px solid ${stage.status === 'done' ? 'rgba(0,255,136,0.2)' : 'var(--border)'}`,
                borderRadius: '6px',
                padding: '10px 12px',
                textAlign: 'center',
                minWidth: '86px',
                position: 'relative',
              }}
            >
              {/* Status line at top */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: statusColor[stage.status], borderRadius: '6px 6px 0 0' }} />
              <div style={{ fontSize: '16px', marginBottom: '4px' }}>{stage.icon}</div>
              <div style={{ fontSize: '10px', fontWeight: '500', color: 'var(--text)', lineHeight: 1.2 }}>{stage.name}</div>
              <div style={{ fontSize: '9px', color: 'var(--text3)', marginTop: '3px' }}>{stage.tech}</div>
            </div>

            {/* Arrow connector */}
            {i < STAGES.length - 1 && (
              <div style={{ flexShrink: 0, color: 'var(--text3)', fontSize: '12px', padding: '0 4px' }}>›</div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
