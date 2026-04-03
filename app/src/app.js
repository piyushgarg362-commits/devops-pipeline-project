const express = require('express');
const os = require('os');
const path = require('path');

const app = express();
app.use(express.json());

// ── CORS — allow frontend dev server (port 5173) ──────────────
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// ── API Routes ────────────────────────────────────────────────

// Health check endpoint (used by Kubernetes liveness probe)
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    hostname: os.hostname(),
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Readiness check endpoint (used by Kubernetes readiness probe)
app.get('/ready', (req, res) => {
  res.status(200).json({ status: 'ready' });
});

// App info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    app: 'DevOps CI/CD Demo App',
    version: process.env.APP_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    hostname: os.hostname(),
    platform: os.platform(),
    nodeVersion: process.version,
  });
});

// ── Serve React frontend in production ───────────────────────
// When NODE_ENV=production, serve the built React files from frontend/dist
if (process.env.NODE_ENV === 'production') {
  const frontendPath = path.join(__dirname, '../../frontend/dist');
  app.use(express.static(frontendPath));

  // All non-API routes → serve React's index.html (client-side routing)
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
} else {
  // Development: just show JSON at root
  app.get('/', (req, res) => {
    res.json({
      message: 'Welcome to DevOps CI/CD Pipeline Demo!',
      endpoints: ['/health', '/ready', '/api/info'],
      frontend: 'Run frontend separately: cd frontend && npm run dev',
    });
  });
}

module.exports = app;