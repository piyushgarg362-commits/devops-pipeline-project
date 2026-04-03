import React from 'react';

const TECH = [
  { name: 'Node.js',    role: 'Backend runtime',         color: '#68a063' },
  { name: 'Express',    role: 'Web framework',            color: '#68a063' },
  { name: 'Docker',     role: 'Containerization',         color: '#0088ff' },
  { name: 'Kubernetes', role: 'Orchestration',            color: '#326ce5' },
  { name: 'Helm',       role: 'K8s package manager',      color: '#0f1689' },
  { name: 'Jenkins',    role: 'CI/CD automation',         color: '#d33833' },
  { name: 'Terraform',  role: 'Infrastructure as Code',   color: '#7b42bc' },
  { name: 'React',      role: 'Frontend framework',       color: '#61dafb' },
  { name: 'Vite',       role: 'Frontend build tool',      color: '#646cff' },
  { name: 'Jest',       role: 'Unit testing',             color: '#c21325' },
  { name: 'Nginx',      role: 'Reverse proxy',            color: '#009639' },
  { name: 'AWS EKS',    role: 'Cloud Kubernetes',         color: '#ff9900' },
];

export default function TechStack() {
  return (
    <div>
      <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>
        Technology Stack
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {TECH.map((t, i) => (
          <div
            key={t.name}
            className="animate-up"
            style={{
              animationDelay: `${i * 40}ms`,
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'var(--bg2)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '8px 12px',
            }}
          >
            {/* Color dot */}
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: t.color, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text)', lineHeight: 1 }}>{t.name}</div>
              <div style={{ fontSize: '10px', color: 'var(--text3)', marginTop: '2px' }}>{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
