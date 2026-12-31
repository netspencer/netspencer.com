/**
 * SPENCER SCHOEBEN — DIGITAL ARCHITECT ARCHIVE
 * --------------------------------------------
 * Reverse-chronological career timeline grouped by company / era.
 * Ordered NEWEST -> OLDEST so visitors start in the present and rewind back to 2007.
 *
 * NOTE: Pre-Delphi entries and select summaries are structured draft placeholders
 * ready to be refined with specific war stories, screenshots, and video clips.
 */

export const PROFILE = {
  name: 'Spencer Schoeben',
  handle: 'netspencer',
  title: 'Digital Architect',
  roleSummary: 'Founding Engineer at Delphi',
  location: 'Mill Valley, CA',
  coords: '37.9060° N, 122.5450° W',
  tagline:
    'Digital architect, systems planner, and founding engineer at Delphi — designing and building enduring software from first principles.',
  aboutCopy: [
    'I taught myself to code in middle school because I wanted to make things. Over the last twenty years that curiosity has taken me from running teen tech conferences in Palo Alto and studying computer science at Tufts to co-founding Integral Studio, leading native iOS engineering at Untapped and Magma, building Capital’s design system, and building digital minds from zero as founding engineer at Delphi.',
    'I call myself a digital architect: I care equally about the unseen structural engineering underneath a system and the calm, tactile way it feels in someone’s hands.',
  ],
  email: 'spencer@netspencer.com',
  links: [
    { label: 'What compounded (2026 essay)', href: '/writing/what-compounded/' },
    { label: 'California World', href: '/world/' },
    { label: 'Digital Mind', href: '/embed.html', external: true },
    { label: 'GitHub', href: 'https://github.com/netspencer', external: true },
    { label: 'X', href: 'https://x.com/netspencer', external: true },
  ],
}

export const TIMELINE_GROUPS = [
  {
    id: 'delphi',
    name: 'Delphi',
    role: 'Founding Engineer',
    span: '2023 – Present',
    shortYear: 'Now',
    city: 'Mill Valley, CA',
    items: [
      {
        id: 'delphi-agents',
        year: '2026',
        yearRange: 'Late 2026',
        title: 'Overnight PR Agents',
        tag: 'Autonomous Eval Loops',
        stemHeight: 68,
        headline:
          'Agents reproducing production traces, fixing code, and opening pull requests before morning.',
        constraint:
          'Autonomous coding agents only compound velocity if every proposed change is anchored to real traces and verified against regression suites before a human wakes up.',
        solution:
          'Connected Argus trace replays into an automated engineering loop: capture production failures, synthesize deterministic evals, patch and verify against the full suite, and open review-ready PRs overnight.',
        metrics: [
          { label: 'Loop', value: 'Trace → Eval → PR' },
          { label: 'Cadence', value: 'Overnight' },
        ],
        exhibitId: 'agent-pr-loop',
        articleHref: '/writing/what-compounded/',
      },
      {
        id: 'delphi-perspectives',
        year: '2026',
        yearRange: 'Fall 2026',
        title: 'Global Search & Perspectives',
        tag: 'Discovery & Multi-Mind Synthesis',
        stemHeight: 24,
        headline:
          'Turning isolated digital minds into a searchable network of lived perspectives.',
        constraint:
          'Searching across thousands of distinct minds while preserving identity — including clean pronoun attribution when multiple voices answer a single question.',
        solution:
          'Built global Search & Discover on a new real-time data platform, then evolved search results into Perspectives and dynamic profiles that invite deeper conversation.',
        metrics: [
          { label: 'Platform', value: 'Global Search' },
          { label: 'Product', value: 'Perspectives' },
        ],
        exhibitId: 'search-perspectives',
        articleHref: '/writing/what-compounded/?lens=product',
      },
      {
        id: 'delphi-rebuild',
        year: '2026',
        yearRange: 'Jan – Jul 2026',
        title: 'Argus & 12-Week Cutover',
        tag: 'Evals, Retrieval & Zero-Downtime',
        stemHeight: 74,
        headline:
          'Cutting retrieval bloat by 2/3 and executing a zero-downtime rebuild across two live products.',
        constraint:
          'Fixes were regressing weeks later, raw multi-query RAG flooded prompts with overlapping chunks, and legacy architecture slowed the whole team.',
        solution:
          'Built Argus trace-replay evals (“the Nigeria test”), fused and merged retrieval passages to cut context volume ~67%, and led a 12-week rebuild with rehearsed Debezium/Kafka replication and a zero-downtime morning cutover.',
        metrics: [
          { label: 'Context cut', value: '−67% tokens' },
          { label: 'Cutover', value: '0 downtime · 12 wks' },
        ],
        exhibitId: 'argus-cutover',
        articleHref: '/writing/what-compounded/?lens=systems',
      },
      {
        id: 'delphi-v1',
        year: '2023',
        yearRange: '2023 – 2025',
        title: '0→1 Digital Minds',
        tag: 'Ingestion, Grounding & Streaming',
        stemHeight: 30,
        headline:
          'Turning a lifetime of writing, podcasts, and video into a digital mind you can talk to.',
        constraint:
          'First engineering hire: building ingestion, chunking, RAG, voice/text streaming, and embeds together while staying inside a 3–5s human conversation budget.',
        solution:
          'Architected the core Delphi platform and retrieval stack from zero to live production, establishing how digital minds ground answers in a real person’s actual material.',
        metrics: [
          { label: 'Founding', value: 'Engineer #1' },
          { label: 'Budget', value: '3–5s human feel' },
        ],
        exhibitId: 'mind-ingest',
      },
    ],
  },
  {
    id: 'capital',
    name: 'Capital',
    role: 'Product & Design Systems Engineer',
    span: '2021 – 2022',
    shortYear: '2021',
    city: 'San Francisco',
    items: [
      {
        id: 'capital-ds',
        year: '2021',
        yearRange: '2021 – 2022',
        title: 'Founder Financial Design System',
        tag: 'Tokens & Composable Primitives',
        stemHeight: 62,
        headline:
          'Building the design system and UI primitives powering Capital’s suite for founders.',
        constraint:
          'Multiple fast-moving financial workflows carried high user stakes and strict edge cases — every shared primitive needed to feel cohesive, predictable, and calm.',
        solution:
          'Designed and engineered Capital’s shared component and token architecture alongside core founder tooling so product teams could ship rapidly without visual or structural drift.',
        metrics: [
          { label: 'System', value: 'Tokens & UI Kit' },
          { label: 'Domain', value: 'Founder Fintech' },
        ],
        exhibitId: 'design-tokens',
      },
    ],
  },
  {
    id: 'magma',
    name: 'Magma',
    role: 'iOS Engineer',
    span: '2020 – 2021',
    shortYear: '2020',
    city: 'Los Angeles',
    items: [
      {
        id: 'magma-ios',
        year: '2020',
        yearRange: '2020 – 2021',
        title: 'Native iOS From Scratch',
        tag: '0→1 Swift Architecture',
        stemHeight: 24,
        headline: 'Taking a blank Xcode project to a fluid, shipped consumer iOS application.',
        constraint:
          'Small team, rapid product iteration, and high tactile expectations where gesture feel and responsiveness defined the experience.',
        solution:
          'Architected Magma’s native iOS app from zero — networking, local caching, fluid gesture navigation, and release pipeline.',
        metrics: [
          { label: 'Built', value: '0→1 iOS App' },
          { label: 'Craft', value: 'Native Swift' },
        ],
        exhibitId: 'zero-to-one-ios',
      },
    ],
  },
  {
    id: 'untapped',
    name: 'Untapped',
    role: 'Lead iOS Engineer',
    span: '2018 – 2020',
    shortYear: '2018',
    city: 'LA / SF',
    items: [
      {
        id: 'untapped-ios',
        year: '2018',
        yearRange: '2018 – 2020',
        title: 'Offline-Resilient Mobile Sync',
        tag: 'Lead iOS Architecture',
        stemHeight: 70,
        headline: 'Leading native iOS engineering to connect talent and teams without the noise.',
        constraint:
          'Delivering smooth 60fps messaging and discovery feeds across unpredictable cellular connections without stale or conflicting state.',
        solution:
          'Led iOS architecture and local state synchronization, establishing clean reactive boundaries and optimistic caching across core mobile flows.',
        metrics: [
          { label: 'Platform', value: 'Native iOS' },
          { label: 'Scope', value: 'Lead Engineer' },
        ],
        exhibitId: 'ios-sync',
      },
    ],
  },
  {
    id: 'integral',
    name: 'Integral Studio',
    role: 'Co-Founder',
    span: '2016 – 2017',
    shortYear: '2016',
    city: 'Los Angeles',
    items: [
      {
        id: 'integral-drops',
        year: '2016',
        yearRange: '2016 – 2017',
        title: 'High-Concurrency Artist Drops',
        tag: 'Travis Scott · SZA · Commerce',
        stemHeight: 28,
        headline: 'Surviving viral artist drop spikes without melting checkout or overselling.',
        constraint:
          'A single artist post sends traffic from near-zero to tens of thousands of simultaneous requests in seconds — demanding bespoke aesthetics and bulletproof checkout.',
        solution:
          'Engineered edge-cached drop storefronts and metered checkout flows from scratch, pairing creative-studio polish with high-concurrency resilience.',
        metrics: [
          { label: 'Artists', value: 'Travis Scott, SZA' },
          { label: 'Challenge', value: 'Burst-traffic drops' },
        ],
        exhibitId: 'drop-surge',
      },
    ],
  },
  {
    id: 'tufts',
    name: 'Tufts University',
    role: 'B.S. Computer Science',
    span: '2012 – 2016',
    shortYear: '2012',
    city: 'Boston, MA',
    items: [
      {
        id: 'tufts-cs',
        year: '2012',
        yearRange: '2012 – 2016',
        title: 'Bare-Metal Systems & Algorithms',
        tag: 'C, Memory & Compilers',
        stemHeight: 60,
        headline:
          'Going down to bare metal: memory layout, concurrency, and first-principles performance.',
        constraint:
          'Bridging scrappy product intuition with deterministic low-level systems where every pointer, lock, and allocation mattered.',
        solution:
          'Built low-level systems projects in C/C++ and studied distributed fundamentals, learning to reason about software performance from first principles.',
        metrics: [
          { label: 'Degree', value: 'CS · 2016' },
          { label: 'Focus', value: 'Systems & Algos' },
        ],
        exhibitId: 'systems-core',
      },
    ],
  },
  {
    id: 'high-school',
    name: 'Teens in Tech Labs',
    role: 'CTO → CEO · Palo Alto High School',
    span: '2009 – 2012',
    shortYear: '2009',
    city: 'Palo Alto, CA',
    items: [
      {
        id: 'teens-in-tech',
        year: '2009',
        yearRange: '2009 – 2012',
        title: 'Youth Conferences & Incubator',
        tag: 'High School Builder',
        stemHeight: 24,
        headline: 'Shipping web platforms and running tech conferences before graduation.',
        constraint:
          'Balancing high school classes with real conference deadlines, sponsors, and shipping production web software on a shoestring budget.',
        solution:
          'Built and operated the web platform powering Teens in Tech conferences and incubators as CTO and later CEO, learning how product and operations hold together.',
        metrics: [
          { label: 'Role', value: 'CTO → CEO' },
          { label: 'Origin', value: 'Palo Alto' },
        ],
        exhibitId: 'early-web',
      },
    ],
  },
  {
    id: 'middle-school',
    name: 'Early Tinkering',
    role: 'Middle School · Self-Taught',
    span: '2007 – 2008',
    shortYear: '2007',
    city: 'Seattle & Palo Alto',
    items: [
      {
        id: 'view-source-origin',
        year: '2007',
        yearRange: '2007 – 2008',
        title: 'View Source on the Family Computer',
        tag: 'Where It Started',
        stemHeight: 48,
        headline: 'Taught myself to code to make pixels answer back.',
        constraint:
          'No modern toolchains or AI copilots — just View Source, broken layouts, and stubborn curiosity.',
        solution:
          'Reverse-engineered early websites line by line and picked up the habit that never left: sit next to someone with an annoyance and build a small thing that fixes it.',
        metrics: [
          { label: 'Stack', value: 'HTML / CSS / JS' },
          { label: 'Method', value: 'View Source' },
        ],
        exhibitId: 'view-source',
      },
    ],
  },
]
