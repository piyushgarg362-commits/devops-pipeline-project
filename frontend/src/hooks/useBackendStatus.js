import { useState, useEffect, useCallback } from 'react';

/**
 * useBackendStatus
 * Polls the Node.js backend every 10 seconds.
 * Returns live health + app info data.
 */
export function useBackendStatus(intervalMs = 10000) {
  const [health, setHealth]     = useState(null);
  const [appInfo, setAppInfo]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [lastFetch, setLastFetch] = useState(null);

  const fetchAll = useCallback(async () => {
    try {
      const [healthRes, infoRes] = await Promise.all([
        fetch('/health'),
        fetch('/api/info'),
      ]);

      if (!healthRes.ok || !infoRes.ok) throw new Error('Backend returned error');

      const healthData = await healthRes.json();
      const infoData   = await infoRes.json();

      setHealth(healthData);
      setAppInfo(infoData);
      setError(null);
      setLastFetch(new Date());
    } catch (err) {
      setError(err.message || 'Cannot connect to backend');
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Poll every intervalMs
  useEffect(() => {
    const id = setInterval(fetchAll, intervalMs);
    return () => clearInterval(id);
  }, [fetchAll, intervalMs]);

  return { health, appInfo, loading, error, lastFetch, refresh: fetchAll };
}
