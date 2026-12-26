import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildJsonLdScripts,
  generateLlmsFullTxt,
  generateLlmsTxt,
  generateRobotsTxt,
  generateSitemapXml,
  renderMarkdownPage,
} from '../src/lib/agentArtifacts.js';
import {
  isDirectAssetPath,
  mergeVaryHeader,
  prefersMarkdown,
  resolveStaticRoute,
} from '../src/lib/markdownNegotiation.js';

test('prefersMarkdown honors RFC 9110 Accept header preferences', () => {
  assert.equal(prefersMarkdown('text/markdown'), true);
  assert.equal(prefersMarkdown('text/markdown, text/html;q=0.9'), true);
  assert.equal(prefersMarkdown('text/html;q=0.8, text/markdown;q=0.9'), true);
  assert.equal(
    prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'),
    false,
  );
  assert.equal(prefersMarkdown('text/html;q=1.0, text/markdown;q=0.5'), false);
  assert.equal(prefersMarkdown('text/markdown;q=0'), false);
  assert.equal(prefersMarkdown('*/*'), false);
  assert.equal(prefersMarkdown(''), false);
  assert.equal(prefersMarkdown(undefined), false);
});

test('resolveStaticRoute and isDirectAssetPath handle pages, 404s, and static assets', () => {
  assert.deepEqual(resolveStaticRoute('/'), {
    status: 200,
    routeKey: 'home',
    htmlPath: '/index.html',
    mdPath: '/index.md',
  });
  assert.equal(resolveStaticRoute('/rovue').routeKey, 'rovue');
  assert.equal(resolveStaticRoute('/rovue/').status, 200);
  assert.equal(resolveStaticRoute('/about').routeKey, 'about');
  assert.equal(resolveStaticRoute('/about/').status, 200);
  assert.equal(resolveStaticRoute('/contact/').routeKey, 'contact');
  assert.equal(resolveStaticRoute('/privacy').routeKey, 'privacy');
  assert.deepEqual(resolveStaticRoute('/__ora-404-probe-jk39jqss'), {
    status: 404,
    routeKey: '404',
    htmlPath: '/404.html',
    mdPath: '/404.md',
  });

  assert.equal(isDirectAssetPath('/assets/index-abc.js'), true);
  assert.equal(isDirectAssetPath('/media/beat-em-up.gif'), true);
  assert.equal(isDirectAssetPath('/models/rocket.fbx'), true);
  assert.equal(isDirectAssetPath('/models/rovue-seat.obj'), true);
  assert.equal(isDirectAssetPath('/sitemap.xml'), true);
  assert.equal(isDirectAssetPath('/llms.txt'), true);
  assert.equal(isDirectAssetPath('/og-image.png'), true);
  assert.equal(isDirectAssetPath('/about.md'), true);
  assert.equal(isDirectAssetPath('/'), false);
  assert.equal(isDirectAssetPath('/index.html'), false);
  assert.equal(isDirectAssetPath('/about/'), false);
  assert.equal(isDirectAssetPath('/__ora-404-probe-jk39jqss'), false);
});

test('mergeVaryHeader adds Accept without duplicates', () => {
  assert.equal(mergeVaryHeader(undefined), 'Accept');
  assert.equal(mergeVaryHeader('Accept-Encoding'), 'Accept-Encoding, Accept');
  assert.equal(mergeVaryHeader('accept, Accept-Encoding'), 'accept, Accept-Encoding');
});

test('buildJsonLdScripts emits Person and complete Organization schemas on homepage', () => {
  const schemas = buildJsonLdScripts('home');
  const person = schemas.find((item) => item['@type'] === 'Person');
  const org = schemas.find((item) => item['@type'] === 'Organization');
  const website = schemas.find((item) => item['@type'] === 'WebSite');
  const itemList = schemas.find((item) => item['@type'] === 'ItemList');

  assert.ok(person, 'Person schema missing');
  assert.equal(person.name, 'Aryan bin Mohamed Isran');
  assert.ok(Array.isArray(person.knowsAbout) && person.knowsAbout.length > 0);

  assert.ok(org, 'Organization schema missing');
  assert.equal(org.name, 'Aryan bin Mohamed Isran');
  assert.equal(org.email, 'aryanisran@gmail.com');
  assert.ok(Array.isArray(org.contactPoint) && org.contactPoint[0].email === 'aryanisran@gmail.com');
  assert.equal(org.address?.['@type'], 'PostalAddress');
  assert.equal(org.address?.addressLocality, 'Singapore');
  assert.equal(org.address?.addressCountry, 'SG');

  assert.ok(website, 'WebSite schema missing');
  assert.ok(itemList && itemList.numberOfItems === 12);

  const repoByTitle = Object.fromEntries(
    itemList.itemListElement
      .filter((entry) => entry.item.codeRepository)
      .map((entry) => [entry.item.name, entry.item.codeRepository]),
  );
  assert.deepEqual(repoByTitle, {
    'Content-Aware Seam Carving': 'https://github.com/aryanisran/Seam-Carving',
    'TFT Match Notes': 'https://github.com/aryanisran/tft-match-notes',
    'Unstable Rocket': 'https://github.com/aryanisran/LD49',
    'Unstable Rocket Advance': 'https://github.com/aryanisran/unstable-rocket-advance',
    WeedWhacker: 'https://github.com/aryanisran/GMTK-Jam-2020',
    'Snake GBA': 'https://github.com/aryanisran/snakegba',
  });
});

test('llms.txt, llms-full.txt, sitemap.xml, robots.txt, and 404.md satisfy protocol requirements', () => {
  const llms = generateLlmsTxt();
  assert.match(llms, /^# Aryan bin Mohamed Isran/m);
  assert.match(llms, /^> /m);
  assert.match(llms, /^## When to use this site/m);
  assert.match(llms, /When not to use this site/);
  assert.match(llms, /## Candidate snapshot/);
  assert.match(llms, /May 2028/);
  assert.match(llms, /May 2027 to Apr 2028/);
  assert.match(llms, /https:\/\/aryanisran\.github\.io\/rovue\//);
  assert.match(llms, /144 FPS/);
  assert.match(llms, /1\.44 ms/);
  assert.match(llms, /10,006/);
  assert.doesNotMatch(llms, /\$\{/);
  assert.doesNotMatch(llms, /Glutinous_Green/i);
  assert.doesNotMatch(llms, /CSD3116_Group_Assignment/i);
  assert.doesNotMatch(llms, /csd3151su26/i);
  assert.match(llms, /https:\/\/aryanisran\.github\.io\/llms-full\.txt/);
  assert.match(llms, /https:\/\/aryanisran\.github\.io\/sitemap\.xml/);

  const llmsFull = generateLlmsFullTxt();
  assert.ok(llmsFull.length > llms.length);
  assert.match(llmsFull, /Rovue/);
  assert.match(llmsFull, /Beat Em Up!/);
  assert.match(llmsFull, /Privacy policy/);

  const mdRovue = renderMarkdownPage('rovue');
  assert.match(mdRovue, /679/);
  assert.match(mdRovue, /0\.190 ms/);
  assert.match(mdRovue, /8\.187 ms/);
  assert.match(mdRovue, /36\.3 KB/);
  assert.match(mdRovue, /144 FPS/);
  assert.match(mdRovue, /6\.93 ms/);
  assert.match(mdRovue, /1\.44 ms/);
  assert.match(mdRovue, /0\.42 ms/);
  assert.match(mdRovue, /0\.12 ms/);
  assert.match(mdRovue, /0\.84 ms/);
  assert.match(mdRovue, /0\.06 ms/);
  assert.match(mdRovue, /10,006/);
  assert.match(mdRovue, /rovue-bvh-benchmark\.png/);
  assert.match(mdRovue, /rovue-frame-time\.png/);

  const rovueSchemas = buildJsonLdScripts('rovue');
  assert.ok(rovueSchemas.some((s) => s['@type'] === 'TechArticle'));
  assert.ok(rovueSchemas.some((s) => s['@type'] === 'BreadcrumbList'));

  const sitemap = generateSitemapXml('2026-12-12');
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<loc>https:\/\/aryanisran\.github\.io\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/aryanisran\.github\.io\/rovue\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/aryanisran\.github\.io\/about\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/aryanisran\.github\.io\/contact\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/aryanisran\.github\.io\/privacy\/<\/loc>/);
  assert.match(sitemap, /<lastmod>2026-12-12<\/lastmod>/);

  const robots = generateRobotsTxt();
  assert.match(robots, /Sitemap:\s+https:\/\/aryanisran\.github\.io\/sitemap\.xml/);

  const md404 = renderMarkdownPage('404');
  assert.ok(md404.length >= 20);
  assert.match(md404, /404/);
  assert.match(md404, /https:\/\/aryanisran\.github\.io\/llms\.txt/);
  assert.match(md404, /https:\/\/aryanisran\.github\.io\/sitemap\.xml/);
});
