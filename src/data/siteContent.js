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
    itch: 'https://aryanisran.itch.io/',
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
        'I am Aryan bin Mohamed Isran (Aryan Isran), a Software Developer based in Singapore pursuing a Bachelor of Science in Computer Science in Real-Time Interactive Simulation at SIT-DigiPen Institute of Technology Singapore (expected graduation: May 2028).',
        'Before DigiPen, I graduated from Singapore Polytechnic, where I led or co-built rapid multiplayer prototypes such as Demolition (Unity and Photon) and served as Assistant Programmer on Takopaki VR, a 6-month team Final Year Project.',
        'I am seeking a 12-month credit-bearing Software Engineering, Graphics Engineering, or Game Development internship from May 2027 to Apr 2028 (a graduation requirement).',
        PORTFOLIO_INFO.personalNote,
      ],
    },
    {
      heading: 'Core Engineering Focus',
      paragraphs: [
        'My primary engineering focus is building custom rendering pipelines, shaders, animation runtimes, and deterministic simulation systems from the ground up.',
      ],
      bullets: [
        '3D Graphics & Rendering: Custom C++20, Vulkan, and Slang 3D engine architecture (Rovue) with VMA memory management rendering 144 FPS / 1.44 ms GPU time across 10,006 objects, plus cross-platform OpenGL/GLSL rendering stacks, framebuffers, custom camera and GUI systems, and FreeType font rendering.',
        'Engine & Pipeline Tooling: In-editor C++/Qt6/C# tools including Sightline Check heatmaps, Resource Browsers with live OS FileWatcher hot-reloading, Spritesheet Editors, Animator and State-Machine Editors, Animation Sequencers, and Build Size Analyzers.',
        'Systems, Algorithms & Low-Level Hardware: C++17 content-aware seam carving (Dynamic Programming, Greedy, and Dinic/Edmonds-Karp Graph Cut max-flow), Python CLI API pipelines, and bare-metal C/C++ development for Game Boy Advance (TONC and Butano).',
      ],
    },
    {
      heading: 'Selected Engineering Milestones',
      paragraphs: [
        'Across academic teams and solo prototypes, I have shipped playable builds, open-source repositories, and visualizers spanning desktop, WebGL, VR, and handheld hardware:',
      ],
      bullets: [
        'Rovue (GAM300, Team of 7): Technical Lead responsible for the initial Vulkan graphics pipeline, VMA memory management, EnTT scene layer, UUID ResourceManager and OS FileWatcher hot-reloading, Sightline Check BVH and heatmap visualizer, spatial FMOD speaker emitter mapping, CI, and Windows installers.',
        'Beat Em Up! (GAM250, Team of 8): Programmer & Graphics Champion responsible for the cross-platform OpenGL/GLSL rendering stack, MPEG video playback, and animation tooling.',
        'Content-Aware Seam Carving (Team of 5): Built the C++17 core resizing engine and Graph Cut solver alongside benchmarks and an interactive web visualizer.',
        'TFT Match Notes (Solo): Automated Python CLI integrating Riot Games API, CommunityDragon enrichment, and schema-adaptive Notion database synchronization with pytest coverage.',
        'Game Jams & GBA Ports: Shipped Ludum Dare 49 (Unstable Rocket) and GMTK 2020 (WeedWhacker) WebGL entries plus native GBA projects (Unstable Rocket Advance, Snake GBA).',
      ],
    },
  ],
};

export const ROVUE_CASE_STUDY_CONTENT = {
  eyebrow: 'Engineering Case Study · Rovue (GAM300)',
  title: 'Rovue: Sightline Check BVH & Custom Vulkan/Slang Engine Systems',
  lead:
    'How I eliminated false back-row sightline obstructions in a custom C++20, Vulkan, and Slang 3D venue simulation suite while managing memory, asset lifetimes, and spatial audio across a 7-person team.',
  metadata: [
    { label: 'Role', value: 'Technical Lead (Team of 7 · GAM300)' },
    { label: 'Engine Stack', value: 'C++20, Vulkan, Slang, Qt6, EnTT, FMOD, VMA, CMake' },
    {
      label: 'Primary Focus',
      value: 'BVH Diagonal Wall Subdivision, Sightline Heatmap Tool, VMA, ResourceManager & FMOD',
    },
    {
      label: 'Repository Access',
      value: 'Academic team repository (private); technical architecture and verified measurements documented here.',
    },
  ],
  problem: {
    heading: '1. The Problem: Inflated Wall AABBs Triggered False Back-Row Obstructions',
    paragraphs: [
      'Rovue lets concert organisers author 3D venues and audit whether every seat has a clear view of the stage. In Sightline Check mode, the editor evaluates 11 visibility rays from each seat eye position toward stage targets against an obstacle Bounding Volume Hierarchy (rvu::math::Bvh).',
      'On the 679-seat Waterfront Traverse Seating Plan, two 20 cm-thick parapet walls behind Tier 1 Block 3 were authored at roughly 22.8 degrees to the X axis. Because each wall segment used a single axis-aligned bounding box (AABB), its broadphase volume inflated across the diagonal span and enveloped 7 back-row seats (Row 15 Seats 0–2 and Row 14 Seats 20–23) sitting 1.2 m to 1.5 m in front of the physical wall.',
      'Rays originating inside the inflated AABB returned a broadphase hit at distance t = 0, flagging all 11 sightline rays as blocked even though the stage was 100% visible in the 3D Seat View camera.',
    ],
  },
  approach: {
    heading: '2. Approach: Diagonal-Only BVH Subdivision & Sightline Heatmap Pipeline',
    paragraphs: [
      'In Scene::rebuildObstacleBvh, I introduced WallSubdivisionMode::DiagonalOnly to subdivide non-axis-aligned wall and stair segments into sub-primitives capped at a maximum length of 1.0 m during BVH construction, leaving axis-aligned walls (dx = 0 or dz = 0, which already have zero AABB inflation) untouched.',
      'Subdividing diagonal segments into <= 1.0 m chunks shrinks perpendicular AABB thickness to roughly 0.35 m, restoring around 1.0 m of clear margin in front of the back-row seats so ray origins never enter a wall bounding box.',
      'Around the BVH, I built the editor Sightline Check workflow: switching between Build, Sightline Check (top-down orthographic camera), and Seat View (in-seat perspective camera) modes, caching per-seat ray results in SightlineQualityComponent, rendering a color-coded orthographic heatmap, and surfacing venue totals plus top blocking obstacles in SightlinePanel.',
    ],
    diagramSteps: [
      {
        step: 'Venue Layout',
        detail: 'Seats, walls & stairs in EnTT',
      },
      {
        step: 'DiagonalOnly Split',
        detail: 'Non-axis walls split <= 1.0 m',
      },
      {
        step: 'Obstacle BVH',
        detail: '646 primitives, 780 nodes (43.0 KB)',
      },
      {
        step: '11-Ray Sightline Eval',
        detail: '7,469 rays cached per seat',
      },
      {
        step: 'Heatmap & Seat View',
        detail: 'Orthographic heatmap + SightlinePanel',
      },
    ],
  },
  benchmarks: {
    heading: '3. Verified Empirical Measurements (Waterfront Traverse Seating Plan)',
    intro:
      'Measured across the full 679-seat venue evaluating 11 rays per seat (7,469 rays total) using Rovue’s built-in BVH Test benchmark (Subdivision Mode: Diagonal Only):',
    image: '/media/rovue-bvh-benchmark.png',
    alt: 'Rovue BVH Test debug panel showing Diagonal Only subdivision benchmark: Primitives 573 to 646, BVH Nodes 634 to 780, Memory 36332 to 43048 bytes, Build Time 0.167 to 0.190 ms, Eval Time 7.820 to 8.187 ms, Blocked Seats 7 to 0, Clear Percentage 99.0% to 100.0%.',
    caption:
      'Built-in BVH Test benchmark report on the Waterfront Traverse Seating Plan: +6,716 bytes (+6.7 KB) and +0.023 ms build time eliminate all 7 false-blocked seats.',
    rows: [
      { metric: 'Obstacle Primitives', before: '573', after: '646', delta: '+73 (+12.7%)' },
      { metric: 'BVH Nodes', before: '634', after: '780', delta: '+146 (+23.0%)' },
      {
        metric: 'BVH Memory Footprint',
        before: '36.3 KB (36,332 B)',
        after: '43.0 KB (43,048 B)',
        delta: '+6.7 KB (+6,716 B)',
      },
      { metric: 'BVH Build Time', before: '0.167 ms', after: '0.190 ms', delta: '+0.023 ms' },
      {
        metric: 'Sightline Eval Time (679 seats)',
        before: '7.820 ms',
        after: '8.187 ms',
        delta: '+0.367 ms (~0.54 µs / seat)',
      },
      { metric: 'False-Blocked Seats', before: '7', after: '0', delta: '-7 (-100% false blocks)' },
      {
        metric: 'Clear Percentage',
        before: '99.0% (672 seats)',
        after: '100.0% (679 seats)',
        delta: '+1.0% (+7 seats)',
      },
    ],
  },
  frameTimeCapture: {
    heading: '4. GPU Frame-Time Capture (144 FPS · 10,006 Objects)',
    intro:
      'Captured inside Rovue on the stress-test scene (Stress test tab, Grid size: 100) using the engine’s built-in Vulkan pass profiler:',
    image: '/media/rovue-frame-time.png',
    alt: 'Rovue Debug pass profiler capture showing 10,006 objects rendering at 144 FPS (6.93 ms frame time, 1.44 ms total GPU time) across Shadow map (0.42 ms), Off-screen view 1 (0.12 ms), Scene (0.84 ms), and Tone map and panels (0.06 ms).',
    caption:
      'Built-in Vulkan pass profiler during the 10,006-object stress test (Grid size: 100): 144 FPS (6.93 ms frame) and 1.44 ms total GPU time.',
    summary: [
      { label: 'Scene Objects', value: '10,006 (Stress test, Grid size: 100)' },
      { label: 'Frame Rate', value: '144 FPS (6.93 ms frame time)' },
      { label: 'Total GPU Time', value: '1.44 ms' },
    ],
    passes: [
      { pass: 'Shadow map', gpuTime: '0.42 ms' },
      { pass: 'Off-screen view 1', gpuTime: '0.12 ms' },
      { pass: 'Scene', gpuTime: '0.84 ms' },
      { pass: 'Tone map and panels', gpuTime: '0.06 ms' },
    ],
  },
  alternatives: {
    heading: '5. Alternatives Considered & Tradeoffs',
    items: [
      'Authoring-time JSON subdivision (rejected): Manually splitting walls in saved venue JSON files would only patch one venue, reintroduce the bug whenever an organiser draws a new angled wall, and clutter the scene hierarchy during editing.',
      'Exact Ray-vs-OBB narrowphase (deferred): When a ray origin starts inside an inflated AABB, broadphase returns t = 0 and requires resuming BVH traversal cleanly through remaining primitives if narrowphase rejects the hit. Broadphase diagonal subdivision guarantees ray origins stay outside wall AABBs for +6.7 KB of memory and < 1 µs/ray overhead.',
    ],
  },
  otherContributions: {
    heading: '6. Additional Rovue Systems I Built as Technical Lead',
    items: [
      'Vulkan Graphics Pipeline Setup & VMA Refactor: Built the initial Vulkan setup, GLSL shader compilation, and VkGraphicsPipeline, then refactored raw 1:1 VkDeviceMemory allocations to Vulkan Memory Allocator (VMA) proactively to avoid typical ~4,096 driver allocation limits as the engine scaled, using persistent host mapping (VMA_ALLOCATION_CREATE_MAPPED_BIT) and vmaFlushAllocation.',
      'EnTT Scene Layer & UUID ResourceManager: Built the runtime UUID-indexed ResourceManager, Resource Browser, and OS FileWatcher for live asset hot-reloading and rename/move tracking, with graceful missing-asset fallbacks (default box mesh, magenta texture) and crash-free teardown.',
      'Spatial FMOD Speaker Emitters: Mapped VenueDocument layout speakers into spatial FMOD AudioSource emitters across editor, viewer, attendee, and the headless RovueBake CLI, re-baking Esplanade Concert Hall (1,827 seats, 5 emitters, 1,024 scan / 128 reflection rays).',
      'Debug Tooling, CI & Installers: Added RVU_DEBUG_DRAW 3D wireframe/line rendering toggles, GitHub Actions CI, and DigiPen TCR-compliant Inno Setup installers for RovueEditor and RovueAttendee.',
    ],
  },
};

export const CONTACT_PAGE_CONTENT = {
  eyebrow: 'Contact · Direct Channels',
  title: 'Contact Aryan bin Mohamed Isran',
  lead:
    'Get in touch regarding May 2027 – Apr 2028 credit-bearing Software Engineering, Real-Time Graphics, or Game Development internships, technical collaborations, or open-source projects.',
  primaryContact: {
    email: PORTFOLIO_INFO.main.email,
    location: 'Singapore (SGT / UTC+8)',
    graduation: 'May 2028 (BSc Computer Science in Real-Time Interactive Simulation, SIT-DigiPen Singapore)',
    internshipPeriod: 'May 2027 – Apr 2028 (12 months, credit-bearing graduation requirement)',
    availability:
      'Seeking credit-bearing Software Engineering, Graphics, or Game Development internships (May 2027 – Apr 2028)',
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
      value: 'aryanisran.itch.io',
      href: 'https://aryanisran.itch.io/',
      note: 'Playable WebGL builds and downloadable GBA ROMs from game jams and hardware explorations.',
    },
  ],
  inquiries: [
    'Credit-bearing Software Engineering, Graphics Programmer, or Game Development internship roles from May 2027 to Apr 2028.',
    'Technical questions regarding the Rovue Vulkan/Slang engine work, OpenGL rendering stack, C++17 Graph Cut seam carving solver, or tooling showcased on this site.',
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
    { label: 'Rovue', href: '/rovue/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'llms.txt (Agent Guide)', href: '/llms.txt' },
    { label: 'XML Sitemap', href: '/sitemap.xml' },
  ],
};

export { PORTFOLIO_INFO, PROJECTS };
