/**
 * Registry of Dynamic Articles on netspencer.com.
 * Adding a new dynamic article here surfaces it on the landing page and across
 * article navigation automatically.
 */

export const ARTICLES = [
  {
    slug: 'what-compounded',
    href: '/writing/what-compounded/',
    title: 'What compounded',
    subtitle: '2026 at Delphi',
    date: 'December 2026',
    year: '2026',
    readMinutes: 31,
    exhibitCount: 8,
    featured: true,
    dek: 'From a January harness built to replay a single customer complaint to a twelve-week rebuild, global search, Perspectives, and agents opening pull requests before morning.',
    arcStops: [
      'Jan · Argus',
      'Mar · The rebuild',
      'Jul · Cutover',
      'Aug · Search & data',
      'Fall · Perspectives',
      'Dec · The agent loop',
    ],
    lenses: [
      { id: 'full', label: 'Full essay' },
      { id: 'systems', label: 'Systems & architecture' },
      { id: 'product', label: 'Product & craft' },
      { id: 'leadership', label: 'Leadership & bets' },
      { id: 'highlights', label: 'Quick scan' },
    ],
  },
]
