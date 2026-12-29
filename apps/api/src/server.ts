import { app } from './app.js';
import { env } from './config/env.js';
import { pool } from './db/pool.js';

const PORT = env.PORT;

const server = app.listen(PORT, () => {
  console.log(`[mytodo-api] Server running on http://localhost:${PORT}`);
  console.log(`[mytodo-api] Environment: ${env.NODE_ENV}`);
});

function gracefulShutdown(signal: string): void {
  console.log(`\n[mytodo-api] ${signal} received. Shutting down gracefully...`);

  server.close(async () => {
    console.log('[mytodo-api] HTTP server closed.');
    await pool.end();
    console.log('[mytodo-api] Database pool closed.');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('[mytodo-api] Forced shutdown after timeout.');
    process.exit(1);
  }, 10_000);
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
