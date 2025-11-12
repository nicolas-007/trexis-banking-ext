/* Minimal host server for Docker test/integration. Serves host dist and proxies remotes via relative paths. */
const express = require('express');
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');

const PORT = process.env.PORT || 8080;
const DIST_DIR = process.env.DIST_DIR || path.join(__dirname, '../../dist/apps/small-business-banking');

// Map relative prefixes to remote service URLs inside docker network
// Customize as needed per your stack
const REMOTE_PROXY = {
  '/remotes/payments': process.env.REMOTE_PAYMENTS_URL || 'http://payments-remote:3000',
  '/remotes/accounts': process.env.REMOTE_ACCOUNTS_URL || 'http://accounts-remote:3000',
  '/remotes/header': process.env.REMOTE_HEADER_URL || 'http://header-remote:3000',
  '/remotes/sidebar': process.env.REMOTE_SIDEBAR_URL || 'http://sidebar-remote:3000',
};

const app = express();

// Proxy each remote path to its container
Object.entries(REMOTE_PROXY).forEach(([prefix, target]) => {
  app.use(prefix, createProxyMiddleware({
    target,
    changeOrigin: true,
    ws: true,
    pathRewrite: (p) => p.replace(prefix, ''),
  }));
});

// Serve host static files
app.use(express.static(path.join(DIST_DIR, 'browser')));

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(DIST_DIR, 'browser', 'index.html'));
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Host server listening on :${PORT} (serving ${DIST_DIR})`);
});


