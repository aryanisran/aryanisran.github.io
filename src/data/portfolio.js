export const PORTFOLIO_INFO = {
  main: {
    title: "Aryan's Portfolio",
    name: 'Aryan bin Mohamed Isran',
    email: 'aryanisran@gmail.com',
  },
  socials: {
    github: 'https://github.com/aryanisran',
    linkedin: 'https://www.linkedin.com/in/aryanisran/',
  },
  internship: {
    availabilityBadge: 'Seeking May 2027 – Apr 2028 Internships · Singapore',
    targetRoles: 'Software Engineering, Real-Time Graphics & Game Development',
    period: 'May 2027 – Apr 2028 (12 months, credit-bearing graduation requirement)',
    graduation: 'May 2028',
    location: 'Singapore (SGT / UTC+8)',
  },
  homepage: {
    title: 'Software Developer · Real-Time Graphics & Game Development',
    description:
      "Welcome to my portfolio. I am thrilled you've come to visit my showcase of work that I've compiled over the years, which includes a combination of school work and personal projects. Take a look and feel free to get in touch if you'd like to discuss potential opportunities to work together.",
  },
  about: {
    title: 'BSc Computer Science in Real-Time Interactive Simulation · SIT-DigiPen Singapore',
    description:
      "I'm a Computer Science undergraduate at SIT-DigiPen Singapore (graduating May 2028) specializing in Real-Time Interactive Simulation. I build custom 3D graphics engines, shaders, and simulation systems in C++ (Vulkan, OpenGL, Slang/GLSL) and Unity/C# — currently Technical Lead on Rovue, a custom C++20, Vulkan, and Slang 3D engine rendering a 10,006-object stress test at 144 FPS (1.44 ms GPU), after shipping a cross-platform OpenGL rhythm-action fighter. Seeking credit-bearing Software Engineering, Graphics, or Game Development internships from May 2027 to Apr 2028.",
  },
  personalNote:
    "When I'm not coding, I spend my time and money on 4 other C's: Concerts 🎟️, Cards 🎴, Climbs 🧗‍♂️, and Cats 😼",
};

export const PROJECTS = [
  {
    id: 'rovue',
    featured: true,
    tier: 'primary',
    title: 'Rovue',
    role: 'Technical Lead',
    team: 'Team of 7 · GAM300',
    accentColor: '#38bdf8',
    caseStudyUrl: '/rovue/',
    tagline:
      'Custom C++20/Vulkan/Slang 3D venue seat-preview and acoustic simulation suite for event organisers and concertgoers.',
    description:
      'A desktop venue simulation suite built on a custom C++20, Vulkan, and Slang engine with Qt6 tooling and FMOD spatial audio, enabling event organisers to author concert halls, validate seat sightlines, and bake room acoustics while letting attendees preview real 3D seat views and sound before booking.',
    contribution:
      'I built the EnTT scene architecture, UUID ResourceManager with live OS FileWatcher hot-reloading, Vulkan Memory Allocator (VMA) refactor, spatial FMOD speaker emitter mapping, and the BVH-accelerated Sightline Check heatmap tool.',
    highlights: [
      'Built the initial Vulkan setup, GLSL shader compilation, and VkGraphicsPipeline, then refactored raw 1:1 VkDeviceMemory allocations into Vulkan Memory Allocator (VMA) (to scale past typical driver allocation limits) with persistent host mapping and vmaFlushAllocation; captured 144 FPS (6.93 ms frame, 1.44 ms GPU across 4 Vulkan passes) on a 10,006-object stress test.',
      'Engineered the EnTT scene architecture, runtime UUID-indexed ResourceManager, Resource Browser, and OS FileWatcher hot-reloading with graceful fallback assets and teardown-safe lifecycle management.',
      'Built the Editor Sightline Check system: orthographic heatmap view, 11-ray stage visibility evaluator cached in SightlineQualityComponent, SightlinePanel analytics, and diagonal wall BVH subdivision eliminating 7/7 false back-row obstructions across 679 seats (7,469 rays) for +6.7 KB memory and +0.023 ms build time.',
      'Mapped VenueDocument layout speakers into spatial FMOD emitters across editor, viewer, attendee, and headless RovueBake CLI, while setting up GitHub Actions CI, RVU_DEBUG_DRAW toggles, and Inno Setup installers as Technical Lead.',
    ],
    tags: ['C++20', 'Vulkan', 'Slang', 'Qt6', 'EnTT', 'FMOD', 'CMake'],
    media: {
      video: '/media/rovue.mp4',
      animatedImage: null,
      poster: '/media/rovue-poster.png',
      fallbackTheme: 'venue',
    },
    model3d: {
      type: 'composite-rovue-venue',
      seatSrc: '/models/rovue-seat.obj',
      speakerSrc: '/models/rovue-speaker.obj',
      textureMap: '/models/rovue-venue-atlas.png',
      materialMode: 'lit',
      scale: 1,
    },
    links: [],
  },
  {
    id: 'beat-em-up',
    tier: 'primary',
    title: 'Beat Em Up!',
    role: 'Programmer & Graphics Champion',
    team: 'Team of 8 · GAM250',
    accentColor: '#ff4d8d',
    tagline:
      'Story-driven rhythm-action brawler where combat, movement, and visual impact lock to the soundtrack.',
    description:
      'A story-driven rhythm-action game blending fast-paced combat with music-driven gameplay, where battles, movement, and strikes are synchronized to the beat of the soundtrack. Built for GAM250 with a team of 8 (Team DonutDisturb), where I served as Programmer and Graphics Champion.',
    contribution:
      'I built the cross-platform OpenGL/GLSL rendering stack (shaders, framebuffers, FreeType, MPEG playback) and in-editor 2D animation pipeline tools.',
    highlights: [
      'Built the custom cross-platform OpenGL/GLSL rendering stack: sprite, GUI, line, and video shaders, framebuffers, camera and GUI systems, FreeType font rendering, and MPEG video playback.',
      'Architected the 2D animation runtime and in-editor art pipeline tools (Spritesheet Editor, Animator/State-Machine Editor, Animation Sequencer, Asset Browser, and Build Size Analyzer).',
      'Collaborated across art, audio, design, and engineering inside an 8-person DigiPen team.',
    ],
    tags: ['C++', 'OpenGL', 'GLSL', 'C#', 'CMake'],
    media: {
      video: '/media/beat-em-up.mp4',
      animatedImage: null,
      poster: '/media/beat-em-up-poster.png',
      youtubePlaylistId: 'PLFAdPNoei8MU',
      fallbackTheme: 'rhythm',
    },
    model3d: {
      type: 'procedural',
      procedural: 'beat-core',
    },
    links: [
      {
        label: 'Watch Playlist',
        url: 'https://youtu.be/playlist?list=PLFAdPNoei8MU',
        type: 'video',
      },
    ],
  },
  {
    id: 'seam-carving',
    tier: 'primary',
    title: 'Content-Aware Seam Carving',
    role: 'Algorithms & Systems Programmer',
    team: 'Team of 5 · C++17 & Web',
    accentColor: '#14b8a6',
    tagline:
      'C++17 content-aware image resizing engine comparing Dynamic Programming, Greedy, and Graph Cut solvers with a live web visualizer.',
    description:
      'A modular C++17 content-aware image resizing suite implementing Dynamic Programming, Greedy, and Graph Cut (Min-Cut / Max-Flow via Dinic and Edmonds-Karp) seam-finding algorithms, paired with empirical benchmarks and an interactive step-by-step web visualizer.',
    contribution:
      'I built the C++17 core image resizing engine and Dinic/Edmonds-Karp Graph Cut seam solver with CLI benchmarks and unit tests.',
    highlights: [
      'Built the C++17 core image resizing engine and Graph Cut (Min-Cut / Max-Flow) seam solver using Dinic and Edmonds-Karp algorithms with embedded stb_image I/O.',
      'Optimized graph data structures and max-flow traversal for lower memory overhead and faster runtime, adding CLI timing and benchmarking harnesses.',
      'Implemented the dual-gradient energy map, C++ unit test suite (test_graph_cut), and Makefile build setup for self-contained compilation.',
    ],
    tags: ['C++17', 'Algorithms', 'Graph Cut', 'Image Processing'],
    media: {
      video: '/media/seam-carving.mp4',
      animatedImage: null,
      poster: '/media/seam-carving-poster.png',
      fallbackTheme: 'rhythm',
    },
    model3d: {
      type: 'procedural',
      procedural: 'seam-grid',
    },
    links: [
      {
        label: 'Live Visualizer',
        url: 'https://aryanisran.github.io/Seam-Carving/',
        type: 'play',
      },
      {
        label: 'View Source',
        url: 'https://github.com/aryanisran/Seam-Carving',
        type: 'github',
      },
    ],
  },
  {
    id: 'tft-match-notes',
    tier: 'more',
    title: 'TFT Match Notes',
    role: 'Solo Developer',
    team: 'Personal Tool',
    accentColor: '#f59e0b',
    tagline:
      'Python CLI pipeline that syncs Teamfight Tactics matches from the Riot Games API into structured Notion review pages.',
    description:
      'An automated Python workflow that pulls recent Teamfight Tactics match history from the Riot Games API, enriches internal IDs into readable unit, trait, item, and augment names via CommunityDragon, and creates structured Notion database pages for post-game review.',
    highlights: [
      'Built a Python CLI pipeline pulling Teamfight Tactics match history from the Riot Games API with regional routing and match deduplication.',
      'Enriched internal unit, trait, item, and augment IDs into readable names via cached CommunityDragon datasets with automated patch and set parsing.',
      'Implemented schema-adaptive Notion API database syncing with automated pytest coverage.',
    ],
    tags: ['Python', 'REST API', 'CLI'],
    media: {
      video: null,
      animatedImage: null,
      poster: '/media/tft-match-notes-poster.png',
      fallbackTheme: 'vr',
    },
    model3d: {
      type: 'procedural',
      procedural: 'hex-board',
    },
    links: [
      {
        label: 'View Source',
        url: 'https://github.com/aryanisran/tft-match-notes',
        type: 'github',
      },
    ],
  },
  {
    id: 'takopaki-vr',
    tier: 'more',
    title: 'Takopaki VR',
    role: 'Assistant Programmer',
    team: 'Team of 8 · Final Year Project (6 mo)',
    accentColor: '#ffb347',
    tagline:
      'Tactile VR street-food cooking simulator where you grill, sauce, and serve takoyaki under pressure.',
    description:
      'A VR game where you prepare and serve food made as my Final Year Project in Singapore Polytechnic. I was an Assistant Programmer with a team of 8 that worked on this over the course of 6 months. Developed in Unity with C# scripts.',
    contribution:
      'I built the Unity C# VR interaction mechanics for grilling, saucing, and serving orders.',
    highlights: [
      'Built VR interaction mechanics for cooking, saucing, and serving customers in Unity.',
      'Supported multi-stage order progression and physics-based prop handling.',
      'Delivered a 6-month Final Year Project showcase in Singapore Polytechnic.',
    ],
    tags: ['Unity', 'C#', 'VR', 'Oculus / XR'],
    media: {
      video: null,
      animatedImage: null,
      poster: '/media/takopaki-vr-poster.jpg',
      youtubePlaylistId: 'PLCzr9dnZgRXKWQ97qU5MoTBd5-ZFM0Iuj',
      fallbackTheme: 'vr',
    },
    model3d: {
      type: 'fbx-takoyaki',
      src: '/models/takoyaki.fbx',
      textureMap: '/models/takoyaki-diffuse.png',
      materialMode: 'lit',
      scale: 1,
    },
    links: [
      {
        label: 'Watch Playlist',
        url: 'https://youtube.com/playlist?list=PLCzr9dnZgRXKWQ97qU5MoTBd5-ZFM0Iuj',
        type: 'video',
      },
    ],
  },
  {
    id: 'unstable-rocket',
    tier: 'more',
    title: 'Unstable Rocket',
    role: 'Programmer & 3D Artist',
    team: 'Team of 2 · Ludum Dare 49 (72h)',
    accentColor: '#ef4444',
    tagline:
      '72-hour WebGL arcade challenge built around volatile rocket physics and custom Blender 3D models.',
    description:
      'A WebGL game developed as a submission for Ludum Dare 49 with the theme of Unstable. Developed in a team of 2 within 72 hours with Unity and C#. Art assets created by me in Blender.',
    contribution:
      'I built the Blender 3D models and Unity C# thrust, bounce, and power-up gameplay loops.',
    highlights: [
      'Modeled various 3D art assets from scratch in Blender for WebGL export.',
      'Implemented erratic thrust, bounce, and power-up gameplay loops in Unity C#.',
      'Shipped a complete playable WebGL jam entry in 72 hours as a two-person team.',
    ],
    tags: ['Unity', 'C#', 'Blender', 'WebGL'],
    media: {
      video: '/media/unstable-rocket.mp4',
      animatedImage: null,
      poster: '/media/unstable-rocket-poster.png',
      fallbackTheme: 'rocket',
    },
    model3d: {
      type: 'fbx',
      src: '/models/rocket.fbx',
      enemySrc: '/models/enemy.fbx',
      materialMode: 'lit',
      scale: 1.05,
      rotation: [0.15, 0, -0.22],
      animation: 'wobble',
    },
    links: [
      {
        label: 'Play on Itch.io',
        url: 'https://aryanisran.itch.io/unstable-rocket',
        type: 'play',
      },
      {
        label: 'View Source',
        url: 'https://github.com/aryanisran/LD49',
        type: 'github',
      },
    ],
  },
  {
    id: 'unstable-rocket-advance',
    tier: 'more',
    title: 'Unstable Rocket Advance',
    role: 'Solo Developer',
    team: 'Personal Exploration',
    accentColor: '#a855f7',
    tagline:
      'Reimagining Unstable Rocket natively for Game Boy Advance hardware using C++ and Butano.',
    description:
      'A GBA game made as an exploration to learn C++ and the Butano engine.',
    highlights: [
      'Ported core arcade rocket concepts to Game Boy Advance constraints in C++.',
      'Learned fixed-point math, sprite/tile management, and hardware-friendly loops with Butano.',
      'Adapted desktop jam mechanics to handheld controls and memory limits.',
    ],
    tags: ['C++', 'Butano', 'GBA', 'Hardware'],
    media: {
      video: '/media/unstable-rocket-advance.mp4',
      animatedImage: null,
      poster: '/media/unstable-rocket-advance-poster.png',
      fallbackTheme: 'gba-rocket',
    },
    model3d: {
      type: 'composite-gba-rocket',
      src: '/models/rocket.fbx',
      consoleSrc: '/models/gba-console.fbx',
      materialMode: 'lit',
      scale: 1,
    },
    links: [
      {
        label: 'Play on Itch.io',
        url: 'https://aryanisran.itch.io/unstable-rocket-advance',
        type: 'play',
      },
      {
        label: 'View Source',
        url: 'https://github.com/aryanisran/unstable-rocket-advance',
        type: 'github',
      },
    ],
  },
  {
    id: 'weedwhacker',
    tier: 'more',
    title: 'WeedWhacker',
    role: 'Solo Developer & Artist',
    team: 'GMTK Game Jam 2020 (48h)',
    accentColor: '#4ade80',
    tagline:
      '48-hour solo jam game where spinning blades spiral "Out of Control" across stylized turf.',
    description:
      'A WebGL game developed as a submission for the GMTK Game Jam 2020 with the theme of Out of Control. Developed by myself within 48 hours with Unity and C#, art assets created with Adobe Illustrator.',
    highlights: [
      'Designed, programmed, and illustrated all 2D vector art assets solo in 48 hours.',
      'Built momentum-driven blade physics tailored to the "Out of Control" jam theme.',
      'Published playable WebGL build directly on Itch.io.',
    ],
    tags: ['Unity', 'C#', 'WebGL', 'Illustrator'],
    media: {
      video: '/media/weedwhacker.mp4',
      animatedImage: null,
      poster: '/media/weedwhacker-poster.png',
      fallbackTheme: 'jam-blade',
    },
    model3d: {
      type: 'procedural',
      procedural: 'sawblade',
    },
    links: [
      {
        label: 'Play on Itch.io',
        url: 'https://aryanisran.itch.io/weedwhacker',
        type: 'play',
      },
      {
        label: 'View Source',
        url: 'https://github.com/aryanisran/GMTK-Jam-2020',
        type: 'github',
      },
    ],
  },
  {
    id: 'snake-gba',
    tier: 'more',
    title: 'Snake GBA',
    role: 'Solo Developer',
    team: 'Personal Exploration',
    accentColor: '#f97316',
    tagline:
      'Bare-metal C implementation of classic Snake running on Game Boy Advance via TONC.',
    description:
      'A simple snake game developed for the GBA as an exploration to learn C and the TONC library.',
    highlights: [
      'Wrote low-level C gameplay and rendering routines using the TONC GBA library.',
      'Worked directly with GBA display registers, tilemaps, and input polling.',
      'Shipped a playable ROM on Itch.io.',
    ],
    tags: ['C', 'TONC', 'GBA', 'Low-Level'],
    media: {
      video: '/media/snake-gba.mp4',
      animatedImage: null,
      poster: '/media/snake-gba-poster.png',
      fallbackTheme: 'gba-snake',
    },
    model3d: {
      type: 'composite-gba-snake',
      src: '/models/gba-console.fbx',
      materialMode: 'lit',
    },
    links: [
      {
        label: 'Play on Itch.io',
        url: 'https://aryanisran.itch.io/snake-gba',
        type: 'play',
      },
      {
        label: 'View Source',
        url: 'https://github.com/aryanisran/snakegba',
        type: 'github',
      },
    ],
  },
  {
    id: 'demolition',
    tier: 'more',
    title: 'Demolition',
    role: 'Gameplay & Network Programmer',
    team: 'Team of 2 · 1-Week Module',
    accentColor: '#f43f5e',
    tagline:
      'Fast-paced Windows online multiplayer brawler built in a week with Unity and Photon.',
    description:
      'A Windows Online Multiplayer game created by a partner and me within a week as a submission for Game Programming module in Singapore Polytechnic. Developed with Unity and Photon.',
    contribution:
      'I built the Photon networking integration for matchmaking, real-time state sync, and combat physics.',
    highlights: [
      'Integrated Photon networking for synchronized real-time multiplayer matches.',
      'Implemented room matchmaking, player state replication, and combat physics.',
      'Completed end-to-end multiplayer prototype in just 7 days.',
    ],
    tags: ['Unity', 'C#', 'Photon', 'Multiplayer'],
    media: {
      video: null,
      animatedImage: null,
      poster: null,
      youtubeId: 'autDmr-LPg0',
      fallbackTheme: 'demolition',
    },
    model3d: {
      type: 'procedural',
      procedural: 'wrecking-sphere',
    },
    links: [
      {
        label: 'Watch Gameplay',
        url: 'https://youtu.be/autDmr-LPg0',
        type: 'video',
      },
    ],
  },
];
