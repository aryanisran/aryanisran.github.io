import { PORTFOLIO_INFO, PROJECTS } from './portfolio.js';

export const SITE_CONFIG = {
  baseUrl: 'https://aryanisran.github.io',
  fullName: 'Aryan bin Mohamed Isran',
  brandName: 'Aryan Isran',
  shortRole: 'Software Developer · Real-Time Graphics & Game Development',
  email: PORTFOLIO_INFO.main.email,
  location: {
    locality: 'Singapore',
    country: 'SG',
    timezone: 'SGT (UTC+8)',
  },
  ogImage: 'https://aryanisran.github.io/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    'Aryan bin Mohamed Isran — Software Developer specializing in Real-Time Graphics & Game Development',
  logoUrl: 'https://aryanisran.github.io/logo.png',
  socials: {
    github: PORTFOLIO_INFO.socials.github,
    linkedin: PORTFOLIO_INFO.socials.linkedin,
    itch: 'https://asdeph.itch.io/',
  },
  keywords: [
    'Real-Time Interactive Simulation',
    '3D Graphics Engines',
    'Vulkan',
    'OpenGL',
    'C++',
    'Unity',
    'Game Development',
    'Software Developer',
  ],
  siteDescription:
    'Portfolio of Aryan bin Mohamed Isran (Aryan Isran), a Computer Science undergraduate at SIT-DigiPen Singapore specializing in Real-Time Interactive Simulation, custom 3D graphics engines (Vulkan, OpenGL, Slang/GLSL), C++, and Unity/C# game development.',
};

export const ABOUT_PAGE_CONTENT = {
  eyebrow: 'About · Engineering Profile',
  title: 'About Aryan bin Mohamed Isran',
  lead:
    'Computer Science undergraduate at SIT-DigiPen Singapore specializing in Real-Time Interactive Simulation, custom 3D graphics engines, and interactive software engineering.',
  sections: [
    {
      heading: 'Background & Education',
      paragraphs: [
        'I am Aryan bin Mohamed Isran (Aryan Isran), a Software Developer based in Singapore pursuing a Bachelor of Science in Computer Science in Real-Time Interactive Simulation at SIT-DigiPen Institute of Technology Singapore.',
        'Before DigiPen, I graduated from Singapore Polytechnic, where I led or co-built rapid multiplayer prototypes such as Demolition (Unity and Photon) and served as Assistant Programmer on Takopaki VR, a 6-month team Final Year Project.',
        'I am currently seeking Software Engineering, Graphics Engineering, or Game Development internships starting May 2027.',
      ],
    },
    {
      heading: 'Core Engineering Focus',
      paragraphs: [
        'My primary engineering focus is building custom rendering pipelines, shaders, animation runtimes, and deterministic simulation systems from the ground up.',
      ],
      bullets: [
        '3D Graphics & Rendering: Custom Vulkan + Slang 3D engine architecture targeting 144 FPS, OpenGL/GLSL cross-platform rendering stacks, framebuffers, custom camera and GUI systems, and FreeType font rendering.',
        'Engine & Pipeline Tooling: In-editor C++/C# tools including Spritesheet Editors, Animator and State-Machine Editors, Animation Sequencers, Asset Browsers, and Build Size Analyzers.',
        'Systems, Algorithms & Low-Level Hardware: C++17 content-aware seam carving (Dynamic Programming, Greedy, and Dinic/Edmonds-Karp Graph Cut max-flow), Python CLI API pipelines, and bare-metal C/C++ development for Game Boy Advance (TONC and Butano).',
      ],
    },
    {
      heading: 'Selected Engineering Milestones',
      paragraphs: [
        'Across academic teams and solo prototypes, I have shipped playable builds, open-source repositories, and visualizers spanning desktop, WebGL, VR, and handheld hardware:',
      ],
      bullets: [
        'Rovue (GAM300, Team of 7): Technical Lead responsible for the EnTT scene layer, ResourceManager and FileWatcher hot-reloading, VMA memory management, Sightline Check BVH and visualizer, spatial speaker emitter mapping, AI-assisted 3D venue assets, CI, and Windows installers.',
        'Beat Em Up! (GAM250, Team of 8): Programmer & Graphics Champion responsible for the cross-platform OpenGL/GLSL rendering stack, MPEG video playback, and animation tooling.',
        'Content-Aware Seam Carving (Team of 5): Built the C++17 core resizing engine and Graph Cut solver alongside benchmarks and an interactive web visualizer.',
        'TFT Match Notes (Solo): Automated Python CLI integrating Riot Games API, CommunityDragon enrichment, and schema-adaptive Notion database synchronization with pytest coverage.',
        'Game Jams & GBA Ports: Shipped Ludum Dare 49 (Unstable Rocket) and GMTK 2020 (WeedWhacker) WebGL entries plus native GBA projects (Unstable Rocket Advance, Snake GBA).',
      ],
    },
  ],
};

export const CONTACT_PAGE_CONTENT = {
  eyebrow: 'Contact · Direct Channels',
  title: 'Contact Aryan bin Mohamed Isran',
  lead:
    'Get in touch regarding May 2027 Software Engineering, Real-Time Graphics, or Game Development internships, technical collaborations, or open-source projects.',
  primaryContact: {
    email: PORTFOLIO_INFO.main.email,
    location: 'Singapore (SGT / UTC+8)',
    availability: 'Seeking Software Engineering or Game Development internships starting May 2027',
  },
  channels: [
    {
      label: 'Email',
      value: PORTFOLIO_INFO.main.email,
      href: `mailto:${PORTFOLIO_INFO.main.email}`,
      note: 'Preferred for internship opportunities, interview scheduling, and direct engineering inquiries.',
    },
    {
      label: 'GitHub',
      value: 'github.com/aryanisran',
      href: PORTFOLIO_INFO.socials.github,
      note: 'Source repositories for C++17 Seam Carving, Python TFT Match Notes, GBA homebrew, and game jam entries.',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/aryanisran',
      href: PORTFOLIO_INFO.socials.linkedin,
      note: 'Professional profile, education history, and experience summary.',
    },
    {
      label: 'Itch.io',
      value: 'asdeph.itch.io',
      href: 'https://asdeph.itch.io/',
      note: 'Playable WebGL builds and downloadable GBA ROMs from game jams and hardware explorations.',
    },
  ],
  inquiries: [
    'Software Engineering, Graphics Programmer, or Game Development internship roles starting May 2027.',
    'Technical questions regarding the OpenGL/Vulkan rendering work, C++17 Graph Cut seam carving solver, or tooling showcased on this site.',
    'Attribution, press, or open-source collaboration requests related to public repositories under github.com/aryanisran.',
  ],
};

export const PRIVACY_PAGE_CONTENT = {
  eyebrow: 'Legal · Privacy & Data Practices',
  title: 'Privacy Policy',
  lastUpdated: '2026-12-12',
  lead:
    'This Privacy Policy explains what limited information is processed when you visit or interact with Aryan bin Mohamed Isran’s personal portfolio at https://aryanisran.github.io.',
  sections: [
    {
      heading: '1. Static Hosting & Zero First-Party Tracking',
      paragraphs: [
        'This portfolio is a static website hosted on GitHub Pages. It does not set first-party tracking cookies, run behavioral analytics scripts, deploy advertising pixels, or collect user accounts or form submissions on the site itself.',
        'All interactive 3D visuals and project preview modals execute locally in your browser without transmitting telemetry back to any first-party backend.',
      ],
    },
    {
      heading: '2. GitHub Pages Infrastructure Logs',
      paragraphs: [
        'Because this site is served via GitHub Pages (GitHub, Inc.), GitHub may collect standard technical server log data—such as your IP address, requested URL, user-agent string, and timestamp—for security, DDoS protection, and operational reliability in accordance with the GitHub Privacy Statement.',
      ],
    },
    {
      heading: '3. Embedded Video & Third-Party Links',
      paragraphs: [
        'When you explicitly open a project modal that contains a YouTube gameplay video or playlist (such as Beat Em Up!, Takopaki VR, or Demolition), the modal embeds video using YouTube’s privacy-enhanced domain (youtube-nocookie.com). Loading that modal causes your browser to communicate with YouTube/Google under their privacy policy.',
        'Outbound links to GitHub, LinkedIn, Itch.io, and external project pages take you to third-party platforms governed by their own respective privacy policies.',
      ],
    },
    {
      heading: '4. Direct Email Correspondence & Rights',
      paragraphs: [
        'If you contact me directly via email at aryanisran@gmail.com, your email address and message contents are used solely to respond to your inquiry (for example, internship recruitment or engineering collaboration) and are not sold or shared with third parties for marketing.',
        'In line with the Singapore Personal Data Protection Act (PDPA) and applicable privacy principles, you may request access to, correction of, or deletion of personal correspondence you have sent by emailing aryanisran@gmail.com.',
      ],
    },
  ],
};

export const NOT_FOUND_CONTENT = {
  title: 'Page Not Found (404)',
  description:
    'The requested path does not exist on Aryan bin Mohamed Isran’s portfolio (https://aryanisran.github.io). Use the links below to navigate to active pages or machine-readable documentation.',
  links: [
    { label: 'Portfolio Homepage', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'llms.txt (Agent Guide)', href: '/llms.txt' },
    { label: 'XML Sitemap', href: '/sitemap.xml' },
  ],
};

export { PORTFOLIO_INFO, PROJECTS };
