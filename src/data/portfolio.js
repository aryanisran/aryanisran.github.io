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
    availabilityBadge: 'Seeking May 2027 to Apr 2028 internships · Singapore',
    targetRoles: 'Software engineering, real-time graphics, and game development',
    period: 'May 2027 to Apr 2028 (12-month credit-bearing graduation requirement)',
    graduation: 'May 2028',
    location: 'Singapore (UTC+8)',
  },
  homepage: {
    title: 'Software developer · Real-time graphics and game development',
    description:
      'Portfolio of Aryan bin Mohamed Isran, covering custom 3D graphics engines, systems programming, and game projects.',
  },
  about: {
    title: 'BSc Computer Science in Real-Time Interactive Simulation · SIT-DigiPen Singapore',
    description:
      "I'm a Computer Science undergraduate in Real-Time Interactive Simulation at SIT-DigiPen Singapore, graduating in May 2028. I build custom 3D graphics engines, shaders, and simulation systems in C++, Vulkan, OpenGL, Slang, GLSL, and Unity with C#. As Technical Lead on Rovue, I work on a C++20, Vulkan, and Slang 3D engine that renders a 10,006-object stress test at 144 FPS and 1.44 ms GPU time; previously, I built the cross-platform OpenGL rendering stack for a rhythm-action game. Seeking a 12-month credit-bearing software engineering, graphics, or game development internship from May 2027 to Apr 2028.",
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
      'A custom C++20, Vulkan, and Slang 3D venue editor and acoustic simulation tool for concert organisers and attendees.',
    description:
      'Rovue is a desktop venue simulation app built on a custom C++20, Vulkan, and Slang engine with Qt6 tools and FMOD spatial audio. Event organisers build concert halls, check seat sightlines, and bake room acoustics. Attendees preview 3D seat views and room sound before booking.',
    contribution:
      'I built the EnTT scene layer, the UUID ResourceManager with OS FileWatcher hot-reloading, the Vulkan Memory Allocator refactor, FMOD speaker emitter mapping, and the BVH Sightline Check heatmap tool.',
    highlights: [
      'Built the initial Vulkan setup, GLSL shader compilation, and VkGraphicsPipeline, then replaced 1-to-1 VkDeviceMemory allocations with Vulkan Memory Allocator using persistent host mapping and vmaFlushAllocation to stay under driver allocation limits. On a 10,006-object stress test, the renderer runs at 144 FPS with 6.93 ms frame time and 1.44 ms GPU time across 4 Vulkan passes.',
      'Built the EnTT scene layer, UUID-indexed ResourceManager, Resource Browser, and OS FileWatcher hot-reloading. Missing assets fall back to a default box mesh and magenta texture, and shutdown releases all resources without crashes.',
      'Built the Editor Sightline Check tool with an orthographic heatmap view, an 11-ray stage visibility check cached in SightlineQualityComponent, and SightlinePanel reports. Added diagonal wall BVH subdivision that removed all 7 false back-row obstructions across 679 seats and 7,469 rays for 6.7 KB more memory and 0.023 ms more build time.',
      'Mapped VenueDocument layout speakers to spatial FMOD emitters across the editor, viewer, attendee app, and headless RovueBake CLI, and set up GitHub Actions CI, RVU_DEBUG_DRAW toggles, and Inno Setup installers.',
    ],
    tags: ['C++20', 'Vulkan', 'Slang', 'Qt6', 'EnTT', 'FMOD', 'CMake'],
    media: {
      video: '/media/rovue.mp4',
      animatedImage: null,
      poster: '/media/rovue-poster.webp',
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
    role: 'Programmer and Graphics Champion',
    team: 'Team of 8 · GAM250',
    accentColor: '#ff4d8d',
    tagline:
      'A rhythm-action brawler where combat and movement trigger on the soundtrack beat.',
    description:
      'Beat Em Up! is a rhythm-action game where movement, attacks, and enemy timing match the soundtrack beat. Our 8-person DigiPen team, Team DonutDisturb, built it for GAM250, and I worked as Programmer and Graphics Champion.',
    contribution:
      'I built the cross-platform OpenGL and GLSL rendering stack, including shaders, framebuffers, FreeType text, and MPEG video playback, along with the in-editor 2D animation tools.',
    highlights: [
      'Built the cross-platform OpenGL and GLSL rendering stack, including sprite, GUI, line, and video shaders, framebuffers, camera and GUI systems, FreeType font rendering, and MPEG video playback.',
      'Built the 2D animation runtime and five editor tools: the Spritesheet Editor, the Animator and State-Machine Editor, the Animation Sequencer, the Asset Browser, and the Build Size Analyzer.',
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
      type: 'stage-beat-em-up',
      heroSprite: '/models/beat-em-up-hero.webp',
      enemySprite: '/models/beat-em-up-enemy.webp',
    },
    links: [
      {
        label: 'Watch playlist',
        url: 'https://youtu.be/playlist?list=PLFAdPNoei8MU',
        type: 'video',
      },
    ],
  },
  {
    id: 'seam-carving',
    tier: 'primary',
    title: 'Content-Aware Seam Carving',
    role: 'Algorithms and Systems Programmer',
    team: 'Team of 5 · C++17 and Web',
    accentColor: '#14b8a6',
    tagline:
      'A C++17 image resizing engine that compares Dynamic Programming, Greedy, and Graph Cut seam solvers alongside a web visualizer.',
    description:
      'Content-Aware Seam Carving is a C++17 image resizing program with Dynamic Programming, Greedy, and Graph Cut seam-finding solvers using Dinic and Edmonds-Karp max-flow algorithms. The repository includes CLI benchmarks and a step-by-step web visualizer.',
    contribution:
      'I built the C++17 image resizing engine and the Dinic and Edmonds-Karp Graph Cut seam solver with CLI benchmarks and unit tests.',
    highlights: [
      'Built the C++17 image resizing engine and the Min-Cut and Max-Flow Graph Cut seam solver using Dinic and Edmonds-Karp algorithms with embedded stb_image file I/O.',
      'Reduced graph memory use and max-flow traversal time, and added CLI timing and benchmarking commands.',
      'Implemented the dual-gradient energy map, the test_graph_cut C++ unit test suite, and the Makefile build.',
    ],
    tags: ['C++17', 'Algorithms', 'Graph Cut', 'Image Processing'],
    media: {
      video: '/media/seam-carving.mp4',
      animatedImage: null,
      poster: '/media/seam-carving-poster.webp',
      fallbackTheme: 'rhythm',
    },
    model3d: {
      type: 'procedural',
      procedural: 'seam-grid',
    },
    links: [
      {
        label: 'Live visualizer',
        url: 'https://aryanisran.github.io/Seam-Carving/',
        type: 'play',
      },
      {
        label: 'View source',
        url: 'https://github.com/aryanisran/Seam-Carving',
        type: 'github',
      },
    ],
  },
  {
    id: 'utility-ai-football',
    tier: 'more',
    title: 'Utility AI Football Simulation',
    role: 'AI and Engine Programmer',
    team: 'Team of 4 · C++ and SFML',
    accentColor: '#22c55e',
    tagline:
      'An 11v11 C++ football simulation comparing Utility AI with influence maps against a Greedy AI baseline.',
    description:
      'Utility AI Football Simulation is a C++ and SFML simulation where two 4-4-2 teams play 11v11 matches. Agents score passes, through balls, lobs, dribbles, shots, and clearances using a 32×18 influence map and a 16×9 SpatialGrid. The app includes a live Utility AI weight editor and a toggleable Greedy AI baseline.',
    contribution:
      'I built the C++ simulation loop, 3D ball physics, SpatialGrid range queries, the Greedy AI baseline, match stat logging, and the live Utility AI weight editor.',
    highlights: [
      'Built the C++ simulation loop, 3D parabolic ball physics (ground passes, lobs, crosses, and shots), and the 16×9 SpatialGrid for neighbor and pressure range queries.',
      'Implemented the live Utility AI weight editor with 14 weights per team, the Greedy AI baseline, and per-match stat logging.',
      'Benchmarked Utility AI vs. Greedy AI across 10 matched 3-minute simulations (60 Hz fixed tick, medians): Utility AI completed 61 passes vs. 38 (+61%), attempted 35 lobs and 54 through balls vs. 0, had 91 turnovers vs. 110 (-17%), and held possession longer (2.02 s vs. 1.65 s). Greedy AI scored more goals per match (8 vs. 3) by rushing shots instead of building play.',
      'Ran 22 agents, the SpatialGrid, and the influence map at 4.06 μs/tick median (p95 7.7 μs).',
    ],
    tags: ['C++', 'SFML', 'Utility AI', 'Influence Maps'],
    media: {
      video: '/media/utility-ai-football.mp4',
      animatedImage: null,
      poster: '/media/utility-ai-football-poster.webp',
      fallbackTheme: 'venue',
    },
    model3d: {
      type: 'stage-football-ai',
    },
    links: [],
  },
  {
    id: 'dds-arena',
    tier: 'more',
    title: 'Secure DDS Multiplayer Arena',
    role: 'Security and Systems Programmer',
    team: 'Team of 3 · C and Cyclone DDS',
    accentColor: '#06b6d4',
    tagline:
      'A C multiplayer arena game built with Eclipse Cyclone DDS, OMG DDS Security, client-side prediction, and an adversarial test tool.',
    description:
      'Secure DDS Multiplayer Arena is a 5-player real-time C arena game built with Eclipse Cyclone DDS, OMG DDS Security, and a GLFW and OpenGL client. Players move, dash with afterimages, and shoot with client-side prediction and server reconciliation over authenticated DDS topics.',
    contribution:
      'I built the OMG DDS Security key setup and authentication, the forge.c security test tool, the 60 Hz server loop, and the arena collision map.',
    highlights: [
      'Wrote gen_keys.sh to generate Identity and Permissions CAs and signed governance.p7s and permissions.p7s files, and added per-identity salted SHA-256 password checks in security.c.',
      'Added username anti-impersonation checks, join and leave rate limiting, and the forge.c adversarial test tool run by test_security.sh to check rogue certificates, bad passwords, topic permissions, and input floods.',
      'Replaced the server busy-wait loop with a 60 Hz fixed-timestep loop and built the grid collision map in map.c shared by server checks and client-side prediction.',
    ],
    tags: ['C', 'Cyclone DDS', 'OpenGL', 'Networking', 'Security'],
    media: {
      video: '/media/dds-arena.mp4',
      animatedImage: null,
      poster: '/media/dds-arena-poster.webp',
      fallbackTheme: 'dds-arena',
    },
    model3d: {
      type: 'stage-dds-arena',
    },
    links: [],
  },
  {
    id: 'spatial-partitioning',
    tier: 'more',
    title: '3D Spatial Partitioning Engine',
    role: 'Solo Developer',
    team: 'CSD3151 · C++20 and OpenGL',
    accentColor: '#8b5cf6',
    tagline:
      'A C++20 3D geometric intersection, BVH, and Surface Area Heuristic KD-Tree ray-query library with an OpenGL and ImGui debug scene.',
    description:
      '3D Spatial Partitioning Engine is a C++20 collision and ray-query library with 3D geometric shapes, a Bounding Volume Hierarchy, a Surface Area Heuristic KD-Tree, and an OpenGL and ImGui debug scene.',
    highlights: [
      'Implemented 3D geometric shapes and intersection tests for Ray, Segment, Line, Plane, Triangle, Aabb, Sphere, and Frustum, plus Ritter bounding spheres.',
      'Built a top-down Bvh and a bit-packed SAH KdTree. In the OpenGL and ImGui debug scene, the KdTree indexes 257,091 triangles into 86,549 nodes at depth 20.',
      'Tested KdTree ray hits against brute-force traversal in GoogleTest random-ray suites and switched ray-triangle intersection math to double precision so boundary rays match.',
    ],
    tags: ['C++20', 'OpenGL', 'KD-Tree', 'BVH', 'ImGui'],
    media: {
      video: '/media/spatial-partitioning.mp4',
      animatedImage: null,
      poster: '/media/spatial-partitioning-poster.webp',
      fallbackTheme: 'spatial-partitioning',
    },
    model3d: {
      type: 'stage-spatial-partitioning',
    },
    links: [],
  },
  {
    id: 'takopaki-vr',
    tier: 'more',
    title: 'Takopaki VR',
    role: 'Assistant Programmer',
    team: 'Team of 8 · Final Year Project (6 mo)',
    accentColor: '#ffb347',
    tagline:
      'A Unity VR cooking game where players grill, sauce, and serve takoyaki orders.',
    description:
      'Takopaki VR is a Unity and C# VR cooking game built by an 8-person team over 6 months for my Final Year Project at Singapore Polytechnic. I worked as an Assistant Programmer on the project.',
    contribution:
      'I built the Unity C# VR interaction mechanics for grilling, saucing, and serving orders.',
    highlights: [
      'Built the VR interaction mechanics in Unity and C# for grilling, saucing, and serving takoyaki.',
      'Implemented multi-stage order progression and physics-based prop handling.',
      'Shipped the playable VR build with an 8-person team at the end of the 6-month Singapore Polytechnic Final Year Project.',
    ],
    tags: ['Unity', 'C#', 'VR', 'Oculus / XR'],
    media: {
      video: '/media/takopaki-vr.mp4',
      animatedImage: null,
      poster: '/media/takopaki-vr-poster.jpg',
      youtubePlaylistId: 'PLCzr9dnZgRXKWQ97qU5MoTBd5-ZFM0Iuj',
      fallbackTheme: 'vr',
    },
    model3d: {
      type: 'fbx-takoyaki',
      src: '/models/takoyaki.fbx',
      textureMap: '/models/takoyaki-diffuse.webp',
      catSrc: '/models/takopaki-cat.fbx',
      catTextureMap: '/models/takopaki-cat-diffuse.png',
      materialMode: 'lit',
      scale: 1,
    },
    links: [
      {
        label: 'Watch playlist',
        url: 'https://youtube.com/playlist?list=PLCzr9dnZgRXKWQ97qU5MoTBd5-ZFM0Iuj',
        type: 'video',
      },
    ],
  },
  {
    id: 'tft-match-notes',
    tier: 'more',
    title: 'TFT Match Notes',
    role: 'Solo Developer',
    team: 'Personal project',
    accentColor: '#f59e0b',
    tagline:
      'A Python CLI that pulls Teamfight Tactics matches from the Riot Games API into Notion review pages.',
    description:
      'TFT Match Notes is a Python CLI that fetches recent Teamfight Tactics matches from the Riot Games API, maps internal IDs to readable unit, trait, item, and augment names using CommunityDragon data, and writes structured Notion database pages for post-game review.',
    highlights: [
      'Built a Python CLI that fetches Teamfight Tactics match history from the Riot Games API with regional routing and match deduplication.',
      'Mapped internal unit, trait, item, and augment IDs to readable names using cached CommunityDragon datasets with automated patch and set parsing.',
      'Built schema-adaptive Notion API database syncing with automated pytest tests.',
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
        label: 'View source',
        url: 'https://github.com/aryanisran/tft-match-notes',
        type: 'github',
      },
    ],
  },
  {
    id: 'unstable-rocket',
    tier: 'more',
    title: 'Unstable Rocket',
    role: 'Programmer and 3D Artist',
    team: 'Team of 2 · Ludum Dare 49 (72h)',
    accentColor: '#ef4444',
    tagline:
      'A 72-hour Unity WebGL arcade game with unstable rocket physics and Blender 3D models.',
    description:
      'Unstable Rocket is a Unity and C# WebGL game built by a team of 2 in 72 hours for Ludum Dare 49 under the "Unstable" theme. I modeled the 3D assets in Blender and wrote gameplay systems.',
    contribution:
      'I modeled the 3D assets in Blender and wrote the Unity C# thrust, bounce, and power-up gameplay loops.',
    highlights: [
      'Modeled the rocket, enemy, and game 3D assets in Blender and exported them for WebGL.',
      'Wrote the erratic thrust, bounce, and power-up gameplay loops in Unity and C#.',
      'Shipped the playable WebGL build in 72 hours with a teammate for Ludum Dare 49.',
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
        label: 'View source',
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
    team: 'Personal project',
    accentColor: '#a855f7',
    tagline:
      'A Game Boy Advance port of Unstable Rocket written in C++ with the Butano engine.',
    description:
      'Unstable Rocket Advance is a Game Boy Advance game written in C++ with the Butano engine to learn handheld development.',
    highlights: [
      'Ported the rocket arcade gameplay from Unstable Rocket to Game Boy Advance hardware in C++.',
      'Implemented fixed-point math, sprite and tile management, and game loops using Butano.',
      'Adapted desktop jam controls and mechanics to Game Boy Advance buttons and memory limits.',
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
        label: 'View source',
        url: 'https://github.com/aryanisran/unstable-rocket-advance',
        type: 'github',
      },
    ],
  },
  {
    id: 'weedwhacker',
    tier: 'more',
    title: 'WeedWhacker',
    role: 'Solo Developer and Artist',
    team: 'GMTK Game Jam 2020 (48h)',
    accentColor: '#4ade80',
    tagline:
      'A 48-hour solo Unity WebGL game where spinning blades build unstable momentum.',
    description:
      'WeedWhacker is a Unity and C# WebGL game I built solo in 48 hours for GMTK Game Jam 2020 under the "Out of Control" theme. I drew the 2D art assets in Adobe Illustrator.',
    highlights: [
      'Designed, programmed, and illustrated all 2D vector art assets solo in 48 hours.',
      'Wrote momentum-driven blade physics for the "Out of Control" jam theme.',
      'Published the playable WebGL build on Itch.io.',
    ],
    tags: ['Unity', 'C#', 'WebGL', 'Illustrator'],
    media: {
      video: '/media/weedwhacker.mp4',
      animatedImage: null,
      poster: '/media/weedwhacker-poster.png',
      fallbackTheme: 'jam-blade',
    },
    model3d: {
      type: 'stage-weedwhacker',
    },
    links: [
      {
        label: 'Play on Itch.io',
        url: 'https://aryanisran.itch.io/weedwhacker',
        type: 'play',
      },
      {
        label: 'View source',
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
    team: 'Personal project',
    accentColor: '#f97316',
    tagline:
      'A C implementation of Snake for the Game Boy Advance using the TONC library.',
    description:
      'Snake GBA is a Game Boy Advance Snake game I wrote in C with the TONC library to learn bare-metal hardware programming.',
    highlights: [
      'Wrote the gameplay and rendering code in C using the TONC Game Boy Advance library.',
      'Configured Game Boy Advance display registers, tilemaps, and button input polling.',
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
        label: 'View source',
        url: 'https://github.com/aryanisran/snakegba',
        type: 'github',
      },
    ],
  },
];
