const STATIC_ROUTES = {
  '/': { status: 200, routeKey: 'home', htmlPath: '/index.html', mdPath: '/index.md' },
  '/index.html': { status: 200, routeKey: 'home', htmlPath: '/index.html', mdPath: '/index.md' },
  '/rovue': {
    status: 200,
    routeKey: 'rovue',
    htmlPath: '/rovue/index.html',
    mdPath: '/rovue.md',
  },
  '/rovue/': {
    status: 200,
    routeKey: 'rovue',
    htmlPath: '/rovue/index.html',
    mdPath: '/rovue.md',
  },
  '/rovue/index.html': {
    status: 200,
    routeKey: 'rovue',
    htmlPath: '/rovue/index.html',
    mdPath: '/rovue.md',
  },
  '/about': { status: 200, routeKey: 'about', htmlPath: '/about/index.html', mdPath: '/about.md' },
  '/about/': { status: 200, routeKey: 'about', htmlPath: '/about/index.html', mdPath: '/about.md' },
  '/about/index.html': {
    status: 200,
    routeKey: 'about',
    htmlPath: '/about/index.html',
    mdPath: '/about.md',
  },
  '/contact': {
    status: 200,
    routeKey: 'contact',
    htmlPath: '/contact/index.html',
    mdPath: '/contact.md',
  },
  '/contact/': {
    status: 200,
    routeKey: 'contact',
    htmlPath: '/contact/index.html',
    mdPath: '/contact.md',
  },
  '/contact/index.html': {
    status: 200,
    routeKey: 'contact',
    htmlPath: '/contact/index.html',
    mdPath: '/contact.md',
  },
  '/privacy': {
    status: 200,
    routeKey: 'privacy',
    htmlPath: '/privacy/index.html',
    mdPath: '/privacy.md',
  },
  '/privacy/': {
    status: 200,
    routeKey: 'privacy',
    htmlPath: '/privacy/index.html',
    mdPath: '/privacy.md',
  },
  '/privacy/index.html': {
    status: 200,
    routeKey: 'privacy',
    htmlPath: '/privacy/index.html',
    mdPath: '/privacy.md',
  },
};

const ASSET_EXTENSION_RE =
  /\.(?:js|mjs|css|map|png|jpg|jpeg|gif|webp|svg|ico|fbx|obj|glb|gltf|mp4|webm|woff|woff2|ttf|xml|txt|md|json|webmanifest)$/i;

export function stripQueryAndHash(rawUrl) {
  const str = String(rawUrl || '/');
  const withoutHash = str.split('#')[0];
  const withoutQuery = withoutHash.split('?')[0];
  return withoutQuery || '/';
}

export function isDirectAssetPath(pathname) {
  const clean = stripQueryAndHash(pathname);
  if (clean.startsWith('/assets/') || clean.startsWith('/media/') || clean.startsWith('/models/')) {
    return true;
  }
  if (clean === '/index.html' || clean.endsWith('/index.html')) {
    return false;
  }
  return ASSET_EXTENSION_RE.test(clean);
}

export function resolveStaticRoute(pathname) {
  const clean = stripQueryAndHash(pathname);
  const match = STATIC_ROUTES[clean];
  if (match) {
    return match;
  }
  return {
    status: 404,
    routeKey: '404',
    htmlPath: '/404.html',
    mdPath: '/404.md',
  };
}

function parseAcceptMediaRanges(acceptHeader) {
  if (!acceptHeader || typeof acceptHeader !== 'string') {
    return [];
  }

  return acceptHeader
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const parts = entry.split(';').map((part) => part.trim());
      const type = parts[0].toLowerCase();
      let q = 1;

      for (let i = 1; i < parts.length; i += 1) {
        const param = parts[i];
        const eqIdx = param.indexOf('=');
        if (eqIdx === -1) continue;
        const key = param.slice(0, eqIdx).trim().toLowerCase();
        const val = param.slice(eqIdx + 1).trim();
        if (key === 'q') {
          const parsed = Number.parseFloat(val);
          q = Number.isFinite(parsed) ? Math.min(1, Math.max(0, parsed)) : 0;
        }
      }

      return { type, q };
    });
}

export function prefersMarkdown(acceptHeader) {
  const ranges = parseAcceptMediaRanges(acceptHeader);
  if (ranges.length === 0) {
    return false;
  }

  let markdownQ = -1;
  let htmlQ = -1;

  for (const range of ranges) {
    if (range.type === 'text/markdown') {
      markdownQ = Math.max(markdownQ, range.q);
    } else if (range.type === 'text/html') {
      htmlQ = Math.max(htmlQ, range.q);
    }
  }

  if (markdownQ <= 0) {
    return false;
  }

  return markdownQ >= htmlQ;
}

export function mergeVaryHeader(existingVary) {
  const tokens = String(existingVary || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const hasAccept = tokens.some((token) => token.toLowerCase() === 'accept');
  if (!hasAccept) {
    tokens.push('Accept');
  }

  return tokens.join(', ');
}
