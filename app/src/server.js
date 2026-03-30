const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`[${new Date().toISOString()}] Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown for Kubernetes SIGTERM
process.on('SIGTERM', () => {
  console.log('[SIGTERM] Received. Graceful shutdown initiated...');
  server.close(() => {
    console.log('[SIGTERM] HTTP server closed. Exiting process.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('[SIGINT] Received. Shutting down...');
  server.close(() => process.exit(0));
});
