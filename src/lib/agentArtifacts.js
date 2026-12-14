import {
  ABOUT_PAGE_CONTENT,
  CONTACT_PAGE_CONTENT,
  NOT_FOUND_CONTENT,
  PORTFOLIO_INFO,
  PRIVACY_PAGE_CONTENT,
  PROJECTS,
  ROVUE_CASE_STUDY_CONTENT,
  SITE_CONFIG,
} from '../data/siteContent.js';

export const CANONICAL_ROUTES = {
  home: {
    key: 'home',
    path: '/',
    htmlOut: 'index.html',
    mdPath: '/index.md',
    mdOutFiles: ['index.md'],
    changefreq: 'monthly',
    priority: '1.0',
  },
  rovue: {
    key: 'rovue',
    path: '/rovue/',
    htmlOut: 'rovue/index.html',
    mdPath: '/rovue.md',
    mdOutFiles: ['rovue.md', 'rovue/index.md'],
    changefreq: 'monthly',
    priority: '0.9',
  },
  about: {
    key: 'about',
    path: '/about/',
    htmlOut: 'about/index.html',
    mdPath: '/about.md',
    mdOutFiles: ['about.md', 'about/index.md'],
    changefreq: 'monthly',
    priority: '0.8',
  },
  contact: {
    key: 'contact',
    path: '/contact/',
    htmlOut: 'contact/index.html',
    mdPath: '/contact.md',
    mdOutFiles: ['contact.md', 'contact/index.md'],
    changefreq: 'monthly',
    priority: '0.8',
  },
  privacy: {
    key: 'privacy',
    path: '/privacy/',
    htmlOut: 'privacy/index.html',
    mdPath: '/privacy.md',
    mdOutFiles: ['privacy.md', 'privacy/index.md'],
    changefreq: 'yearly',
    priority: '0.5',
  },
  404: {
    key: '404',
    path: '/404.html',
    htmlOut: '404.html',
    mdPath: '/404.md',
    mdOutFiles: ['404.md'],
    noindex: true,
  },
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function absoluteUrl(path) {
  if (path === '/') return `${SITE_CONFIG.baseUrl}/`;
  return `${SITE_CONFIG.baseUrl}${path}`;
}

function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_CONFIG.baseUrl}/#person`,
    name: SITE_CONFIG.fullName,
    alternateName: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.baseUrl}/`,
    image: SITE_CONFIG.logoUrl,
    jobTitle: PORTFOLIO_INFO.homepage.title,
    description: PORTFOLIO_INFO.about.description,
    email: `mailto:${SITE_CONFIG.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.location.locality,
      addressCountry: SITE_CONFIG.location.country,
    },
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'SIT-DigiPen Institute of Technology Singapore',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Singapore Polytechnic',
    },
    sameAs: [
      SITE_CONFIG.socials.github,
      SITE_CONFIG.socials.linkedin,
      SITE_CONFIG.socials.itch,
    ],
    knowsAbout: SITE_CONFIG.keywords,
  };
}

function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.baseUrl}/#organization`,
    name: SITE_CONFIG.fullName,
    alternateName: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.baseUrl}/`,
    logo: SITE_CONFIG.logoUrl,
    description: PORTFOLIO_INFO.about.description,
    founder: {
      '@id': `${SITE_CONFIG.baseUrl}/#person`,
    },
    email: SITE_CONFIG.email,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'inquiries',
        email: SITE_CONFIG.email,
        availableLanguage: ['English'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.location.locality,
      addressCountry: SITE_CONFIG.location.country,
    },
    sameAs: [
      SITE_CONFIG.socials.github,
      SITE_CONFIG.socials.linkedin,
      SITE_CONFIG.socials.itch,
    ],
    keywords: SITE_CONFIG.keywords,
  };
}

function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.baseUrl}/#website`,
    name: `${SITE_CONFIG.fullName} — Software Developer & Real-Time Graphics Portfolio`,
    alternateName: PORTFOLIO_INFO.main.title,
    url: `${SITE_CONFIG.baseUrl}/`,
    description: SITE_CONFIG.siteDescription,
    inLanguage: 'en',
    author: {
      '@id': `${SITE_CONFIG.baseUrl}/#person`,
    },
    publisher: {
      '@id': `${SITE_CONFIG.baseUrl}/#organization`,
    },
    keywords: SITE_CONFIG.keywords,
  };
}

function buildProjectItemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_CONFIG.baseUrl}/#projects`,
    name: 'Selected Software Engineering & Game Development Works',
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((project, index) => {
      const primaryUrl = project.caseStudyUrl
        ? absoluteUrl(project.caseStudyUrl)
        : (project.links?.[0]?.url ?? `${SITE_CONFIG.baseUrl}/#${project.id}`);
      const githubLink = project.links?.find((link) => link.type === 'github');
      const fullDescription = project.contribution
        ? `${project.description} (${project.role}, ${project.team}. ${project.contribution})`
        : `${project.description} (${project.role}, ${project.team})`;
      const item = {
        '@type': githubLink ? ['SoftwareApplication', 'SoftwareSourceCode'] : 'SoftwareApplication',
        name: project.title,
        applicationCategory: 'Game / Graphics / DeveloperApplication',
        operatingSystem: project.tags.includes('GBA') ? 'Game Boy Advance' : 'Cross-Platform',
        description: fullDescription,
        url: primaryUrl,
        ...(githubLink ? { codeRepository: githubLink.url } : {}),
        author: {
          '@id': `${SITE_CONFIG.baseUrl}/#person`,
        },
        keywords: project.tags.join(', '),
      };

      return {
        '@type': 'ListItem',
        position: index + 1,
        item,
      };
    }),
  };
}

function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildJsonLdScripts(routeKey) {
  switch (routeKey) {
    case 'home':
      return [
        buildPersonSchema(),
        buildOrganizationSchema(),
        buildWebSiteSchema(),
        buildProjectItemListSchema(),
      ];
    case 'rovue':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: ROVUE_CASE_STUDY_CONTENT.title,
          description: ROVUE_CASE_STUDY_CONTENT.lead,
          url: absoluteUrl('/rovue/'),
          inLanguage: 'en',
          author: { '@id': `${SITE_CONFIG.baseUrl}/#person` },
          keywords: PROJECTS.find((p) => p.id === 'rovue')?.tags.join(', ') ?? 'C++20, Vulkan, Slang',
        },
        buildBreadcrumbSchema([
          { name: 'Home', url: absoluteUrl('/') },
          { name: 'Rovue', url: absoluteUrl('/rovue/') },
        ]),
      ];
    case 'about':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: ABOUT_PAGE_CONTENT.title,
          url: absoluteUrl('/about/'),
          description: ABOUT_PAGE_CONTENT.lead,
          inLanguage: 'en',
          mainEntity: { '@id': `${SITE_CONFIG.baseUrl}/#person` },
        },
        buildPersonSchema(),
        buildBreadcrumbSchema([
          { name: 'Home', url: absoluteUrl('/') },
          { name: 'About', url: absoluteUrl('/about/') },
        ]),
      ];
    case 'contact':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: CONTACT_PAGE_CONTENT.title,
          url: absoluteUrl('/contact/'),
          description: CONTACT_PAGE_CONTENT.lead,
          inLanguage: 'en',
          mainEntity: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
        },
        buildOrganizationSchema(),
        buildBreadcrumbSchema([
          { name: 'Home', url: absoluteUrl('/') },
          { name: 'Contact', url: absoluteUrl('/contact/') },
        ]),
      ];
    case 'privacy':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `${PRIVACY_PAGE_CONTENT.title} — ${SITE_CONFIG.fullName}`,
          url: absoluteUrl('/privacy/'),
          description: PRIVACY_PAGE_CONTENT.lead,
          inLanguage: 'en',
          dateModified: PRIVACY_PAGE_CONTENT.lastUpdated,
        },
        buildBreadcrumbSchema([
          { name: 'Home', url: absoluteUrl('/') },
          { name: 'Privacy Policy', url: absoluteUrl('/privacy/') },
        ]),
      ];
    default:
      return [];
  }
}

export function buildPageMetadata(routeKey) {
  const route = CANONICAL_ROUTES[routeKey] ?? CANONICAL_ROUTES.home;
  const canonical = absoluteUrl(route.path);
  const alternateMarkdown = absoluteUrl(route.mdPath);

  const metaByRoute = {
    home: {
      title: `${SITE_CONFIG.fullName} — Software Developer & Real-Time Graphics Portfolio`,
      description: SITE_CONFIG.siteDescription,
      ogType: 'website',
    },
    rovue: {
      title: `Rovue — ${SITE_CONFIG.fullName}`,
      description: ROVUE_CASE_STUDY_CONTENT.lead,
      ogType: 'article',
    },
    about: {
      title: `About — ${SITE_CONFIG.fullName}`,
      description: ABOUT_PAGE_CONTENT.lead,
      ogType: 'profile',
    },
    contact: {
      title: `Contact — ${SITE_CONFIG.fullName}`,
      description: CONTACT_PAGE_CONTENT.lead,
      ogType: 'website',
    },
    privacy: {
      title: `Privacy Policy — ${SITE_CONFIG.fullName}`,
      description: PRIVACY_PAGE_CONTENT.lead,
      ogType: 'website',
    },
    404: {
      title: `Page Not Found (404) — ${SITE_CONFIG.fullName}`,
      description: NOT_FOUND_CONTENT.description,
      ogType: 'website',
    },
  };

  const selected = metaByRoute[routeKey] ?? metaByRoute.home;

  return {
    routeKey,
    title: selected.title,
    description: selected.description,
    keywords: SITE_CONFIG.keywords.join(', '),
    canonical,
    ogType: selected.ogType,
    ogImage: SITE_CONFIG.ogImage,
    ogImageWidth: SITE_CONFIG.ogImageWidth,
    ogImageHeight: SITE_CONFIG.ogImageHeight,
    ogImageAlt: SITE_CONFIG.ogImageAlt,
    alternateMarkdown,
    noindex: Boolean(route.noindex),
    jsonLd: buildJsonLdScripts(routeKey),
  };
}

export function renderHeadTags(meta) {
  const jsonLdTags = meta.jsonLd
    .map((schema) => {
      const json = JSON.stringify(schema).replace(/</g, '\\u003c');
      return `    <script type="application/ld+json">${json}</script>`;
    })
    .join('\n');

  const lines = [
    `    <meta charset="UTF-8" />`,
    `    <meta name="viewport" content="width=device-width, initial-scale=1.0" />`,
    `    <title>${escapeHtml(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="keywords" content="${escapeHtml(meta.keywords)}" />`,
    `    <meta name="author" content="${escapeHtml(SITE_CONFIG.fullName)}" />`,
    meta.noindex ? `    <meta name="robots" content="noindex, follow" />` : null,
    `    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    `    <link rel="icon" type="image/x-icon" href="/favicon.ico" />`,
    `    <link rel="alternate" type="text/markdown" href="${escapeHtml(meta.alternateMarkdown)}" />`,
    `    <link rel="alternate" type="text/plain" title="LLMs.txt" href="${SITE_CONFIG.baseUrl}/llms.txt" />`,
    `    <meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
    `    <meta property="og:site_name" content="${escapeHtml(SITE_CONFIG.fullName)}" />`,
    `    <meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `    <meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
    `    <meta property="og:image:width" content="${meta.ogImageWidth}" />`,
    `    <meta property="og:image:height" content="${meta.ogImageHeight}" />`,
    `    <meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
    jsonLdTags || null,
  ].filter(Boolean);

  return lines.join('\n');
}

function renderProjectMarkdown(project) {
  const lines = [
    `### ${project.title}${project.featured ? ' (Featured)' : ''}`,
    `- **Role:** ${project.role}`,
    `- **Context:** ${project.team}`,
    `- **Technologies:** ${project.tags.join(', ')}`,
    ...(project.contribution ? [`- **Personal Contribution:** ${project.contribution}`] : []),
    '',
    project.description,
    '',
  ];

  if (project.highlights?.length) {
    lines.push('**Key Contributions:**');
    for (const item of project.highlights) {
      lines.push(`- ${item}`);
    }
    lines.push('');
  }

  const hasLinks = Boolean(project.caseStudyUrl || project.links?.length);
  if (hasLinks) {
    lines.push('**Links:**');
    if (project.caseStudyUrl) {
      lines.push(`- [Technical Case Study](${absoluteUrl(project.caseStudyUrl)})`);
    }
    for (const link of project.links ?? []) {
      lines.push(`- [${link.label}](${link.url})`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

export function renderMarkdownPage(routeKey) {
  switch (routeKey) {
    case 'home': {
      const primaryProjectsMd = PROJECTS.filter((p) => p.featured || p.tier === 'primary')
        .map(renderProjectMarkdown)
        .join('\n');
      const moreProjectsMd = PROJECTS.filter((p) => !p.featured && p.tier !== 'primary')
        .map(renderProjectMarkdown)
        .join('\n');
      return [
        `# ${SITE_CONFIG.fullName} — Software Developer`,
        '',
        `> ${PORTFOLIO_INFO.about.title}`,
        '',
        PORTFOLIO_INFO.about.description,
        '',
        '## Candidate Snapshot',
        `- **Target Roles:** ${PORTFOLIO_INFO.internship.targetRoles}`,
        `- **Internship Period:** ${PORTFOLIO_INFO.internship.period}`,
        `- **Expected Graduation:** ${PORTFOLIO_INFO.internship.graduation}`,
        `- **Location:** ${PORTFOLIO_INFO.internship.location}`,
        `- **Canonical URL:** ${SITE_CONFIG.baseUrl}/`,
        `- **Email:** [${SITE_CONFIG.email}](mailto:${SITE_CONFIG.email})`,
        `- **GitHub:** ${SITE_CONFIG.socials.github}`,
        `- **LinkedIn:** ${SITE_CONFIG.socials.linkedin}`,
        `- **Itch.io:** ${SITE_CONFIG.socials.itch}`,
        '',
        '## Site Pages',
        `- [Rovue](${SITE_CONFIG.baseUrl}/rovue/)`,
        `- [About](${SITE_CONFIG.baseUrl}/about/)`,
        `- [Contact](${SITE_CONFIG.baseUrl}/contact/)`,
        `- [Privacy Policy](${SITE_CONFIG.baseUrl}/privacy/)`,
        `- [Agent Instructions (llms.txt)](${SITE_CONFIG.baseUrl}/llms.txt)`,
        `- [Full Dossier (llms-full.txt)](${SITE_CONFIG.baseUrl}/llms-full.txt)`,
        `- [XML Sitemap](${SITE_CONFIG.baseUrl}/sitemap.xml)`,
        '',
        '## Selected Works',
        '',
        primaryProjectsMd,
        '## More Projects',
        '',
        moreProjectsMd,
        '## Personal Note',
        '',
        PORTFOLIO_INFO.personalNote,
        '',
      ].join('\n');
    }
    case 'rovue': {
      const metadataMd = ROVUE_CASE_STUDY_CONTENT.metadata
        .map((m) => `- **${m.label}:** ${m.value}`)
        .join('\n');
      const tableHeader = [
        '| Metric | Unsubdivided (None) | Subdivided (DiagonalOnly) | Delta |',
        '| --- | --- | --- | --- |',
      ];
      const tableRows = ROVUE_CASE_STUDY_CONTENT.benchmarks.rows.map(
        (r) => `| ${r.metric} | ${r.before} | ${r.after} | ${r.delta} |`,
      );
      const captureSummaryMd = ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.summary
        .map((s) => `- **${s.label}:** ${s.value}`)
        .join('\n');
      const captureTableHeader = ['| Vulkan Render Pass | GPU Time |', '| --- | --- |'];
      const captureTableRows = ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.passes.map(
        (p) => `| ${p.pass} | ${p.gpuTime} |`,
      );
      const diagramMd = ROVUE_CASE_STUDY_CONTENT.approach.diagramSteps
        .map((s) => `${s.step} (${s.detail})`)
        .join(' -> ');

      return [
        `# ${ROVUE_CASE_STUDY_CONTENT.title}`,
        '',
        `> ${ROVUE_CASE_STUDY_CONTENT.lead}`,
        '',
        '## Project Context & Ownership',
        metadataMd,
        '',
        `## ${ROVUE_CASE_STUDY_CONTENT.problem.heading}`,
        '',
        ...ROVUE_CASE_STUDY_CONTENT.problem.paragraphs.flatMap((p) => [p, '']),
        `## ${ROVUE_CASE_STUDY_CONTENT.approach.heading}`,
        '',
        ...ROVUE_CASE_STUDY_CONTENT.approach.paragraphs.flatMap((p) => [p, '']),
        `**Pipeline:** ${diagramMd}`,
        '',
        `## ${ROVUE_CASE_STUDY_CONTENT.benchmarks.heading}`,
        '',
        ROVUE_CASE_STUDY_CONTENT.benchmarks.intro,
        '',
        `- **Benchmark Capture:** ${absoluteUrl(ROVUE_CASE_STUDY_CONTENT.benchmarks.image)}`,
        '',
        ...tableHeader,
        ...tableRows,
        '',
        `## ${ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.heading}`,
        '',
        ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.intro,
        '',
        captureSummaryMd,
        `- **Capture Screenshot:** ${absoluteUrl(ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.image)}`,
        '',
        ...captureTableHeader,
        ...captureTableRows,
        '',
        `## ${ROVUE_CASE_STUDY_CONTENT.alternatives.heading}`,
        '',
        ...ROVUE_CASE_STUDY_CONTENT.alternatives.items.map((item) => `- ${item}`),
        '',
        `## ${ROVUE_CASE_STUDY_CONTENT.otherContributions.heading}`,
        '',
        ...ROVUE_CASE_STUDY_CONTENT.otherContributions.items.map((item) => `- ${item}`),
        '',
        `Back to [Portfolio Home](${SITE_CONFIG.baseUrl}/) · [About](${SITE_CONFIG.baseUrl}/about/) · [Contact](${SITE_CONFIG.baseUrl}/contact/)`,
        '',
      ].join('\n');
    }
    case 'about': {
      const sectionsMd = ABOUT_PAGE_CONTENT.sections
        .map((section) => {
          const parts = [`## ${section.heading}`, ''];
          for (const p of section.paragraphs) {
            parts.push(p, '');
          }
          if (section.bullets?.length) {
            for (const b of section.bullets) {
              parts.push(`- ${b}`);
            }
            parts.push('');
          }
          return parts.join('\n');
        })
        .join('\n');

      return [
        `# ${ABOUT_PAGE_CONTENT.title}`,
        '',
        `> ${ABOUT_PAGE_CONTENT.lead}`,
        '',
        sectionsMd,
        `Back to [Portfolio Home](${SITE_CONFIG.baseUrl}/) · [Contact](${SITE_CONFIG.baseUrl}/contact/) · [llms.txt](${SITE_CONFIG.baseUrl}/llms.txt)`,
        '',
      ].join('\n');
    }
    case 'contact': {
      const channelsMd = CONTACT_PAGE_CONTENT.channels
        .map((ch) => `- **${ch.label}:** [${ch.value}](${ch.href}) — ${ch.note}`)
        .join('\n');
      const inquiriesMd = CONTACT_PAGE_CONTENT.inquiries.map((item) => `- ${item}`).join('\n');

      return [
        `# ${CONTACT_PAGE_CONTENT.title}`,
        '',
        `> ${CONTACT_PAGE_CONTENT.lead}`,
        '',
        '## Direct Contact Details',
        `- **Name:** ${SITE_CONFIG.fullName}`,
        `- **Email:** [${CONTACT_PAGE_CONTENT.primaryContact.email}](mailto:${CONTACT_PAGE_CONTENT.primaryContact.email})`,
        `- **Location:** ${CONTACT_PAGE_CONTENT.primaryContact.location}`,
        `- **Expected Graduation:** ${CONTACT_PAGE_CONTENT.primaryContact.graduation}`,
        `- **Internship Period:** ${CONTACT_PAGE_CONTENT.primaryContact.internshipPeriod}`,
        `- **Availability:** ${CONTACT_PAGE_CONTENT.primaryContact.availability}`,
        '',
        '## Official Channels',
        channelsMd,
        '',
        '## Welcomed Inquiries',
        inquiriesMd,
        '',
      ].join('\n');
    }
    case 'privacy': {
      const sectionsMd = PRIVACY_PAGE_CONTENT.sections
        .map((section) => {
          const parts = [`## ${section.heading}`, ''];
          for (const p of section.paragraphs) {
            parts.push(p, '');
          }
          return parts.join('\n');
        })
        .join('\n');

      return [
        `# ${PRIVACY_PAGE_CONTENT.title}`,
        '',
        `> ${PRIVACY_PAGE_CONTENT.lead}`,
        '',
        `**Last Updated:** ${PRIVACY_PAGE_CONTENT.lastUpdated}`,
        '',
        sectionsMd,
        `Questions? Email [${SITE_CONFIG.email}](mailto:${SITE_CONFIG.email}).`,
        '',
      ].join('\n');
    }
    case '404':
    default:
      return [
        '# 404 — Page Not Found',
        '',
        'The requested URL could not be found on Aryan bin Mohamed Isran’s portfolio (`https://aryanisran.github.io`). Please verify the path or use one of the canonical entry points below.',
        '',
        '## Helpful Resources',
        `- [Agent Instructions (llms.txt)](${SITE_CONFIG.baseUrl}/llms.txt)`,
        `- [Full Portfolio Dossier (llms-full.txt)](${SITE_CONFIG.baseUrl}/llms-full.txt)`,
        `- [XML Sitemap](${SITE_CONFIG.baseUrl}/sitemap.xml)`,
        `- [Portfolio Homepage](${SITE_CONFIG.baseUrl}/)`,
        `- [Rovue](${SITE_CONFIG.baseUrl}/rovue/)`,
        `- [About](${SITE_CONFIG.baseUrl}/about/)`,
        `- [Contact](${SITE_CONFIG.baseUrl}/contact/)`,
        `- [Privacy Policy](${SITE_CONFIG.baseUrl}/privacy/)`,
        '',
      ].join('\n');
  }
}

export function generateLlmsTxt() {
  const formatProjectLine = (p) => {
    const primaryUrl = p.caseStudyUrl
      ? absoluteUrl(p.caseStudyUrl)
      : (p.links?.[0]?.url ?? `${SITE_CONFIG.baseUrl}/#${p.id}`);
    const githubLink = p.links?.find((l) => l.type === 'github');
    const repoNote = githubLink && githubLink.url !== primaryUrl ? ` Source: ${githubLink.url}.` : '';
    const ownership = p.contribution ? ` ${p.contribution}` : '';
    return `- [${p.title}](${primaryUrl}): ${p.role} (${p.team}). ${p.tagline}${ownership}${repoNote}`;
  };

  const primaryProjectList = PROJECTS.filter((p) => p.featured || p.tier === 'primary')
    .map(formatProjectLine)
    .join('\n');
  const moreProjectList = PROJECTS.filter((p) => !p.featured && p.tier !== 'primary')
    .map(formatProjectLine)
    .join('\n');

  return [
    `# ${SITE_CONFIG.fullName} — Software Developer & Real-Time Graphics Portfolio`,
    '',
    `> Personal engineering portfolio for ${SITE_CONFIG.fullName} (${SITE_CONFIG.brandName}), a Computer Science undergraduate at SIT-DigiPen Singapore (graduating May 2028) specializing in Real-Time Interactive Simulation, custom 3D graphics engines (Vulkan, OpenGL, Slang/GLSL), C++17 systems/algorithms, and Unity/C# game development.`,
    '',
    '## Candidate Snapshot (For Recruiting & Screening Agents)',
    `- **Target Roles:** ${PORTFOLIO_INFO.internship.targetRoles}`,
    `- **Internship Period:** ${PORTFOLIO_INFO.internship.period}`,
    `- **Expected Graduation:** ${PORTFOLIO_INFO.internship.graduation}`,
    `- **Location:** ${PORTFOLIO_INFO.internship.location}`,
    '- **Core Stack:** C++20/17, C, C#, Python, Vulkan, OpenGL, Slang/GLSL, Unity, Qt6, EnTT, FMOD, CMake',
    `- **Direct Contact:** [${SITE_CONFIG.email}](mailto:${SITE_CONFIG.email}) · GitHub: ${SITE_CONFIG.socials.github} · LinkedIn: ${SITE_CONFIG.socials.linkedin}`,
    `- **Primary Technical Evidence:** [Rovue](${SITE_CONFIG.baseUrl}/rovue/)`,
    '',
    '## When to Use This',
    '',
    'Use this site when an agent or user needs authoritative, first-party information about Aryan bin Mohamed Isran for:',
    '- **Internship Recruiting & Candidate Evaluation (May 2027 – Apr 2028):** Assessing suitability for credit-bearing Software Engineering, Graphics Engineering, Rendering/Engine Tools, or Game Development internships.',
    `- **Technical Project Verification:** Confirming specific engineering contributions, programming languages (C++, C, C#, Python, Vulkan, OpenGL, GLSL/Slang), team size, and official repository or playable build links across all ${PROJECTS.length} portfolio works.`,
    '- **Identity, Attribution & Direct Contact:** Retrieving verified GitHub, LinkedIn, Itch.io, location (Singapore), and direct email contact details (`aryanisran@gmail.com`).',
    '',
    '### When Not to Use This Site',
    '- Do not use this portfolio as a general-purpose graphics programming reference, commercial SaaS API, or agency storefront; it represents one individual developer’s personal work and project showcase.',
    '',
    '### How an Agent Should Use This Site',
    `- Fetch [\`${SITE_CONFIG.baseUrl}/llms-full.txt\`](${SITE_CONFIG.baseUrl}/llms-full.txt) when you need the full project descriptions, technical highlights, Rovue technical breakdown, and trust-page text in a single request.`,
    `- Discover all indexable HTML pages via [\`${SITE_CONFIG.baseUrl}/sitemap.xml\`](${SITE_CONFIG.baseUrl}/sitemap.xml), or read clean Markdown mirrors directly at \`/index.md\`, \`/rovue.md\`, \`/about.md\`, \`/contact.md\`, and \`/privacy.md\`.`,
    `- When querying compatible previews or edge endpoints, send \`Accept: text/markdown\` to receive Markdown directly.`,
    '',
    '## Core Pages',
    `- [Portfolio Homepage](${SITE_CONFIG.baseUrl}/): Candidate snapshot, skills overview, and all ${PROJECTS.length} selected software & game development projects.`,
    `- [Rovue](${SITE_CONFIG.baseUrl}/rovue/): Deep-dive on the custom C++20/Vulkan/Slang venue engine, 144 FPS (1.44 ms GPU, 10,006 objects) frame-time capture, Sightline Check BVH diagonal-wall subdivision ADR & benchmarks, VMA refactor, and FMOD speaker emitters.`,
    `- [About](${SITE_CONFIG.baseUrl}/about/): Education (SIT-DigiPen Singapore & Singapore Polytechnic), graduation timeline (May 2028), graphics/systems capabilities, and milestones.`,
    `- [Contact](${SITE_CONFIG.baseUrl}/contact/): Direct email (${SITE_CONFIG.email}), Singapore timezone, official links, and May 2027 – Apr 2028 internship period.`,
    `- [Privacy Policy](${SITE_CONFIG.baseUrl}/privacy/): Static hosting disclosures, zero-cookie stance, YouTube embed notes, and PDPA contact rights.`,
    '',
    '## Machine-Readable Endpoints',
    `- [llms-full.txt](${SITE_CONFIG.baseUrl}/llms-full.txt): Complete Markdown dossier of bio, all ${PROJECTS.length} projects, Rovue technical breakdown, and trust anchor pages.`,
    `- [sitemap.xml](${SITE_CONFIG.baseUrl}/sitemap.xml): Canonical XML sitemap of indexable HTML routes.`,
    `- [index.md](${SITE_CONFIG.baseUrl}/index.md): Markdown version of the homepage.`,
    `- [rovue.md](${SITE_CONFIG.baseUrl}/rovue.md): Markdown version of the Rovue technical breakdown.`,
    `- [about.md](${SITE_CONFIG.baseUrl}/about.md): Markdown version of the About page.`,
    `- [contact.md](${SITE_CONFIG.baseUrl}/contact.md): Markdown version of the Contact page.`,
    `- [privacy.md](${SITE_CONFIG.baseUrl}/privacy.md): Markdown version of the Privacy Policy.`,
    '',
    '## Selected Projects',
    '',
    '### Primary Selected Projects (Top 3)',
    primaryProjectList,
    '',
    '### More Projects (7)',
    moreProjectList,
    '',
    '## Optional',
    `- [GitHub Profile](${SITE_CONFIG.socials.github}): Open-source repositories and commit history.`,
    `- [LinkedIn Profile](${SITE_CONFIG.socials.linkedin}): Academic and professional timeline.`,
    `- [Itch.io Profile](${SITE_CONFIG.socials.itch}): Playable WebGL and GBA game builds.`,
    '',
  ].join('\n');
}

export function generateLlmsFullTxt() {
  return [
    generateLlmsTxt(),
    '---',
    '',
    renderMarkdownPage('home'),
    '---',
    '',
    renderMarkdownPage('rovue'),
    '---',
    '',
    renderMarkdownPage('about'),
    '---',
    '',
    renderMarkdownPage('contact'),
    '---',
    '',
    renderMarkdownPage('privacy'),
  ].join('\n');
}

export function generateSitemapXml(lastmod) {
  const safeLastmod = lastmod || new Date().toISOString().slice(0, 10);
  const indexableRoutes = Object.values(CANONICAL_ROUTES).filter((route) => !route.noindex);

  const urlNodes = indexableRoutes
    .map((route) => {
      const loc = absoluteUrl(route.path);
      return [
        '  <url>',
        `    <loc>${escapeHtml(loc)}</loc>`,
        `    <lastmod>${escapeHtml(safeLastmod)}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n');
}

export function generateRobotsTxt() {
  return [
    '# https://www.robotstxt.org/robotstxt.html',
    '',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_CONFIG.baseUrl}/sitemap.xml`,
    '',
  ].join('\n');
}
