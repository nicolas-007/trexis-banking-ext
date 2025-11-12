/* Minimal remote server. Serves a remote under /remotes/<name> basePath and exposes remoteEntry.json */
const express = require('express');
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 3000;
const DIST_DIR = process.env.DIST_DIR || path.join(__dirname, '../../dist/apps/payments');
const BASE_PATH = process.env.BASE_PATH || '/remotes/payments';

const app = express();

// Serve static assets from both possible Angular output locations
app.use(BASE_PATH, express.static(DIST_DIR, { index: false }));
app.use(BASE_PATH, express.static(path.join(DIST_DIR, 'browser'), { index: false }));

// Ensure remoteEntry.json is directly available under the base path
app.get(`${BASE_PATH}/remoteEntry.json`, (req, res) => {
  const candidates = [
    path.join(DIST_DIR, 'remoteEntry.json'),
    path.join(DIST_DIR, 'browser', 'remoteEntry.json'),
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) {
    return res.status(404).json({ error: 'remoteEntry.json not found' });
  }
  res.type('application/json');
  return res.sendFile(found);
});

// Backward-compat: also serve remoteEntry.js (same content) if host expects .js
app.get(`${BASE_PATH}/remoteEntry.js`, (req, res) => {
  const candidates = [
    path.join(DIST_DIR, 'remoteEntry.json'),
    path.join(DIST_DIR, 'browser', 'remoteEntry.json'),
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) {
    return res.status(404).json({ error: 'remoteEntry.json not found' });
  }
  res.type('application/json');
  return res.sendFile(found);
});

app.get(`${BASE_PATH}/health`, (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Remote server listening on :${PORT} (serving ${DIST_DIR} at ${BASE_PATH})`);
});


