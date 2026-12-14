import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import {
  generateLlmsFullTxt,
  generateLlmsTxt,
  generateRobotsTxt,
  generateSitemapXml,
  renderMarkdownPage,
} from './src/lib/agentArtifacts.js';
import {
  isDirectAssetPath,
  mergeVaryHeader,
  prefersMarkdown,
  resolveStaticRoute,
  stripQueryAndHash,
} from './src/lib/markdownNegotiation.js';

const DEV_MD_ROUTES = {
  '/index.md': 'home',
  '/rovue.md': 'rovue',
  '/rovue/index.md': 'rovue',
  '/about.md': 'about',
  '/about/index.md': 'about',
  '/contact.md': 'contact',
  '/contact/index.md': 'contact',
  '/privacy.md': 'privacy',
  '/privacy/index.md': 'privacy',
  '/404.md': '404',
};

function isViteInternalRequest(pathname) {
  return (
    pathname.startsWith('/@') ||
    pathname.startsWith('/__') && pathname === '/__vite_ping' ||
    pathname.startsWith('/src/') ||
    pathname.startsWith('/node_modules/')
  );
}

function sendTextResponse(res, method, statusCode, contentType, body, includeVaryAccept = false) {
  const buf = Buffer.from(body, 'utf8');
  res.statusCode = statusCode;
  res.setHeader('Content-Type', contentType);
  if (includeVaryAccept) {
    res.setHeader('Vary', mergeVaryHeader(res.getHeader('Vary')));
  }
  res.setHeader('Content-Length', buf.byteLength);
  if (method === 'HEAD') {
    res.end();
  } else {
    res.end(buf);
  }
}

function markdownNegotiationPlugin() {
  return {
    name: 'markdown-negotiation-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          next();
          return;
        }

        const pathname = stripQueryAndHash(req.url || '/');
        if (isViteInternalRequest(pathname)) {
          next();
          return;
        }

        if (pathname === '/llms.txt') {
          sendTextResponse(res, req.method, 200, 'text/plain; charset=utf-8', generateLlmsTxt());
          return;
        }
        if (pathname === '/llms-full.txt') {
          sendTextResponse(res, req.method, 200, 'text/plain; charset=utf-8', generateLlmsFullTxt());
          return;
        }
        if (pathname === '/sitemap.xml') {
          sendTextResponse(
            res,
            req.method,
            200,
            'application/xml; charset=utf-8',
            generateSitemapXml(),
          );
          return;
        }
        if (pathname === '/robots.txt') {
          sendTextResponse(res, req.method, 200, 'text/plain; charset=utf-8', generateRobotsTxt());
          return;
        }
        if (DEV_MD_ROUTES[pathname]) {
          sendTextResponse(
            res,
            req.method,
            200,
            'text/markdown; charset=utf-8',
            renderMarkdownPage(DEV_MD_ROUTES[pathname]),
          );
          return;
        }

        if (isDirectAssetPath(pathname)) {
          next();
          return;
        }

        const resolved = resolveStaticRoute(pathname);
        if (prefersMarkdown(req.headers.accept)) {
          sendTextResponse(
            res,
            req.method,
            resolved.status,
            'text/markdown; charset=utf-8',
            renderMarkdownPage(resolved.routeKey),
            true,
          );
          return;
        }

        res.setHeader('Vary', mergeVaryHeader(res.getHeader('Vary')));

        if (resolved.status === 404) {
          try {
            const indexPath = path.resolve(process.cwd(), 'index.html');
            const rawTemplate = fs.readFileSync(indexPath, 'utf8');
            const transformed = await server.transformIndexHtml(req.url || pathname, rawTemplate);
            sendTextResponse(res, req.method, 404, 'text/html; charset=utf-8', transformed, true);
          } catch (err) {
            next(err);
          }
          return;
        }

        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          next();
          return;
        }

        const pathname = stripQueryAndHash(req.url || '/');
        if (isDirectAssetPath(pathname)) {
          next();
          return;
        }

        const distDir = path.resolve(process.cwd(), 'dist');
        const resolved = resolveStaticRoute(pathname);
        const wantsMarkdown = prefersMarkdown(req.headers.accept);
        const targetRel = wantsMarkdown ? resolved.mdPath : resolved.htmlPath;
        const targetFile = path.join(distDir, targetRel.replace(/^\/+/, ''));

        if (!fs.existsSync(targetFile)) {
          next();
          return;
        }

        const body = fs.readFileSync(targetFile);
        const contentType = wantsMarkdown
          ? 'text/markdown; charset=utf-8'
          : 'text/html; charset=utf-8';

        res.statusCode = resolved.status;
        res.setHeader('Content-Type', contentType);
        res.setHeader('Vary', mergeVaryHeader(res.getHeader('Vary')));
        res.setHeader('Content-Length', body.byteLength);

        if (req.method === 'HEAD') {
          res.end();
        } else {
          res.end(body);
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), markdownNegotiationPlugin()],
});
