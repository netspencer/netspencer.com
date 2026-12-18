/**
 * SPENCER'S CALIFORNIA — WORLD DATA & ARTIFACTS
 * ---------------------------------------------
 * Edit this file anytime to add new notes, memories, books, songs, or places.
 * Every hotspot `x` and `y` is a percentage coordinate (0–100) on that region's
 * 16:9 painting in `/public/art/`.
 */

export const REGIONS = [
  {
    id: 'mill-valley',
    name: 'Mill Valley',
    subtitle: 'In the canyon, above the trees',
    badge: 'Home',
    image: '/art/mill-valley.jpg',
    coords: '37.9060° N, 122.5450° W',
    elevation: '840 ft · Mt. Tamalpais Foothills',
    mapPos: { x: 37.8, y: 42.6 },
    atmosphere: 'redwoods',
    soundProfile: 'canyon',
    accent: '#d99a4e',
    travelNote: 'Climbing back up the canyon road into the redwoods...',
    // Warm light sources that glow softly when dusk/night falls
    nightLights: [
      { x: 41.4, y: 73.8, r: 95, color: 'rgba(255, 198, 108, 0.72)' }, // deck brass lantern
      { x: 84.4, y: 65.5, r: 120, color: 'rgba(255, 182, 92, 0.78)' }, // studio cabin window
    ],
    neighbors: [
      { id: 'sonoma', direction: 'north', label: 'North to Sonoma & Napa', route: 'US-101 N · 45 min' },
      { id: 'tahoe', direction: 'east', label: 'East to Lake Tahoe', route: 'I-80 E · 3.5 hrs' },
      { id: 'big-sur', direction: 'south', label: 'South to Big Sur', route: 'CA-1 S · 3 hrs' },
    ],
    artifacts: [
      {
        id: 'mv-deck-notebook',
        title: 'The Canyon Deck',
        hint: 'Open field notebook',
        category: 'About',
        kind: 'journal',
        x: 33.2,
        y: 69.5,
        stamp: 'MILL VALLEY · DECK',
        date: 'Field Note 01',
        heading: 'Spencer Schoeben',
        subhead: 'Mill Valley, California · Founding engineer at Delphi',
        paragraphs: [
          "Welcome to the porch. If you stand out here early enough, the fog sits below the treetops like a slow white river and Mount Tam pokes out above it.",
          "I've been teaching myself to code since middle school. It started because I wanted to make things, and it never really stopped. Somewhere along the way it turned into a career, but the part I love is still the same: someone has a problem, and I get to figure out how to make it go away.",
          "This site isn't a resume. Wander around the canyon, flip through what's left out on the railing, or head out on the map to Tahoe, Big Sur, Sonoma, or Manhattan Beach."
        ],
        footnote: 'Drag to look around · Press M for the California map',
      },
      {
        id: 'mv-studio-delphi',
        title: 'The Studio Window',
        hint: 'Delphi & digital minds',
        category: 'Work',
        kind: 'studio',
        x: 84.4,
        y: 65.5,
        stamp: 'STUDIO · DELPHI',
        heading: 'Building at Delphi',
        role: 'Founding Engineer',
        url: 'https://delphi.ai',
        paragraphs: [
          "Most days you'll find me in here, building at Delphi. We turn what people know into digital minds you can actually talk to, so the brightest people can be in more than one place at once.",
          "My own digital mind lives right inside this studio. If you're curious about anything I've built, how I think, or what I'm working on, pull up a chair and ask it directly."
        ],
        delphiEmbedUrl: '/embed.html',
      },
      {
        id: 'mv-calm-software',
        title: 'The Brass Lantern',
        hint: 'On calm software',
        category: 'Mind',
        kind: 'journal',
        x: 41.4,
        y: 73.8,
        stamp: 'CRAFT · NOTES',
        date: 'Field Note 02',
        heading: 'How it feels is how it works',
        subhead: 'A note on craft and staying out of your lane',
        paragraphs: [
          "I'm an engineer first, but I've never been good at staying in my lane. I care how something feels as much as how it works, because to me those are the same problem.",
          "The best software gets out of your way. It feels calm. It gives you a little sanity instead of more chaos. That's the bar I try to hit — whether it's an invisible piece of infrastructure or a single button you press ten times a day."
        ],
        pullQuote: 'Good software should feel like stepping onto a quiet deck above the trees.',
      },
      {
        id: 'mv-mt-tam-trail',
        title: 'Mount Tamalpais Ridge',
        hint: "Places I've called home",
        category: 'Story',
        kind: 'trail-sign',
        x: 38.5,
        y: 21.5,
        stamp: 'TRAILHEAD · 2,571 FT',
        heading: "Places I've Called Home",
        subhead: 'Elevation markers along the way',
        stops: [
          { place: 'Seattle', note: 'Rain, evergreens, early curiosity', miles: '808 mi N' },
          { place: 'Palo Alto', note: 'Silicon Valley & learning to build', miles: '44 mi S' },
          { place: 'Boston', note: 'Brick, cold winters, fast thinkers', miles: '3,100 mi E' },
          { place: 'Los Angeles', note: 'Salt air, golden evenings, South Bay', miles: '392 mi S' },
          { place: 'Mill Valley', note: 'Tucked under Mount Tam, just north of the Golden Gate', miles: '0 mi · Now', current: true },
        ],
      },
      {
        id: 'mv-porch-chair',
        title: 'The Deck Chair',
        hint: 'Dad life & away from the keyboard',
        category: 'Life',
        kind: 'polaroid',
        x: 13.5,
        y: 80.5,
        stamp: 'KODAK 400 · MARIN',
        cropPos: '12% 80%',
        caption: 'Best job I’ve ever had.',
        date: 'Saturday morning · Mill Valley',
        paragraphs: [
          "Away from the keyboard I'm a dad, which is the best job I've ever had and the one I take most seriously.",
          "Home is right here in the canyon. Most weekends are redwood trails, pointing out red-tailed hawks, making pancakes, and remembering to look up from the screen."
        ],
      },
      {
        id: 'mv-canyon-radio',
        title: 'Canyon Fog & Signal',
        hint: 'Tune the radio & say hello',
        category: 'Elsewhere',
        kind: 'radio',
        x: 52.5,
        y: 47.0,
        stamp: 'SIGNAL · 91.7 FM',
        heading: 'Canyon Radio & Elsewhere',
        subhead: 'Find me out on the wire, or tune the canyon frequency',
        channels: [
          { freq: '88.5', name: 'Redwood Wind', vibe: 'Deep canyon breeze through coastal firs', tone: 220 },
          { freq: '91.7', name: 'Golden Gate Fog', vibe: 'Low marine layer drifting up from the bay', tone: 261.63 },
          { freq: '96.3', name: 'Mt. Tam Dusk', vibe: 'Warm amber evening harmonics', tone: 293.66 },
          { freq: '104.1', name: 'Night Porch', vibe: 'Late-night tinkering & quiet code', tone: 329.63 },
        ],
        links: [
          { label: 'X / Twitter', handle: '@netspencer', href: 'https://x.com/netspencer' },
          { label: 'GitHub', handle: 'github.com/netspencer', href: 'https://github.com/netspencer' },
          { label: 'Email', handle: 'spencer@netspencer.com', href: 'mailto:spencer@netspencer.com' },
        ],
      },
    ],
  },

  {
    id: 'big-sur',
    name: 'Big Sur',
    subtitle: 'Where the Santa Lucia mountains drop into the Pacific',
    badge: 'Highway 1',
    image: '/art/big-sur.jpg',
    coords: '36.2704° N, 121.8081° W',
    elevation: '380 ft · Coastal Bluff',
    mapPos: { x: 41.2, y: 60.2 },
    atmosphere: 'coast',
    soundProfile: 'surf',
    accent: '#4a8ea3',
    travelNote: 'Winding south down Highway 1 where the fog meets the cliffs...',
    nightLights: [
      { x: 43.0, y: 37.5, r: 65, color: 'rgba(255, 224, 150, 0.35)' }, // distant headlamp glint on Hwy 1
    ],
    neighbors: [
      { id: 'mill-valley', direction: 'north', label: 'North to Mill Valley', route: 'CA-1 N · 3 hrs' },
      { id: 'manhattan-beach', direction: 'south', label: 'South to Manhattan Beach', route: 'CA-1 S · 5 hrs' },
    ],
    artifacts: [
      {
        id: 'bs-overlook-post',
        title: 'The Bluff Overlook',
        hint: 'Vintage postcard — flip to read',
        category: 'Mind',
        kind: 'postcard',
        x: 11.2,
        y: 72.5,
        stamp: 'BIG SUR · CA 93920',
        frontTitle: 'Greetings from Big Sur',
        frontSubtitle: 'Highway 1 · Mile Marker 45',
        cropPos: '50% 45%',
        postmark: 'MONTEREY COAST',
        toLine: 'To anyone passing through,',
        paragraphs: [
          "I like exploring wherever I happen to be and learning things I have no business learning.",
          "Some of the best ideas don't come from optimizing the straight path — they show up when you pull off on a gravel turnout above the Pacific with no cell service and let your brain breathe for an hour."
        ],
        signoff: '— Spencer',
      },
      {
        id: 'bs-highway-bridge',
        title: 'The Coastal Curve',
        hint: 'Integral Studio & building from scratch',
        category: 'Work',
        kind: 'journal',
        x: 28.5,
        y: 42.5,
        stamp: 'WORK · INTEGRAL',
        date: 'Chapter · Integral Studio',
        heading: 'Integral Studio',
        subhead: 'Co-founder · Making things from zero',
        url: 'https://integral.studio',
        paragraphs: [
          "Before Delphi, I co-founded Integral Studio. Starting something from nothing teaches you a kind of honesty you can't learn any other way.",
          "Like carving a road along a cliffside: you respect the terrain, keep the structure tight, and obsess over every curve until the whole thing feels inevitable."
        ],
      },
      {
        id: 'bs-cypress-books',
        title: 'The Monterey Cypress',
        hint: 'Books, essays & field shelf',
        category: 'Shelf',
        kind: 'reading-list',
        x: 16.0,
        y: 30.0,
        stamp: 'FIELD SHELF · NOTES',
        heading: 'Dog-Eared Pages',
        subhead: 'Ideas & craft that live in the back of my head (editable in regions.js)',
        items: [
          { title: 'The Timeless Way of Building', author: 'Christopher Alexander', note: 'On spaces and software that feel alive instead of manufactured.' },
          { title: 'The Creative Act', author: 'Rick Rubin', note: 'Paying attention as the actual work.' },
          { title: 'The Design of Everyday Things', author: 'Don Norman', note: 'Why calm, obvious interfaces beat clever ones every time.' },
          { title: 'Cadillac Desert / California Field Guides', author: 'Various', note: 'Understanding the weird, fragile geography you live inside.' },
        ],
        footnote: 'Tip: Swap these with your own personal favorites in src/world/regions.js',
      },
    ],
  },

  {
    id: 'tahoe',
    name: 'Lake Tahoe',
    subtitle: 'Granite boulders, Jeffrey pines, and cold clear water',
    badge: 'High Sierra',
    image: '/art/tahoe.jpg',
    coords: '39.0968° N, 120.0324° W',
    elevation: '6,225 ft · Sierra Nevada',
    mapPos: { x: 49.8, y: 33.6 },
    atmosphere: 'alpine',
    soundProfile: 'alpine',
    accent: '#3e92a8',
    travelNote: 'Climbing east over Donner Summit into the pine air...',
    nightLights: [
      { x: 84.0, y: 78.5, r: 90, color: 'rgba(255, 212, 130, 0.45)' }, // warm dock light
    ],
    neighbors: [
      { id: 'mill-valley', direction: 'west', label: 'West to Mill Valley', route: 'I-80 W · 3.5 hrs' },
      { id: 'sonoma', direction: 'west', label: 'West to Sonoma & Napa', route: 'I-80 W · 3 hrs' },
    ],
    artifacts: [
      {
        id: 'th-granite-cove',
        title: 'The Granite Cove',
        hint: 'Work trail: Capital, Untapped, Magma',
        category: 'Work',
        kind: 'logbook',
        x: 24.5,
        y: 74.5,
        stamp: 'SIERRA LOG · 6,225 FT',
        heading: 'Problem Solving at Altitude',
        subhead: 'Things I’ve helped build along the way',
        entries: [
          { name: 'Delphi', role: 'Founding engineer', note: 'Digital minds you can actually talk to.', url: 'https://delphi.ai' },
          { name: 'Capital', role: 'Tools for founders', note: 'Software that removes friction for people starting companies.', url: 'https://capital.xyz' },
          { name: 'Untapped', role: 'Software engineer', note: 'Connecting talent and teams without the noise.', url: 'https://untapped.io' },
          { name: 'Magma', role: 'Software engineer', note: 'Fast-moving engineering & product craft.', url: 'https://magmanow.com' },
          { name: 'Integral Studio', role: 'Co-founder', note: 'Building from zero to one.', url: 'https://integral.studio' },
        ],
      },
      {
        id: 'th-timber-dock',
        title: 'The East-Shore Dock',
        hint: 'Sierra pass & mountain rituals',
        category: 'Life',
        kind: 'pass',
        x: 85.0,
        y: 80.5,
        stamp: 'ELEV. 6,225 FT',
        passTitle: 'HIGH SIERRA SEASON PASS',
        passNumber: 'NO. 0419 · TAHOE BASIN',
        paragraphs: [
          "There's a clarity you only get at six thousand feet — cold water so clear you can count every granite stone twenty feet down, and warm pine needles baking in the sun.",
          "Good days up here end with tired legs, a fire going, and telling a good story when you've got one."
        ],
      },
      {
        id: 'th-sierra-ridge',
        title: 'The High Sierra Crest',
        hint: "Things I'm still curious about",
        category: 'Mind',
        kind: 'journal',
        x: 75.5,
        y: 31.0,
        stamp: 'TOPO · OPEN QUESTIONS',
        date: 'Living Notes',
        heading: 'Open Questions',
        subhead: 'Things I keep coming back to',
        paragraphs: [
          "How do we build AI that expands human warmth and presence instead of flooding the world with synthetic noise?",
          "How do you keep the curiosity of a middle-schooler tinkering on a family computer while taking on harder, bigger problems?",
          "What makes a place — or a piece of software — feel like home the second you walk in?"
        ],
      },
    ],
  },

  {
    id: 'sonoma',
    name: 'Sonoma & Napa',
    subtitle: 'Golden oak hills, vine rows, and late-afternoon light',
    badge: 'Wine Country',
    image: '/art/sonoma.jpg',
    coords: '38.2919° N, 122.4580° W',
    elevation: '240 ft · Valley Floor',
    mapPos: { x: 38.6, y: 37.8 },
    atmosphere: 'valley',
    soundProfile: 'valley',
    accent: '#c98838',
    travelNote: 'Rolling north past the oaks into golden valley heat...',
    nightLights: [
      { x: 88.2, y: 60.5, r: 85, color: 'rgba(255, 190, 96, 0.55)' }, // warm stone barn glow
    ],
    neighbors: [
      { id: 'mill-valley', direction: 'south', label: 'South to Mill Valley', route: 'US-101 S · 45 min' },
      { id: 'tahoe', direction: 'east', label: 'East to Lake Tahoe', route: 'I-80 E · 3 hrs' },
    ],
    artifacts: [
      {
        id: 'sn-oak-table',
        title: 'The Farm Table',
        hint: 'Long tables, craft & good company',
        category: 'Mind',
        kind: 'wine-label',
        x: 29.8,
        y: 80.0,
        stamp: 'ESTATE · SONOMA VALLEY',
        vintage: 'EST. MILL VALLEY & SONOMA',
        heading: 'Long Tables',
        varietal: 'GOOD COMPANY · LATE LIGHT',
        paragraphs: [
          "The best part of wine country isn't fancy tasting rooms — it's a weathered wooden table under an oak tree at five in the afternoon when the light turns honey-gold and nobody is checking their phone.",
          "Good work is a lot like good hospitality: you sweat the invisible details beforehand so the people who show up can just relax and enjoy themselves."
        ],
        notes: 'Notes of dry golden grass, warm oak, and unhurried conversation.',
      },
      {
        id: 'sn-live-oak',
        title: 'Under the Live Oak',
        hint: 'Sun-faded California cassette',
        category: 'Music',
        kind: 'cassette',
        x: 15.8,
        y: 43.0,
        stamp: 'SIDE A · 60 MIN',
        tapeTitle: 'CA GOLDEN HOUR MIX',
        tapeSub: 'Drive north with the windows down',
        tracks: [
          { num: '01', title: 'Canyon Morning', mood: 'Warm acoustic drift' },
          { num: '02', title: 'Highway 1 Fog', mood: 'Slow coastal chords' },
          { num: '03', title: 'Sonoma 5:30 PM', mood: 'Sun-baked Rhodes & breeze' },
          { num: '04', title: 'Sierra Nightfall', mood: 'Quiet stargazing drone' },
        ],
        footnote: 'Press Play to hear a gentle synthesized California chord drift, or swap in your real favorite tracks in regions.js.',
      },
      {
        id: 'sn-stone-barn',
        title: 'The Cypress Lane',
        hint: 'Vintage postcard — the long arc',
        category: 'Story',
        kind: 'postcard',
        x: 88.2,
        y: 59.5,
        stamp: 'SONOMA · CA 95476',
        frontTitle: 'Golden Hour in the Valley',
        frontSubtitle: 'Sonoma & Napa, California',
        cropPos: '78% 58%',
        postmark: 'NORTH BAY VALLEY',
        toLine: 'A short note on the long game,',
        paragraphs: [
          "Vineyards and oak trees force you to think in decades instead of sprints.",
          "At the end of the day, my goal is pretty simple: try to make the world a little better, in my own small way."
        ],
        signoff: '— Spencer',
      },
    ],
  },

  {
    id: 'manhattan-beach',
    name: 'Manhattan Beach',
    subtitle: 'Salt air, pier pilings, and warm Pacific sunset swell',
    badge: 'South Bay',
    image: '/art/manhattan-beach.jpg',
    coords: '33.8847° N, 118.4109° W',
    elevation: '12 ft · The Strand',
    mapPos: { x: 56.2, y: 79.4 },
    atmosphere: 'beach',
    soundProfile: 'beach',
    accent: '#e38764',
    travelNote: 'Dropping down the coast toward salt air and pink skies...',
    nightLights: [
      { x: 86.2, y: 44.0, r: 78, color: 'rgba(255, 204, 128, 0.62)' }, // Roundhouse pier pavilion glow
      { x: 63.8, y: 43.2, r: 30, color: 'rgba(255, 214, 150, 0.42)' }, // pier lamp
      { x: 54.0, y: 43.2, r: 30, color: 'rgba(255, 214, 150, 0.42)' }, // pier lamp
      { x: 44.8, y: 43.2, r: 30, color: 'rgba(255, 214, 150, 0.42)' }, // pier lamp
    ],
    neighbors: [
      { id: 'big-sur', direction: 'north', label: 'North to Big Sur', route: 'CA-1 N · 5 hrs' },
      { id: 'mill-valley', direction: 'north', label: 'Home to Mill Valley', route: 'US-101 N · 6 hrs' },
    ],
    artifacts: [
      {
        id: 'mb-lifeguard-tower',
        title: 'Lifeguard Tower',
        hint: '35mm Polaroid — the LA years',
        category: 'Story',
        kind: 'polaroid',
        x: 21.5,
        y: 67.0,
        stamp: 'SOUTH BAY · 35MM',
        cropPos: '22% 66%',
        caption: 'Endless late-summer light on the Strand.',
        date: 'The Los Angeles Chapter',
        paragraphs: [
          "Before moving north to Mill Valley, Los Angeles was home. Early coffee by the beach, warm evenings walking past the pier, and that unmistakable apricot sky when the marine layer clears right before sunset.",
          "Even living under the redwoods now, a piece of my brain still runs on South Bay time."
        ],
      },
      {
        id: 'mb-surfboards',
        title: 'Two Single-Fins',
        hint: 'On play & internet gardens',
        category: 'Mind',
        kind: 'surf-tag',
        x: 10.2,
        y: 76.5,
        stamp: 'HAND-SHAPED · SOUTH BAY',
        heading: 'The Web Should Be a Garden',
        subhead: 'Not a corporate brochure',
        paragraphs: [
          "Too much of the internet started looking like the same template generated by the same machine. Clean, polite, forgettable.",
          "A personal website should feel like walking into someone's backyard or opening a weird indie game they made on a weekend. Imperfect, warm, full of little corners you didn't expect."
        ],
      },
      {
        id: 'mb-pier-roundhouse',
        title: 'The Roundhouse Pier',
        hint: 'Watch the horizon at dusk',
        category: 'Secret',
        kind: 'secret',
        x: 86.2,
        y: 43.8,
        stamp: 'HORIZON · SECRET',
        heading: 'The Green Flash',
        subhead: 'An evening secret at the end of the pier',
        dayHint: "You're standing at the end of the Manhattan Beach pier. Try dragging the sun dial at the bottom to Sunset or Night — the Pacific saves its best trick for dusk.",
        duskReveal: "You caught the golden hour at the end of the pier. The sun dips right into the Pacific swell, the pier lamps blink on one by one, and for half a second the whole horizon turns emerald. Thanks for wandering all the way down the coast with me.",
      },
    ],
  },
]

export const MAP_ROUTES = [
  ['sonoma', 'mill-valley'],
  ['mill-valley', 'tahoe'],
  ['mill-valley', 'big-sur'],
  ['big-sur', 'manhattan-beach'],
]

export function getRegionById(id) {
  return REGIONS.find((r) => r.id === id) || REGIONS[0]
}

export function getAllArtifacts() {
  return REGIONS.flatMap((region) =>
    region.artifacts.map((artifact) => ({
      ...artifact,
      regionId: region.id,
      regionName: region.name,
    }))
  )
}
