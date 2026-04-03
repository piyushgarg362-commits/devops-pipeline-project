import React from 'react';

export default function MetricCard({ label, value, sub, accent = false, delay = 0 }) {
  return (
    <div
      className="animate-up"
      style={{
        animationDelay: `${delay}ms`,
        background: 'var(--bg2)',
        border: `1px solid ${accent ? 'rgba(0,255,136,0.25)' : 'var(--border)'}`,
        borderRadius: '8px',
        padding: '20px 22px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top accent line */}
      {accent && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '2px', background: 'var(--accent)',
        }} />
      )}

      <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>
        {label}
      </div>
      <div style={{ fontSize: '26px', fontFamily: 'var(--font-display)', fontWeight: '700', color: accent ? 'var(--accent)' : 'var(--text)', lineHeight: 1 }}>
        {value ?? '—'}
      </div>
      {sub && (
        <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
          {sub}
        </div>
      )}
    </div>
  );
}
