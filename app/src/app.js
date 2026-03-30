const express = require('express');
const os = require('os');

const app = express();
app.use(express.json());

// Health check endpoint (used by Kubernetes liveness/readiness probes)
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    hostname: os.hostname(),
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Readiness check endpoint
app.get('/ready', (req, res) => {
  res.status(200).json({ status: 'ready' });
});

// Main API endpoint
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

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to DevOps CI/CD Pipeline Demo!',
    endpoints: ['/health', '/ready', '/api/info'],
  });
});

module.exports = app;
