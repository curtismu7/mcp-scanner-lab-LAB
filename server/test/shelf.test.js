import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../src/app.js';
import { createHealth } from '../src/health.js';
import { installNetguard } from '../src/netguard.js';

installNetguard();

// GET /api/shelf feeds the header's Shelf link (shared/shelf-link-server): SHELF_URL, trailing slash trimmed; null when unset.
const shelf = async (env) => {
  const health = createHealth({ intervalMs: 3_600_000 });
  await health.ready;
  const server = createApp({ health, env }).app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  try {
    const r = await fetch(`http://127.0.0.1:${server.address().port}/api/shelf`);
    return { status: r.status, cache: r.headers.get('cache-control'), body: await r.json() };
  } finally { server.close(); health.stop(); }
};

test('GET /api/shelf answers the Demo Shelf URL from SHELF_URL', async () => {
  const r = await shelf({ SHELF_URL: 'https://shelf.example:8443/demo-shelf/' });
  assert.equal(r.status, 200);
  assert.equal(r.cache, 'no-store');
  assert.deepEqual(r.body, { shelfUrl: 'https://shelf.example:8443/demo-shelf' });
});

test('GET /api/shelf answers null when SHELF_URL is unset', async () => {
  const r = await shelf({});
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { shelfUrl: null });
});
