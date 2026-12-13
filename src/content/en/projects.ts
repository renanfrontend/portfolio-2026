import type { ProjectCopy } from "@/features/projects/types";

export const projectsCopy: Record<string, ProjectCopy> = {
  "lunaria-plataforma-holistica": {
    title: "Lunária · Holistic Platform",
    summary:
      "A digital studio for a numerologist and tarot reader: online schedule, consultation room, tarot table, numerology chart and radionic table in one dashboard.",
    coverAlt:
      "Two screens of the platform in cream and gold: the overview with KPIs and the tarot table with a three-card spread.",
    galleryAlt: [],
    challenge:
      "The client works fully online, but her schedule, notes and session tools were spread across different apps. She needed to run a whole session in one place without losing each client's history.",
    solution:
      "A dashboard in React and strict TypeScript with seven modules: an overview with KPIs and a chart by service, a schedule filtered by service and status, a consultation room with a timer and live session notes, a tarot table with the 22 Major Arcana and three spreads, a Pythagorean numerology chart with a radar of letter frequencies, a guided radionic table protocol, and client, event and feedback management.",
    contribution:
      "Freelance project: requirements with the client, interface design, numerology calculation rules, card content and front-end development.",
    outcomes: [
      "A clickable prototype published on GitHub Pages, with demo data, to validate the flows with the client.",
      "Visual identity matching her Instagram profile.",
      "Next steps: a back end with authentication, client records protected under Brazil's data protection law (LGPD) and real video calls.",
    ],
  },
  "lunaria-ano-pessoal": {
    title: "Lunária · Personal Year",
    summary:
      "A lead funnel for a numerologist: visitors enter their name and birth date, leave their contact details and instantly see their Personal Year.",
    coverAlt:
      "Three phone screens of the calculator: the landing page, the Personal Year 5 result and the step that asks for email and WhatsApp.",
    galleryAlt: [],
    challenge:
      "Turn the client's Instagram followers into qualified leads by offering a free, mobile-friendly sample of her work.",
    solution:
      "A page in React and strict TypeScript with a two-step funnel to the result. The Pythagorean Personal Year calculation counts the cycle from the last birthday and shows the math on screen. Each of the 9 years covers work, money, love and the pattern to break. The result can be sent by WhatsApp or email, copied or printed, and a panel exports the leads as CSV.",
    contribution:
      "Freelance project: funnel copy, mobile-first design, calculation logic, cycle texts and front-end development.",
    outcomes: [
      "A complete, responsive funnel published on GitHub Pages, from the first call to action to a shareable result.",
      "Email and WhatsApp capture with Brazilian phone masking and an option for international numbers.",
      "Next steps: store the leads and send the result automatically.",
    ],
  },
  "contentforge-ia": {
    title: "ContentForge IA",
    summary:
      "A content studio for small businesses: niche, goal and tone of voice become a weekly calendar, Reels scripts, captions, Stories and a post preview.",
    coverAlt:
      "ContentForge IA screen in dark navy and cyan, with weekly calendar cards for Reels, posts and Stories.",
    galleryAlt: [],
    challenge:
      "Small business owners know they need to post, but have no time to plan content every week. The blank page becomes the biggest marketing bottleneck.",
    solution:
      "An app that turns niche, goal, tone of voice and frequency into a complete weekly plan: a clickable calendar, Reels scripts with hook, scenes and CTA, captions with hashtags, a Stories sequence and a visual post preview, with copy and download options.",
    contribution:
      "RA Labs project: product concept, interface design, content generation rules and development.",
    outcomes: [
      "Live demo and open-source code on GitHub.",
      "Six niches covered: restaurant, beauty salon, gym, pet shop, clinic and store.",
      "Foundation for RA Labs' AI content management service.",
    ],
  },
  "ideaforge-3d": {
    title: "IdeaForge 3D",
    summary:
      "Describe a business idea and get an interactive 3D product preview, prioritized features, a recommended stack, a roadmap and an investment estimate.",
    coverAlt:
      "IdeaForge 3D screen in dark navy and cyan, with 3D product modules linked to MVP, roadmap, stack and estimate.",
    galleryAlt: [],
    challenge:
      "Good ideas die because nobody can see the product, the cost and the path before investing in development.",
    solution:
      "An app that takes the idea description, product type, audience and ambition level, and builds an interactive 3D preview with modules by priority, features, stack, a phased roadmap and estimates that recalculate as scope changes.",
    contribution:
      "RA Labs project: product concept, in-browser 3D visualization, estimation rules and development.",
    outcomes: [
      "Live demo and open-source code on GitHub.",
      "Five clickable example ideas to explore with no typing.",
      "A project summary ready to copy and share.",
    ],
  },
  "barbershop": {
    "title": "Barber Shop",
    "summary": "Barbershop booking application with its original dark and purple visual identity, Google login and PostgreSQL-backed reservations.",
    "coverAlt": "Original RENANHARD Barber homepage with dark theme, purple accents and barbershop catalog.",
    "galleryAlt": [],
    "challenge": "Connect customers and barbershops while preserving the original visual identity and authentication experience.",
    "solution": "Next.js application with React and Tailwind CSS, Google authentication through NextAuth, and Prisma/PostgreSQL persistence.",
    "contribution": "Evolution of a Full Stack Week educational project. The original application remains the product foundation; commercial management features are under development and validation.",
    "outcomes": [
        "Original application available with Google login and a booking flow.",
        "Original dark and purple visual identity preserved.",
        "Management and commercial features are under development and are not represented as already deployed."
    ]
},
  "xadrez-quest": {
    title: "Xadrez Quest",
    summary:
      "An app that teaches chess from scratch: a path of short lessons, games against the computer at three levels and online challenges with WhatsApp invites.",
    coverAlt:
      "Three Xadrez Quest phone screens: the lesson path, the knight lesson with its L-shaped route drawn on the board, and a beginner-level game.",
    galleryAlt: [],
    challenge:
      "Beginners keep getting stuck on the same question: where can this piece go? Videos and written rules don't solve it. You need to see it on the board, move by move, against an opponent at your level.",
    solution:
      "A React Native and Expo app with a single codebase for Android and web. At the beginner level, the board draws the piece's route (the knight shows the whole L), asks for a second tap to confirm, and paints squares where the piece would be captured in red. The computer is a custom TypeScript engine (negamax with alpha-beta pruning, iterative deepening and capture search) whose strength and assists depend on the level. Online play uses Supabase Realtime for moves and for the list of connected players. Every move goes through SQL functions that check turn and order, and screens depend only on a port, following Clean Architecture.",
    contribution:
      "Solo project: game design of the 21 lessons, SVG chess pieces, chess engine, architecture, interface, database, tests and release.",
    outcomes: [
      "Web version published on this site and an Android APK built by GitHub Actions.",
      "Tests that validate every lesson position and check the engine on mate-in-one, hanging pieces and response time.",
      "Three levels against the computer, from beginner with hints and undo to advanced with no help.",
      "Online games with direct invites, links and 6-letter codes.",
    ],
  },
  "violao-quest": {
    title: "Violão Quest",
    summary:
      "An app that teaches acoustic guitar as a game: 6 worlds and 36 levels, from the first chord to improvisation, with ear training, timed rhythm and a chord dictionary.",
    coverAlt:
      "Three Violão Quest phone screens: the level map of the first-chords world, a strumming exercise with arrows and the G major chord lesson on the fretboard.",
    galleryAlt: [],
    challenge:
      "Self-taught guitar learners quit early: long videos, little feedback on what is right and no daily habit. The idea was to turn the study path into short levels with instant feedback on every exercise.",
    solution:
      "A React Native and Expo app with one codebase for Android, iOS and web. It has 150 exercises in six formats: explanation, quiz, ear training, building the chord on the fretboard, finding the note and playing the strum in time, with every beat graded. Lives, combos, stars, XP and a daily streak keep the habit going. All 42 sounds are synthesized by a custom script, with no recordings. The subscription uses RevenueCat behind a billing port.",
    contribution:
      "Solo project: game design, learning path, SVG fretboard diagrams, audio synthesis, architecture, interface, monetization, legal pages and release.",
    outcomes: [
      "Web version published on Vercel and an Android APK built by GitHub Actions.",
      "Dictionary of 27 playable chords, a reference tuner and a metronome.",
      "Free and Premium plans with a 7-day trial, ready for the Play Store.",
    ],
  },
  "lazuli-arcade": {
    title: "Lazuli Arcade",
    summary:
      "A casual game arcade for phones, with a lobby and two original games: Lazuli Blocks, a gem block puzzle, and Empilha, a stacking duel against a real-time opponent.",
    coverAlt:
      "Three Lazuli Arcade phone screens: the lobby with the game cards, a Lazuli Blocks move turning gems into coins and an Empilha duel clearing ten tiles.",
    galleryAlt: [
      "Three Empilha screens: a dark-theme match with tall stacks on the isometric board, the How to play rules and the victory screen with the final score.",
    ],
    challenge:
      "Build casual games that feel like native apps in a phone browser, and structure the project to grow: each new game had to plug in without touching the others or slowing down the first load.",
    solution:
      "A React shell with a lobby, hash routes and a game registry: every game implements the same contract, loads on demand and saves progress in its own localStorage namespace. Game rules are pure, deterministic TypeScript (seeded random generator), split into domain, application, infrastructure and UI layers. In Empilha, every move becomes a sequence of merges and clears that the UI animates tile by tile, and the opponent plays its own board under the same rules. The isometric board is pure CSS, and dragging runs on Pointer Events outside React's render loop.",
    contribution:
      "Solo project: game design for both games, SVG mascot and icons, architecture, UI, sound effects synthesized with Web Audio, tests and deployment. Original games, characters and code, all rights reserved.",
    outcomes: [
      "Two games published on GitHub Pages as an installable PWA that also works offline.",
      "125 automated tests for rules, saves and navigation, run in CI before every deploy.",
      "Playable by touch, mouse and keyboard, with screen reader narration, light and dark themes and reduced motion.",
      "A new game plugs in with one definition file and one line in the registry.",
    ],
  },
  "logiflow-3d": {
    title: "LogiFlow 3D",
    summary:
      "Interactive 3D distribution center for simulating operational decisions, with indicators and comparable scenarios.",
    coverAlt: "LogiFlow 3D screen with stock and throughput indicators and the isometric model of the logistics center.",
    galleryAlt: [],
    challenge:
      "Isolated spreadsheets don't always show where a bottleneck happens. The idea was to connect a spatial view of a logistics center to indicators and scenarios that can be compared, such as demand peaks and a blocked dock.",
    solution:
      "A procedural isometric scene in React Three Fiber with selectable warehouses, docks, trucks and forklifts, shipment tracking across five stages and indicators derived from the same domain functions. Rules live in Clean Architecture-inspired layers with no React dependency.",
    contribution:
      "Solo portfolio project: concept, domain modeling, interface, 3D scene, tests and deployment. It is a visual proof of concept, not connected to real facilities.",
    outcomes: [
      "Demo published on GitHub Pages with a CI pipeline.",
      "Keyboard shortcuts, sector selection through accessible HTML buttons and reduced-motion support.",
      "Fallback for browsers without WebGL.",
    ],
  },
  "visionstock-ai": {
    title: "VisionStock",
    summary:
      "E-commerce catalog proof of concept: from a product photo to an AI-filled listing, 3D warehouse slotting, storefront and XML reports.",
    coverAlt: "VisionStock registration screen with an upload area for a product photo or video and the AI-filled form.",
    galleryAlt: [],
    challenge:
      "Registering products is repetitive: title, description, category, attributes, stock and publishing to different channels. The goal was to reduce that manual work without losing human control over what gets published.",
    solution:
      "A vision model fills in the listing from a photo or a short video whose frames are extracted in the browser. The flow continues to a drag-and-drop 3D warehouse, a publishing board with per-stage requirements and XML, CSV and JSON exports. Model output is treated as untrusted input and validated with Zod.",
    contribution:
      "Solo project: layered architecture (domain, use cases, infrastructure), vision provider integration behind a replaceable port, interface, domain tests and deployment.",
    outcomes: [
      "Demo published on Vercel.",
      "Business rules tested without rendering the interface.",
      "Interchangeable AI provider (Gemini or Anthropic) behind the same interface.",
    ],
  },
  "gemini-beyond-prompts": {
    title: "Gemini Beyond Prompts",
    summary: "AI dashboard prototype combining a Google Gemini chat with document analysis (RAG) and agent screens in a single interface.",
    coverAlt: "Gemini Beyond Prompts home screen with the chat, document analysis and assistant modules.",
    galleryAlt: [],
    challenge:
      "Explore how generative AI features go beyond a prompt box: conversations with context, semantic search over your own documents and tasks carried out by agents.",
    solution:
      "A React, Vite and TypeScript application with three modules: a Google Gemini chat that keeps the conversation context, a RAG-style document library and an assistant with research, planning and execution agents inspired by LangGraph. The chat calls the API for real; document analysis and agents are interface prototypes with simulated processing, and the database for the full version (Supabase with pgvector) is already modeled.",
    contribution: "Solo study project: interface, Gemini API integration and module structure.",
    outcomes: [
      "Demo published on Vercel.",
      "Working chat with the Gemini API, using the visitor's own key.",
      "Database modeled in Supabase with pgvector for the next step: semantic search.",
    ],
  },
  "fnaf-web": {
    title: "Five Nights at Freddy's Web",
    summary: "Browser remaster of a fan project of the horror classic, with a new game engine, automated tests and continuous deployment.",
    coverAlt: "Five Nights at Freddy's Web menu showing Freddy, Bonnie, Chica and Foxy and the Start button.",
    galleryAlt: [],
    challenge:
      "The original fan project (Wendell de Sousa, 2021) no longer ran on current Node and had state bugs: timers that were never cleared, animatronics ignoring what happened and screens that did not update.",
    solution:
      "Migration to Vite 6 and React 18 and a new tick-based game engine with no setTimeout, replacing the Redux reducers and loose timers: it can be paused, restarted and tested deterministically. Behavior is closer to the original: random routes, rising difficulty and a three-phase blackout.",
    contribution:
      "Solo remaster: bug diagnosis and fixes, engine rewrite, 20 automated tests with Vitest, accessibility (keyboard, aria-label, reduced motion) and automatic deployment to GitHub Pages. Five Nights at Freddy's © Scott Cawthon; non-profit fan project.",
    outcomes: [
      "Game published on GitHub Pages, deployed on every push.",
      "Testable engine with 20 automated tests.",
      "Auto-pause when switching tabs, saved progress and keyboard shortcuts.",
    ],
  },
  "upbeats-karaoke-player": {
    title: "UP! BEATS Karaoke",
    summary:
      "Karaoke that runs in the browser: synced lyrics, real-time removal of the original vocals and a microphone with echo, all processed on the device.",
    coverAlt: "UP! BEATS karaoke mode with the original vocals removed, the voice and microphone controls, the audio visualizer and the synced lyrics filling the line being sung.",
    galleryAlt: [],
    challenge:
      "Build real karaoke without an audio server: strip the vocals from regular songs, show the lyrics on time and let people hear their own voice along with the track, without lag or feedback, in any browser.",
    solution:
      "A single Web Audio API graph mixes music and microphone. Vocals are removed by subtracting the right channel from the left, while bass and treble come back through cascaded filters outside the vocal range, with a smooth control between Original, Guide and Karaoke. Synced lyrics come from LRCLIB and can be calibrated by tapping the line being sung, with the offset saved per song. The microphone has a compressor, echo and two modes: speakers (with echo cancellation) and headphones.",
    contribution:
      "Personal project: audio engine, integration with the iTunes (search and previews) and LRCLIB (lyrics) APIs, lyric calibration, playback of local files, a three-language interface and automatic deployment to GitHub Pages.",
    outcomes: [
      "Published on GitHub Pages, deployed on every push.",
      "Vocal removal and microphone processed in the browser, with no server.",
      "Interface in Portuguese, English and Spanish.",
    ],
  },
  "manor-escape": {
    title: "Manor Escape",
    summary: "A Victorian escape room playable in the browser, with four chained puzzles and an interactive 3D safe.",
    coverAlt: "Grandfather clock puzzle in Manor Escape, with a Roman-numeral dial, hour and minute controls and the hint button.",
    galleryAlt: [],
    challenge: "Model a game with a non-linear flow, timer, hints and saved progress without scattering rules across the interface.",
    solution:
      "Game flow in an XState state machine, UI state in Zustand with persistence, a 3D safe in React Three Fiber and puzzles validated by pure functions, all organized with Clean Architecture.",
    contribution: "Solo study project: architecture, interface, 3D scene, unit tests and a full end-to-end walkthrough with Playwright.",
    outcomes: ["Game published on GitHub Pages.", "Reloading the page keeps the game progress."],
  },
  "escudo-cidadao": {
    title: "Escudo Cidadão",
    summary: "A B2C cybersecurity application that helps everyday people protect themselves from online fraud.",
    coverAlt: "Escudo Cidadão dashboard with a security score and link checker in dark mode.",
    galleryAlt: [],
    challenge: "Make anti-scam features, such as checking suspicious links, accessible to non-technical people.",
    solution:
      "A React, TypeScript and Material UI interface with a security score dashboard, link checking and monitoring, backed by a dedicated Node.js and Express API.",
    contribution: "Solo project: full frontend, Node.js API and deployment on Netlify (frontend) and Render (API).",
    outcomes: ["Application published and publicly accessible.", "Environment-based configuration to switch between local and production APIs."],
  },
  "aster-ct": {
    title: "Aster Centro Terapêutico",
    summary: "Institutional website for a therapy clinic, with a blog, contact options and SEO and privacy care.",
    coverAlt: "Home page of the Aster Centro Terapêutico website.",
    galleryAlt: [],
    challenge: "Present the clinic and its services in a welcoming way and make it easy for patients and families to get in touch.",
    solution:
      "A responsive landing page with light and dark themes, a gallery of the facilities, a blog with article pages and sharing, a contact form, a cookie consent banner, sitemap and Open Graph metadata.",
    contribution: "Built the complete website, from layout to deployment.",
    outcomes: ["Website published on GitHub Pages.", "Sitemap, robots and Open Graph configured for search and sharing."],
  },
  "helios-lab": {
    title: "HELIOS Lab",
    summary: "Playable fixed-camera suspense and horror prototype where the puzzles are real physical systems simulated in the browser.",
    coverAlt: "Double pendulum console in HELIOS Lab, with the chaotic trajectory on a green screen, energy and frequency telemetry and three gauges.",
    galleryAlt: [],
    challenge:
      "Build puzzles that depend on real physics, such as a chaotic double pendulum and fluid convection, with no game engine and running smoothly in the browser.",
    solution:
      "Vite and strict TypeScript with no runtime dependencies: a custom pseudo-3D Canvas 2D renderer, fully procedural Web Audio sound and numerical integrators (Runge-Kutta 4) isolated in a pure domain layer, also used by calibration scripts.",
    contribution:
      "Solo study project: layered architecture, physics simulations, renderer, audio and automated playtest scripts. The final build is a single HTML file.",
    outcomes: ["Three playable physical systems: double pendulum, centrifuge and Galton board.", "Physics domain testable without DOM or Canvas."],
  },
  gascontrol: {
    title: "GasControl",
    summary: "Interface for managing gas consumption in residential buildings, with KPIs, charts, meters and alerts.",
    coverAlt: "GasControl dashboard with meter, reading and alert indicators and a consumption chart.",
    galleryAlt: [],
    challenge: "Give visibility into each building's gas consumption and alerts through an interface that is simple to operate.",
    solution:
      "A React and TypeScript dashboard with KPIs, a daily consumption chart, meter and alert screens, protected routes, a collapsible sidebar and light, dark or system themes.",
    contribution: "Solo frontend project. It runs on a mocked API; backend integration and E2E tests are the next steps.",
    outcomes: ["Complete interface for all planned flows, running on simulated data."],
  },
};
