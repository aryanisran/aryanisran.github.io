import { PORTFOLIO_INFO, PROJECTS } from './portfolio.js';

export const SITE_CONFIG = {
  baseUrl: 'https://aryanisran.github.io',
  fullName: 'Aryan bin Mohamed Isran',
  brandName: 'Aryan Isran',
  shortRole: 'Software developer · Real-time graphics and game development',
  email: PORTFOLIO_INFO.main.email,
  location: {
    locality: 'Singapore',
    country: 'SG',
    timezone: 'Singapore Time (UTC+8)',
  },
  ogImage: 'https://aryanisran.github.io/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    'Aryan bin Mohamed Isran · Software developer in real-time graphics and game development',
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
    'Portfolio of Aryan bin Mohamed Isran, a Computer Science undergraduate at SIT-DigiPen Singapore focusing on Real-Time Interactive Simulation, custom 3D graphics engines with Vulkan, OpenGL, Slang, and GLSL, C++, and Unity game development.',
};

export const ABOUT_PAGE_CONTENT = {
  eyebrow: 'About · Engineering profile',
  title: 'About Aryan bin Mohamed Isran',
  lead:
    'I am a Computer Science undergraduate at SIT-DigiPen Singapore focusing on Real-Time Interactive Simulation, custom 3D graphics engines, and game development.',
  sections: [
    {
      heading: 'Background and education',
      paragraphs: [
        'I am Aryan bin Mohamed Isran, a software developer in Singapore pursuing a Bachelor of Science in Computer Science in Real-Time Interactive Simulation at SIT-DigiPen Institute of Technology Singapore. I expect to graduate in May 2028.',
        'Before DigiPen, I graduated from Singapore Polytechnic, where I worked as Assistant Programmer on Takopaki VR, a 6-month team Final Year Project.',
        'I am seeking a 12-month credit-bearing software engineering, graphics engineering, or game development internship from May 2027 to Apr 2028 to fulfill a graduation requirement.',
        PORTFOLIO_INFO.personalNote,
      ],
    },
    {
      heading: 'Core engineering focus',
      paragraphs: [
        'I build custom rendering pipelines, shaders, animation runtimes, and simulation systems from scratch.',
      ],
      bullets: [
        '3D graphics and rendering: Built a C++20, Vulkan, and Slang 3D engine in Rovue with Vulkan Memory Allocator memory management that renders 10,006 objects at 144 FPS and 1.44 ms GPU time, plus a cross-platform OpenGL and GLSL rendering stack with framebuffers, camera and GUI systems, and FreeType font rendering.',
        'Engine and pipeline tooling: Built in-editor C++, Qt6, and C# tools, including Sightline Check heatmaps, Resource Browsers with OS FileWatcher hot-reloading, Spritesheet Editors, Animator and State-Machine Editors, Animation Sequencers, and Build Size Analyzers.',
        'Systems, algorithms, and handheld hardware: Built a C++17 seam carving engine with Dynamic Programming, Greedy, and Dinic and Edmonds-Karp Graph Cut solvers, a C++20 BVH and KD-Tree spatial partitioning library, a C multiplayer arena with Cyclone DDS Security, Python CLI API pipelines, and bare-metal C and C++ Game Boy Advance games using TONC and Butano.',
      ],
    },
    {
      heading: 'Selected engineering milestones',
      paragraphs: [
        'Across school teams and solo projects, I have shipped playable builds, open-source repositories, and visualizers for desktop, WebGL, VR, and Game Boy Advance.',
      ],
      bullets: [
        'Rovue (GAM300, team of 7): As Technical Lead, built the initial Vulkan graphics pipeline, VMA memory management, the EnTT scene layer, the UUID ResourceManager with OS FileWatcher hot-reloading, the Sightline Check BVH and heatmap tool, spatial FMOD speaker emitters, CI, and Windows installers.',
        'Beat Em Up! (GAM250, team of 8): As Programmer and Graphics Champion, built the cross-platform OpenGL and GLSL rendering stack, MPEG video playback, and 2D animation editor tools.',
        'Content-Aware Seam Carving (team of 5): Built the C++17 resizing engine and Graph Cut solver, CLI benchmarks, and unit tests alongside an interactive web visualizer.',
        'Secure DDS Multiplayer Arena (team of 3): Built the OMG DDS Security key and governance setup, salted SHA-256 password checks, join and leave rate limiting, forge.c adversarial tests, the 60 Hz fixed-timestep server loop, and the arena collision map.',
        '3D Spatial Partitioning Engine (solo, CSD3151): Built a C++20 3D geometry, BVH, and bit-packed Surface Area Heuristic KD-Tree library with an OpenGL and ImGui debug scene and GoogleTest ray tests against brute-force traversal.',
        'TFT Match Notes (solo): Built a Python CLI that pulls Riot Games API data, enriches IDs with CommunityDragon, and syncs schema-adaptive Notion databases with pytest tests.',
        'Game jams and Game Boy Advance ports: Shipped Ludum Dare 49 entry Unstable Rocket and GMTK Game Jam 2020 entry WeedWhacker in WebGL, plus native Game Boy Advance projects Unstable Rocket Advance and Snake GBA.',
      ],
    },
  ],
};

export const ROVUE_CASE_STUDY_CONTENT = {
  eyebrow: 'Engineering case study · Rovue (GAM300)',
  title: 'Sightline Check BVH and Vulkan engine systems in Rovue',
  lead:
    'How I removed false back-row sightline obstructions in Rovue, a custom C++20, Vulkan, and Slang 3D venue engine, while building memory management, asset loading, and spatial audio for a 7-person team.',
  metadata: [
    { label: 'Role', value: 'Technical Lead (Team of 7 · GAM300)' },
    { label: 'Engine stack', value: 'C++20, Vulkan, Slang, Qt6, EnTT, FMOD, VMA, CMake' },
    {
      label: 'Primary focus',
      value: 'BVH diagonal wall subdivision, Sightline Check heatmap tool, VMA, ResourceManager, and FMOD',
    },
    {
      label: 'Repository access',
      value: 'The academic team repository is private. This page documents the architecture and measured benchmarks.',
    },
  ],
  problem: {
    heading: '1. Inflated wall AABBs caused false back-row obstructions',
    paragraphs: [
      'Rovue lets concert organisers build 3D venues and check whether every seat has a clear view of the stage. In Sightline Check mode, the editor shoots 11 visibility rays from each seat eye position toward stage targets against an obstacle Bounding Volume Hierarchy, rvu::math::Bvh.',
      'On the 679-seat Waterfront Traverse Seating Plan, two 20 cm-thick parapet walls behind Tier 1 Block 3 sit at roughly 22.8 degrees to the X axis. Each wall segment had a single axis-aligned bounding box, or AABB. That AABB expanded across the diagonal span and covered 7 back-row seats, Row 15 Seats 0 to 2 and Row 14 Seats 20 to 23, even though those seats stand 1.2 m to 1.5 m in front of the physical wall.',
      'Rays that started inside the inflated AABB returned a broadphase hit at distance t = 0. That marked all 11 sightline rays as blocked even though the 3D Seat View camera had a clear view of the stage.',
    ],
  },
  approach: {
    heading: '2. Diagonal-only BVH subdivision and sightline heatmap',
    paragraphs: [
      'In Scene::rebuildObstacleBvh, I added WallSubdivisionMode::DiagonalOnly. During BVH construction, it splits non-axis-aligned wall and stair segments into pieces at most 1.0 m long. Axis-aligned walls where dx = 0 or dz = 0 have zero AABB inflation, so the builder leaves them unchanged.',
      'Splitting diagonal segments to at most 1.0 m shrinks the perpendicular AABB thickness to roughly 0.35 m. That restores about 1.0 m of clearance in front of the back-row seats, so ray origins stay outside every wall bounding box.',
      'Around the BVH, I built the Sightline Check workflow in the editor. Users switch between Build mode, Sightline Check with a top-down orthographic camera, and Seat View with an in-seat perspective camera. The tool caches per-seat ray results in SightlineQualityComponent, renders a color-coded orthographic heatmap, and lists venue totals and top blocking obstacles in SightlinePanel.',
    ],
    diagramSteps: [
      {
        step: 'Venue layout',
        detail: 'Seats, walls, stairs in EnTT',
      },
      {
        step: 'DiagonalOnly split',
        detail: 'Angled walls at most 1.0 m',
      },
      {
        step: 'Obstacle BVH',
        detail: '646 primitives, 43.0 KB',
      },
      {
        step: '11-ray eval',
        detail: '7,469 rays cached per seat',
      },
      {
        step: 'Heatmap and view',
        detail: 'Heatmap and SightlinePanel',
      },
    ],
  },
  benchmarks: {
    heading: '3. Waterfront Traverse Seating Plan benchmark',
    intro:
      "These numbers come from Rovue's built-in BVH Test benchmark in Diagonal Only mode across all 679 seats at 11 rays per seat, or 7,469 rays total.",
    image: '/media/rovue-bvh-benchmark.png',
    alt: 'Rovue BVH Test debug panel showing Diagonal Only subdivision benchmark: primitives 573 to 646, BVH nodes 634 to 780, memory 36,332 to 43,048 bytes, build time 0.167 to 0.190 ms, eval time 7.820 to 8.187 ms, blocked seats 7 to 0, clear percentage 99.0% to 100.0%.',
    caption:
      'Built-in BVH Test benchmark on the Waterfront Traverse Seating Plan. Adding 6,716 bytes and 0.023 ms of build time removes all 7 false-blocked seats.',
    rows: [
      { metric: 'Obstacle primitives', before: '573', after: '646', delta: '+73 (+12.7%)' },
      { metric: 'BVH nodes', before: '634', after: '780', delta: '+146 (+23.0%)' },
      {
        metric: 'BVH memory footprint',
        before: '36.3 KB (36,332 B)',
        after: '43.0 KB (43,048 B)',
        delta: '+6.7 KB (+6,716 B)',
      },
      { metric: 'BVH build time', before: '0.167 ms', after: '0.190 ms', delta: '+0.023 ms' },
      {
        metric: 'Sightline eval time (679 seats)',
        before: '7.820 ms',
        after: '8.187 ms',
        delta: '+0.367 ms (~0.54 µs / seat)',
      },
      {
        metric: 'False-blocked seats',
        before: '7',
        after: '0',
        delta: '-7 (all false blocks removed)',
      },
      {
        metric: 'Clear percentage',
        before: '99.0% (672 seats)',
        after: '100.0% (679 seats)',
        delta: '+1.0% (+7 seats)',
      },
    ],
  },
  frameTimeCapture: {
    heading: '4. GPU frame time across 10,006 objects',
    intro:
      "This capture comes from Rovue's built-in Vulkan pass profiler on the 100-by-100 grid stress-test scene.",
    image: '/media/rovue-frame-time.png',
    alt: 'Rovue debug pass profiler capture showing 10,006 objects rendering at 144 FPS with 6.93 ms frame time and 1.44 ms total GPU time across Shadow map 0.42 ms, Off-screen view 1 0.12 ms, Scene 0.84 ms, and Tone map and panels 0.06 ms.',
    caption:
      'Built-in Vulkan pass profiler on the 10,006-object stress test at grid size 100. Frame rate is 144 FPS at 6.93 ms per frame and 1.44 ms total GPU time.',
    summary: [
      { label: 'Scene objects', value: '10,006 on the 100-by-100 stress-test grid' },
      { label: 'Frame rate', value: '144 FPS (6.93 ms frame time)' },
      { label: 'Total GPU time', value: '1.44 ms' },
    ],
    passes: [
      { pass: 'Shadow map', gpuTime: '0.42 ms' },
      { pass: 'Off-screen view 1', gpuTime: '0.12 ms' },
      { pass: 'Scene', gpuTime: '0.84 ms' },
      { pass: 'Tone map and panels', gpuTime: '0.06 ms' },
    ],
  },
  alternatives: {
    heading: '5. Alternatives considered and tradeoffs',
    items: [
      'Authoring-time JSON subdivision (rejected): Manually splitting walls in saved venue JSON files would fix only one venue, break again whenever an organiser draws a new angled wall, and add extra entries to the scene hierarchy.',
      'Exact ray-against-OBB narrowphase (deferred): When a ray starts inside an inflated AABB, broadphase returns t = 0, so the traversal would have to resume across the remaining BVH nodes after narrowphase rejects the hit. Broadphase diagonal subdivision keeps ray origins outside wall AABBs for 6.7 KB of extra memory and 0.54 µs per seat.',
    ],
  },
  otherContributions: {
    heading: '6. Other Rovue systems I built',
    items: [
      'Vulkan graphics pipeline and VMA refactor: I built the initial Vulkan setup, GLSL shader compilation, and VkGraphicsPipeline. I then replaced 1-to-1 VkDeviceMemory allocations with Vulkan Memory Allocator using VMA_ALLOCATION_CREATE_MAPPED_BIT for persistent host mapping and vmaFlushAllocation so the engine stays under the typical 4,096-allocation driver limit.',
      'EnTT scene layer and UUID ResourceManager: I built the runtime UUID-indexed ResourceManager, Resource Browser, and OS FileWatcher for live asset hot-reloading and rename or move tracking. Missing assets fall back to a default box mesh and magenta texture, and teardown releases resources without crashes.',
      'Spatial FMOD speaker emitters: I mapped VenueDocument layout speakers into spatial FMOD AudioSource emitters across the editor, viewer, attendee app, and headless RovueBake CLI. I also re-baked Esplanade Concert Hall with 1,827 seats, 5 emitters, 1,024 scan rays, and 128 reflection rays.',
      'Debug tooling, CI, and installers: I added RVU_DEBUG_DRAW 3D wireframe and line toggles, set up GitHub Actions CI, and built DigiPen TCR-compliant Inno Setup installers for RovueEditor and RovueAttendee.',
    ],
  },
};

export const CONTACT_PAGE_CONTENT = {
  eyebrow: 'Contact · Direct channels',
  title: 'Contact Aryan bin Mohamed Isran',
  lead:
    'Get in touch about May 2027 to Apr 2028 credit-bearing software engineering, real-time graphics, or game development internships, technical collaborations, or open-source projects.',
  primaryContact: {
    email: PORTFOLIO_INFO.main.email,
    location: 'Singapore (UTC+8)',
    graduation:
      'May 2028 (BSc Computer Science in Real-Time Interactive Simulation, SIT-DigiPen Singapore)',
    internshipPeriod: 'May 2027 to Apr 2028 (12-month credit-bearing graduation requirement)',
    availability:
      'Seeking credit-bearing software engineering, graphics, or game development internships from May 2027 to Apr 2028',
  },
  channels: [
    {
      label: 'Email',
      value: PORTFOLIO_INFO.main.email,
      href: `mailto:${PORTFOLIO_INFO.main.email}`,
      note: 'Use email for internship opportunities, interview scheduling, and direct engineering inquiries.',
    },
    {
      label: 'GitHub',
      value: 'github.com/aryanisran',
      href: PORTFOLIO_INFO.socials.github,
      note: 'Source repositories for Content-Aware Seam Carving, TFT Match Notes, Game Boy Advance homebrew, and game jam entries.',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/aryanisran',
      href: PORTFOLIO_INFO.socials.linkedin,
      note: 'Education history and experience summary.',
    },
    {
      label: 'Itch.io',
      value: 'aryanisran.itch.io',
      href: 'https://aryanisran.itch.io/',
      note: 'Playable WebGL builds and downloadable Game Boy Advance ROMs from game jams and hardware projects.',
    },
  ],
  inquiries: [
    'Credit-bearing software engineering, graphics programmer, or game development internship roles from May 2027 to Apr 2028.',
    'Technical questions about the Rovue Vulkan and Slang engine, the Beat Em Up! OpenGL rendering stack, the C++17 Graph Cut seam carving solver, or other projects on this site.',
    'Attribution, press, or open-source collaboration requests for public repositories under github.com/aryanisran.',
  ],
};

export const PRIVACY_PAGE_CONTENT = {
  eyebrow: 'Legal · Privacy',
  title: 'Privacy policy',
  lastUpdated: '2026-12-12',
  lead:
    "This privacy policy explains what information GitHub Pages, YouTube, and email handle when you visit Aryan bin Mohamed Isran's portfolio at https://aryanisran.github.io.",
  sections: [
    {
      heading: '1. Static hosting and no first-party tracking',
      paragraphs: [
        'This portfolio is a static website hosted on GitHub Pages. It does not set first-party tracking cookies, run analytics scripts, load advertising pixels, or collect accounts or form submissions.',
        'All interactive 3D scenes and project preview modals run in your browser and send no telemetry to any server I operate.',
      ],
    },
    {
      heading: '2. GitHub Pages server logs',
      paragraphs: [
        'GitHub, Inc. serves this site through GitHub Pages. GitHub may collect standard server log data, including your IP address, requested URL, user-agent string, and timestamp, for security, DDoS protection, and reliability under the GitHub Privacy Statement.',
      ],
    },
    {
      heading: '3. Embedded video and third-party links',
      paragraphs: [
        "When you open a project modal with a YouTube gameplay video or playlist, such as Beat Em Up! or Takopaki VR, the modal embeds the video from YouTube's youtube-nocookie.com domain. Loading that modal causes your browser to connect to YouTube and Google under their privacy policy.",
        'Links to GitHub, LinkedIn, Itch.io, and external project pages lead to third-party sites governed by their privacy policies.',
      ],
    },
    {
      heading: '4. Direct email correspondence and rights',
      paragraphs: [
        'If you email me at aryanisran@gmail.com, I use your email address and message only to reply to your inquiry, such as internship recruitment or engineering collaboration. I do not sell or share your messages with third parties.',
        'Under the Singapore Personal Data Protection Act, you may request access to, correction of, or deletion of personal correspondence you sent by emailing aryanisran@gmail.com.',
      ],
    },
  ],
};

export const NOT_FOUND_CONTENT = {
  title: 'Page not found',
  description:
    "The requested path does not exist on Aryan bin Mohamed Isran's portfolio at https://aryanisran.github.io. Use the links below to reach an active page or a machine-readable file.",
  links: [
    { label: 'Portfolio homepage', href: '/' },
    { label: 'Rovue', href: '/rovue/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Privacy policy', href: '/privacy/' },
    { label: 'llms.txt (Agent guide)', href: '/llms.txt' },
    { label: 'XML sitemap', href: '/sitemap.xml' },
  ],
};

export { PORTFOLIO_INFO, PROJECTS };
