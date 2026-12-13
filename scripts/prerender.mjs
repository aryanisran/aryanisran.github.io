import { execSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  CANONICAL_ROUTES,
  buildPageMetadata,
  generateLlmsFullTxt,
  generateLlmsTxt,
  generateRobotsTxt,
  generateSitemapXml,
  renderHeadTags,
  renderMarkdownPage,
} from '../src/lib/agentArtifacts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');

function resolveLastmod() {
  try {
    const gitDate = execSync('git log -1 --format=%cs', {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(gitDate)) {
      return gitDate;
    }
  } catch {
    // Fallback to today's UTC date when git history is unavailable
  }
  return new Date().toISOString().slice(0, 10);
}

function extractBuiltAssetTags(builtIndexHtml) {
  const styles = builtIndexHtml.match(/<link\s+rel="stylesheet"[^>]*>/gi) ?? [];
  const preloads = builtIndexHtml.match(/<link\s+rel="modulepreload"[^>]*>/gi) ?? [];
  const moduleScripts =
    builtIndexHtml.match(/<script\s+type="module"[^>]*><\/script>/gi) ?? [];

  return {
    styles: styles.map((tag) => `    ${tag}`).join('\n'),
    clientScripts: [...preloads, ...moduleScripts].map((tag) => `    ${tag}`).join('\n'),
  };
}

function buildHtmlDocument({ meta, renderedBody, styles, clientScripts }) {
  const headTags = renderHeadTags(meta);
  const headParts = [headTags, styles, clientScripts].filter(Boolean).join('\n');

  return [
    '<!doctype html>',
    '<html lang="en">',
    '  <head>',
    headParts,
    '  </head>',
    '  <body>',
    `    <div id="root">${renderedBody}</div>`,
    '  </body>',
    '</html>',
    '',
  ].join('\n');
}

async function writeFileEnsuringDir(filePath, content) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, 'utf8');
}

async function run() {
  const builtIndexPath = path.join(DIST_DIR, 'index.html');
  const builtIndexHtml = await fs.readFile(builtIndexPath, 'utf8');
  const { styles, clientScripts } = extractBuiltAssetTags(builtIndexHtml);

  const ssrEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;
  const { renderRoute } = await import(ssrEntryUrl);

  for (const route of Object.values(CANONICAL_ROUTES)) {
    const meta = buildPageMetadata(route.key);
    const renderedBody = renderRoute(route.key);
    const includeHydrationScripts = route.key === 'home';

    const htmlDoc = buildHtmlDocument({
      meta,
      renderedBody,
      styles,
      clientScripts: includeHydrationScripts ? clientScripts : '',
    });

    await writeFileEnsuringDir(path.join(DIST_DIR, route.htmlOut), htmlDoc);

    const markdownContent = renderMarkdownPage(route.key);
    for (const mdRelPath of route.mdOutFiles) {
      await writeFileEnsuringDir(path.join(DIST_DIR, mdRelPath), markdownContent);
    }
  }

  const lastmod = resolveLastmod();
  await writeFileEnsuringDir(path.join(DIST_DIR, 'llms.txt'), generateLlmsTxt());
  await writeFileEnsuringDir(path.join(DIST_DIR, 'llms-full.txt'), generateLlmsFullTxt());
  await writeFileEnsuringDir(path.join(DIST_DIR, 'sitemap.xml'), generateSitemapXml(lastmod));
  await writeFileEnsuringDir(path.join(DIST_DIR, 'robots.txt'), generateRobotsTxt());

  await fs.rm(SSR_DIR, { recursive: true, force: true });
  console.log(`Prerendered ${Object.keys(CANONICAL_ROUTES).length} HTML routes and agent artifacts into dist/`);
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
