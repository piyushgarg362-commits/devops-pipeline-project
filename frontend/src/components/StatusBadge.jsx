import React from 'react';

const styles = {
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '500',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    border: '1px solid',
  },
  dot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
  },
};

const variants = {
  healthy: {
    color: 'var(--accent)',
    borderColor: 'rgba(0,255,136,0.3)',
    background: 'rgba(0,255,136,0.08)',
    dotColor: 'var(--accent)',
    pulse: true,
  },
  error: {
    color: 'var(--danger)',
    borderColor: 'rgba(255,68,85,0.3)',
    background: 'rgba(255,68,85,0.08)',
    dotColor: 'var(--danger)',
    pulse: false,
  },
  warning: {
    color: 'var(--warn)',
    borderColor: 'rgba(255,170,0,0.3)',
    background: 'rgba(255,170,0,0.08)',
    dotColor: 'var(--warn)',
    pulse: false,
  },
  offline: {
    color: 'var(--text3)',
    borderColor: 'var(--border)',
    background: 'transparent',
    dotColor: 'var(--text3)',
    pulse: false,
  },
};

export default function StatusBadge({ status = 'offline', label }) {
  const v = variants[status] || variants.offline;
  return (
    <span style={{ ...styles.badge, color: v.color, borderColor: v.borderColor, background: v.background }}>
      <span
        style={{
          ...styles.dot,
          background: v.dotColor,
          animation: v.pulse ? 'pulse-dot 1.5s ease-in-out infinite' : 'none',
        }}
      />
      {label || status}
    </span>
  );
}
