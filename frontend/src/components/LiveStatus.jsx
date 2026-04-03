import React from 'react';
import { useBackendStatus } from '../hooks/useBackendStatus.js';
import StatusBadge from './StatusBadge.jsx';
import MetricCard from './MetricCard.jsx';

function formatUptime(seconds) {
  if (!seconds && seconds !== 0) return '—';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function formatTime(date) {
  if (!date) return '—';
  return date.toLocaleTimeString();
}

export default function LiveStatus() {
  const { health, appInfo, loading, error, lastFetch, refresh } = useBackendStatus(10000);

  const status = error ? 'error' : loading ? 'offline' : 'healthy';

  return (
    <div>
      {/* Section header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <div style={{ fontSize: '10px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Live Backend Status
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text3)' }}>
            Last: {formatTime(lastFetch)}
          </span>
          <button
            onClick={refresh}
            style={{
              background: 'none', border: '1px solid var(--border)',
              color: 'var(--text2)', fontSize: '10px', padding: '3px 10px',
              borderRadius: '4px', cursor: 'pointer', fontFamily: 'var(--font-mono)',
              letterSpacing: '0.06em',
            }}
          >
            REFRESH
          </button>
        </div>
      </div>

      {/* Status badge row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <StatusBadge status={status} label={error ? 'offline' : loading ? 'connecting...' : 'healthy'} />
        {appInfo?.environment && (
          <StatusBadge status="warning" label={appInfo.environment} />
        )}
        {health?.hostname && (
          <span style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
            pod: {health.hostname}
          </span>
        )}
      </div>

      {/* Error state */}
      {error && (
        <div style={{
          background: 'rgba(255,68,85,0.06)', border: '1px solid rgba(255,68,85,0.2)',
          borderRadius: '6px', padding: '14px 16px', marginBottom: '16px',
          fontSize: '12px', color: 'var(--danger)', lineHeight: 1.6,
        }}>
          <strong>Cannot reach backend.</strong> Make sure the Node.js server is running on port 3000.<br />
          <span style={{ color: 'var(--text3)' }}>Run: <code style={{ color: 'var(--text2)' }}>cd app && npm start</code></span>
        </div>
      )}

      {/* Metric cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
        <MetricCard
          label="Status"
          value={health?.status ?? (loading ? '...' : 'offline')}
          sub="liveness probe endpoint"
          accent={health?.status === 'healthy'}
          delay={0}
        />
        <MetricCard
          label="Uptime"
          value={formatUptime(health?.uptime)}
          sub="since last restart"
          delay={60}
        />
        <MetricCard
          label="App Version"
          value={appInfo?.version ?? '—'}
          sub="from APP_VERSION env"
          delay={120}
        />
        <MetricCard
          label="Node.js"
          value={appInfo?.nodeVersion ?? '—'}
          sub="runtime version"
          delay={180}
        />
        <MetricCard
          label="Platform"
          value={appInfo?.platform ?? '—'}
          sub="OS platform"
          delay={240}
        />
        <MetricCard
          label="Environment"
          value={appInfo?.environment ?? '—'}
          sub="NODE_ENV variable"
          delay={300}
        />
      </div>
    </div>
  );
}
