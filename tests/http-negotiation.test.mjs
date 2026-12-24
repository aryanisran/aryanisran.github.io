import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close((err) => (err ? reject(err) : resolve(port)));
    });
  });
}

async function waitForServer(baseUrl, timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(baseUrl);
      if (res.ok) return;
    } catch {
      // retry until server listens
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for preview server at ${baseUrl}`);
}

test('vite preview serves negotiated Markdown, HTML, machine files, and 404s', async (t) => {
  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const viteBin = path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');

  const child = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    {
      cwd: ROOT_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );

  t.after(() => {
    if (!child.killed) {
      child.kill('SIGTERM');
    }
  });

  await waitForServer(baseUrl);

  await t.test('GET / negotiates text/markdown and text/html with Vary: Accept', async () => {
    const mdRes = await fetch(`${baseUrl}/`, { headers: { Accept: 'text/markdown' } });
    assert.equal(mdRes.status, 200);
    assert.match(mdRes.headers.get('content-type') || '', /^text\/markdown\b/i);
    assert.match(mdRes.headers.get('vary') || '', /\baccept\b/i);
    const mdBody = await mdRes.text();
    assert.match(mdBody, /^# Aryan bin Mohamed Isran/m);

    const htmlRes = await fetch(`${baseUrl}/`, { headers: { Accept: 'text/html' } });
    assert.equal(htmlRes.status, 200);
    assert.match(htmlRes.headers.get('content-type') || '', /^text\/html\b/i);
    assert.match(htmlRes.headers.get('vary') || '', /\baccept\b/i);
    const htmlBody = await htmlRes.text();
    assert.match(htmlBody, /<div id="root">.*<div class="canvas-container"/);
    assert.match(htmlBody, /<nav class="navbar"/);
    assert.match(htmlBody, /<h1>Aryan bin Mohamed Isran<\/h1>/);
    assert.match(htmlBody, /application\/ld\+json/);
  });

  await t.test('trust anchor routes serve HTML and Markdown', async () => {
    for (const route of ['/rovue/', '/about/', '/contact/', '/privacy/']) {
      const htmlRes = await fetch(`${baseUrl}${route}`, { headers: { Accept: 'text/html' } });
      assert.equal(htmlRes.status, 200, `${route} HTML status`);
      assert.match(htmlRes.headers.get('content-type') || '', /^text\/html\b/i);

      const mdRes = await fetch(`${baseUrl}${route}`, { headers: { Accept: 'text/markdown' } });
      assert.equal(mdRes.status, 200, `${route} Markdown status`);
      assert.match(mdRes.headers.get('content-type') || '', /^text\/markdown\b/i);
      assert.match(mdRes.headers.get('vary') || '', /\baccept\b/i);
      const mdBody = await mdRes.text();
      assert.ok(mdBody.length > 200);
    }
  });

  await t.test('nonexistent path returns HTTP 404 with Markdown or HTML based on Accept', async () => {
    const md404 = await fetch(`${baseUrl}/__ora-404-probe-jk39jqss`, {
      headers: { Accept: 'text/markdown' },
    });
    assert.equal(md404.status, 404);
    assert.match(md404.headers.get('content-type') || '', /^text\/markdown\b/i);
    assert.match(md404.headers.get('vary') || '', /\baccept\b/i);
    const mdBody = await md404.text();
    assert.ok(mdBody.length >= 20);
    assert.match(mdBody, /llms\.txt/);
    assert.match(mdBody, /sitemap\.xml/);

    const html404 = await fetch(`${baseUrl}/__ora-404-probe-jk39jqss`, {
      headers: { Accept: 'text/html' },
    });
    assert.equal(html404.status, 404);
    assert.match(html404.headers.get('content-type') || '', /^text\/html\b/i);
  });

  await t.test('machine-readable endpoints return 200 OK', async () => {
    const llms = await fetch(`${baseUrl}/llms.txt`);
    assert.equal(llms.status, 200);
    assert.match(await llms.text(), /## When to use this site/);

    const sitemap = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemap.status, 200);
    assert.match(await sitemap.text(), /<urlset/);

    const robots = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(robots.status, 200);
    assert.match(await robots.text(), /Sitemap:/);

    const ogImg = await fetch(`${baseUrl}/og-image.png`);
    assert.equal(ogImg.status, 200);
    assert.match(ogImg.headers.get('content-type') || '', /^image\/png\b/i);
  });
});

test('vite dev serves routes, machine endpoints, Markdown negotiation, and 404s', async (t) => {
  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const viteBin = path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');

  const child = spawn(
    process.execPath,
    [viteBin, '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    {
      cwd: ROOT_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );

  t.after(() => {
    if (!child.killed) {
      child.kill('SIGTERM');
    }
  });

  await waitForServer(baseUrl);

  for (const route of ['/', '/rovue/', '/about/', '/contact/', '/privacy/']) {
    const htmlRes = await fetch(`${baseUrl}${route}`, { headers: { Accept: 'text/html' } });
    assert.equal(htmlRes.status, 200, `dev ${route} HTML status`);
    assert.match(htmlRes.headers.get('vary') || '', /\baccept\b/i);

    const mdRes = await fetch(`${baseUrl}${route}`, { headers: { Accept: 'text/markdown' } });
    assert.equal(mdRes.status, 200, `dev ${route} Markdown status`);
    assert.match(mdRes.headers.get('content-type') || '', /^text\/markdown\b/i);
    assert.match(mdRes.headers.get('vary') || '', /\baccept\b/i);
  }

  const llmsRes = await fetch(`${baseUrl}/llms.txt`);
  assert.equal(llmsRes.status, 200);
  assert.match(await llmsRes.text(), /## When to use this site/);

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  assert.equal(sitemapRes.status, 200);
  assert.match(await sitemapRes.text(), /<urlset/);

  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  assert.equal(robotsRes.status, 200);
  assert.match(await robotsRes.text(), /Sitemap:/);

  const md404 = await fetch(`${baseUrl}/__ora-404-probe-dev`, {
    headers: { Accept: 'text/markdown' },
  });
  assert.equal(md404.status, 404);
  assert.match(md404.headers.get('content-type') || '', /^text\/markdown\b/i);
  const md404Body = await md404.text();
  assert.match(md404Body, /llms\.txt/);
  assert.match(md404Body, /sitemap\.xml/);

  const html404 = await fetch(`${baseUrl}/__ora-404-probe-dev`, {
    headers: { Accept: 'text/html' },
  });
  assert.equal(html404.status, 404);
  assert.match(html404.headers.get('content-type') || '', /^text\/html\b/i);
});
