import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../src/data/siteContent.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

function extractVisibleText(html) {
  const withoutScripts = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<head\b[^>]*>[\s\S]*?<\/head>/gi, ' ');
  return withoutScripts
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractHeadingLevels(html) {
  const levels = [];
  const regex = /<h([1-6])\b[^>]*>/gi;
  let match = regex.exec(html);
  while (match) {
    levels.push(Number.parseInt(match[1], 10));
    match = regex.exec(html);
  }
  return levels;
}

function extractJsonLdBlocks(html) {
  const blocks = [];
  const regex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let match = regex.exec(html);
  while (match) {
    blocks.push(JSON.parse(match[1]));
    match = regex.exec(html);
  }
  return blocks;
}

const INDEXABLE_HTML_PAGES = [
  { file: 'index.html', canonical: 'https://aryanisran.github.io/' },
  { file: 'rovue/index.html', canonical: 'https://aryanisran.github.io/rovue/' },
  { file: 'about/index.html', canonical: 'https://aryanisran.github.io/about/' },
  { file: 'contact/index.html', canonical: 'https://aryanisran.github.io/contact/' },
  { file: 'privacy/index.html', canonical: 'https://aryanisran.github.io/privacy/' },
];

test('dist HTML pages have >= 500 chars raw text, valid heading order, and complete metadata', async () => {
  for (const page of INDEXABLE_HTML_PAGES) {
    const filePath = path.join(DIST_DIR, page.file);
    const html = await fs.readFile(filePath, 'utf8');

    assert.match(html, /<html\s+lang="en">/i, `${page.file}: missing <html lang="en">`);

    const visibleText = extractVisibleText(html);
    assert.ok(
      visibleText.length >= 500,
      `${page.file}: expected >= 500 visible text chars, got ${visibleText.length}`,
    );

    const headings = extractHeadingLevels(html);
    assert.equal(
      headings.filter((level) => level === 1).length,
      1,
      `${page.file}: expected exactly one <h1>, got ${JSON.stringify(headings)}`,
    );
    assert.equal(headings[0], 1, `${page.file}: first heading must be <h1>`);
    for (let i = 1; i < headings.length; i += 1) {
      assert.ok(
        headings[i] <= headings[i - 1] + 1,
        `${page.file}: non-sequential heading jump h${headings[i - 1]} -> h${headings[i]}`,
      );
    }

    assert.ok(
      html.includes(`<link rel="canonical" href="${page.canonical}" />`),
      `${page.file}: missing canonical link ${page.canonical}`,
    );
    assert.match(html, /<meta\s+property="og:type"\s+content="[^"]+"/i, `${page.file}: missing og:type`);
    assert.match(
      html,
      /<meta\s+property="og:image"\s+content="https:\/\/aryanisran\.github\.io\/og-image\.png"/i,
      `${page.file}: missing og:image`,
    );
    assert.match(
      html,
      /<link\s+rel="alternate"\s+type="text\/markdown"\s+href="https:\/\/aryanisran\.github\.io\/[^"]+\.md"/i,
      `${page.file}: missing alternate markdown link`,
    );
  }
});

test('homepage dist/index.html contains valid JSON-LD and discoverable keywords', async () => {
  const html = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
  const visibleText = extractVisibleText(html).toLowerCase();
  const blocks = extractJsonLdBlocks(html);

  const person = blocks.find((b) => b['@type'] === 'Person');
  const org = blocks.find((b) => b['@type'] === 'Organization');
  const itemList = blocks.find((b) => b['@type'] === 'ItemList');

  assert.ok(person, 'Homepage missing Person JSON-LD');
  assert.ok(org, 'Homepage missing Organization JSON-LD');
  assert.equal(org.name, 'Aryan bin Mohamed Isran');
  assert.equal(org.address?.['@type'], 'PostalAddress');
  assert.equal(org.address?.addressCountry, 'SG');
  assert.ok(org.email || org.contactPoint?.length);

  assert.ok(itemList, 'Homepage missing ItemList JSON-LD');
  const repoCount = itemList.itemListElement.filter((entry) => entry.item.codeRepository).length;
  assert.equal(repoCount, 6, 'Expected 6 projects with codeRepository in ItemList JSON-LD');

  for (const kw of SITE_CONFIG.keywords) {
    assert.ok(
      visibleText.includes(kw.toLowerCase()),
      `Homepage visible text missing keyword "${kw}"`,
    );
  }

  assert.match(html, /id="rovue"/);
  assert.match(html, /id="dds-arena"/);
  assert.match(html, /id="spatial-partitioning"/);
  assert.doesNotMatch(html, /id="demolition"/);
  assert.match(html, /href="\/rovue\/"/);
  assert.match(html, /May 2028/);
  assert.match(html, /May 2027/);
  assert.match(html, /144 FPS/);
  assert.match(html, /10,006/);
  assert.doesNotMatch(html, /Glutinous_Green/i);
  assert.doesNotMatch(html, /CSD3116_Group_Assignment/i);
  assert.doesNotMatch(html, /csd3151su26/i);

  const rovueHtml = await fs.readFile(path.join(DIST_DIR, 'rovue', 'index.html'), 'utf8');
  assert.match(rovueHtml, /rovue-frame-time\.png/);
  assert.match(rovueHtml, /rovue-bvh-benchmark\.png/);
  assert.match(rovueHtml, /1\.44 ms/);
  assert.match(rovueHtml, /10,006/);
  assert.match(rovueHtml, /8\.187 ms/);

  const contributionMatches = html.match(/class="project-contribution"/g) ?? [];
  assert.equal(contributionMatches.length, 7, 'Expected 7 team projects with visible I built lines');

  const expectedPublicRepos = [
    'https://github.com/aryanisran/Seam-Carving',
    'https://github.com/aryanisran/tft-match-notes',
    'https://github.com/aryanisran/LD49',
    'https://github.com/aryanisran/unstable-rocket-advance',
    'https://github.com/aryanisran/GMTK-Jam-2020',
    'https://github.com/aryanisran/snakegba',
  ];
  for (const repoUrl of expectedPublicRepos) {
    assert.ok(html.includes(`href="${repoUrl}"`), `Homepage HTML missing link ${repoUrl}`);
  }
});

test('dist contains valid machine-readable files, sitemap, robots, og-image, and markdown mirrors', async () => {
  const requiredFiles = [
    '404.html',
    '404.md',
    'index.md',
    'rovue.md',
    'about.md',
    'contact.md',
    'privacy.md',
    'llms.txt',
    'llms-full.txt',
    'sitemap.xml',
    'robots.txt',
    'og-image.png',
  ];

  for (const rel of requiredFiles) {
    const stat = await fs.stat(path.join(DIST_DIR, rel));
    assert.ok(stat.size > 0, `${rel} is empty`);
  }

  const sitemap = await fs.readFile(path.join(DIST_DIR, 'sitemap.xml'), 'utf8');
  assert.ok(Buffer.byteLength(sitemap, 'utf8') < 50 * 1024 * 1024);
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);

  const robots = await fs.readFile(path.join(DIST_DIR, 'robots.txt'), 'utf8');
  assert.match(robots, /Sitemap:\s+https:\/\/aryanisran\.github\.io\/sitemap\.xml/);
});

test('accessibility, reduced-motion CSS, and optimized media poster checks', async () => {
  const html = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
  assert.doesNotMatch(
    html,
    /<article\b[^>]*\brole="button"/i,
    'Cards must not wrap interactive links inside <article role="button">',
  );
  assert.match(html, /<button\s+type="button"\s+class="card-inspect-btn"/i);
  const hudLabelMatch = html.match(/<span\s+class="stage-hud-label">([\s\S]*?)<\/span>/i);
  assert.ok(hudLabelMatch, 'Missing .stage-hud-label in dist/index.html');
  assert.doesNotMatch(
    hudLabelMatch[1],
    /3D Stage\s*(?:·|&middot;)/i,
    '.stage-hud-label should not contain "3D Stage ·" prefix',
  );

  const assetsDir = path.join(DIST_DIR, 'assets');
  const assetFiles = await fs.readdir(assetsDir);
  const cssFile = assetFiles.find((f) => f.endsWith('.css'));
  assert.ok(cssFile, 'Built CSS asset missing');
  const css = await fs.readFile(path.join(assetsDir, cssFile), 'utf8');
  assert.match(css, /prefers-reduced-motion:\s*reduce/i);
  assert.match(
    css,
    /@media\s*\(hover:\s*none\)\s*,\s*\(pointer:\s*coarse\)\s*\{[\s\S]*?\.canvas-container[\s\S]*?pointer-events:\s*none[\s\S]*?touch-action:\s*auto[\s\S]*?\.content\s*\{[\s\S]*?pointer-events:\s*auto/i,
    'Built CSS missing coarse-pointer/no-hover scroll preservation rules',
  );

  const takopakiStat = await fs.stat(path.join(DIST_DIR, 'media', 'takopaki-vr-poster.jpg'));
  assert.ok(
    takopakiStat.size < 600 * 1024,
    `Expected optimized takopaki-vr-poster.jpg < 600 KB, got ${Math.round(takopakiStat.size / 1024)} KB`,
  );

  const captureStat = await fs.stat(path.join(DIST_DIR, 'media', 'rovue-frame-time.png'));
  assert.ok(captureStat.size > 0, 'rovue-frame-time.png is empty');
  assert.ok(
    captureStat.size < 600 * 1024,
    `Expected rovue-frame-time.png < 600 KB, got ${Math.round(captureStat.size / 1024)} KB`,
  );

  const bvhStat = await fs.stat(path.join(DIST_DIR, 'media', 'rovue-bvh-benchmark.png'));
  assert.ok(bvhStat.size > 0, 'rovue-bvh-benchmark.png is empty');
  assert.ok(
    bvhStat.size < 600 * 1024,
    `Expected rovue-bvh-benchmark.png < 600 KB, got ${Math.round(bvhStat.size / 1024)} KB`,
  );

  const mediaDir = path.join(DIST_DIR, 'media');
  const mediaFiles = await fs.readdir(mediaDir);
  assert.equal(
    mediaFiles.some((f) => f.toLowerCase().endsWith('.gif')),
    false,
    'No unoptimized .gif files should remain in dist/media/',
  );

  const expectedPosters = [
    'dds-arena-poster.webp',
    'spatial-partitioning-poster.webp',
  ];
  for (const posterName of expectedPosters) {
    const stat = await fs.stat(path.join(mediaDir, posterName));
    assert.ok(stat.size > 0, `${posterName} is empty`);
    assert.ok(
      stat.size < 600 * 1024,
      `${posterName} exceeds 600 KB (${Math.round(stat.size / 1024)} KB)`,
    );
  }

  const expectedVideos = [
    'rovue.mp4',
    'beat-em-up.mp4',
    'seam-carving.mp4',
    'dds-arena.mp4',
    'spatial-partitioning.mp4',
    'takopaki-vr.mp4',
    'unstable-rocket.mp4',
    'unstable-rocket-advance.mp4',
    'weedwhacker.mp4',
    'snake-gba.mp4',
    'utility-ai-football.mp4',
  ];
  for (const videoName of expectedVideos) {
    const stat = await fs.stat(path.join(mediaDir, videoName));
    assert.ok(stat.size > 0, `${videoName} is empty`);
    assert.ok(
      stat.size < 1.5 * 1024 * 1024,
      `${videoName} exceeds 1.5 MB (${Math.round(stat.size / 1024)} KB)`,
    );
  }
});
