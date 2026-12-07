export type Link = { label: string; href: string }

/** A screenshot: path under public/, its pixel size, and a caption that doubles as alt text. */
export type Shot = { src: string; w: number; h: number; alt: string }

export type Project = {
  slug: string
  name: string
  tagline: string
  url: string
  tags: string[]
  /** Where it was built, if it was built for something. */
  event?: string
  /** YouTube video id of the demo. */
  demo?: string
  links: Link[]
  highlights: { title: string; body: string }[]
  stack: string[]
  gallery?: Shot[]
}

// Copy is paraphrased from each project's own README.
export const projects: Project[] = [
  {
    slug: 'ldgb',
    name: 'Lil Dudes Go Brr',
    tagline: 'Live 1v1 crowd-cannon duels with hidden gates and real stakes on Solana.',
    url: 'https://ldgb.blackslate.me',
    tags: ['Solana', 'MagicBlock', '1v1'],
    event: 'MagicBlock Solana Blitz v10',
    demo: '4Vu_xe0hR_8',
    links: [
      { label: 'Play', href: 'https://ldgb.blackslate.me' },
      { label: 'Source', href: 'https://github.com/BlackslateLabs/lil-dudes-go-brr' },
    ],
    highlights: [
      { title: 'Hold to fire, drag to aim', body: 'The cannon only shoots while your thumb is down. Both players fire at identical copies of the same level.' },
      { title: 'Every gate is a ?', body: 'A gate stays face-down until one of your dudes touches it. Most multiply the crowd, some cut it down.' },
      { title: 'Scout and Champion', body: 'Once per fight you can privately peek at one hidden gate. Fire for eight seconds and a giant worth eight dudes marches out.' },
      { title: 'Towers, then the hall', body: 'Drop the last tower and you breach: a short rush where every dude that reaches the town hall scores.' },
      { title: 'Sealed, dealt, settled', body: 'Hidden values live in a MagicBlock Private Ephemeral Rollup, VRF deals the level, an on-chain crank runs the clock, and the result pays out on Solana by itself.' },
    ],
    stack: ['Rust', 'WASM', 'Anchor', 'MagicBlock PER', 'VRF', 'Solana', 'React', 'three.js', 'Hono', 'Postgres'],
  },
  {
    slug: 'cgs',
    name: 'Cosmic Game Sanctuary',
    tagline: 'A storefront for browser-playable indie games. Pay, own the key, play in the tab.',
    url: 'https://cgs.blackslate.me',
    tags: ['Storefront', 'Hedera', 'Agents'],
    event: 'ETHOnline 2026',
    demo: 'WyJehf7Vgb4',
    links: [
      { label: 'Visit the store', href: 'https://cgs.blackslate.me' },
      { label: 'Submission', href: 'https://ethglobal.com/showcase/cosmicgamesanctuary-da0gn' },
      { label: 'Client', href: 'https://github.com/cosmic-game-sanctuary/cgs-client' },
      { label: 'Server', href: 'https://github.com/cosmic-game-sanctuary/CGS-server' },
      { label: 'Docs', href: 'https://github.com/cosmic-game-sanctuary/CGS-docs' },
    ],
    highlights: [
      { title: 'Buy and play', body: 'Browse without an account, sign in with an email, buy, and the game boots in the same tab seconds later, unpacked from IPFS right in the browser.' },
      { title: 'Try before you buy', body: 'Play by the minute, metered from your own wallet over x402. Whatever you spent trying it comes off the price.' },
      { title: 'Publish and split', body: 'Drop a zip and watch it run before it is published. Split revenue with a team by email; a teammate with no wallet still gets paid the moment they accept.' },
      { title: 'The agent', body: 'Set a want and a ceiling on a listing, fund the agent and walk away. It watches a public Hedera topic and buys at the last responsible moment.' },
      { title: 'Your keys stay yours', body: 'The server builds the transfer; the buyer signs it in the tab. Nobody hands their wallet to a shop.' },
    ],
    stack: ['React 19', 'Vite', 'Tailwind v4', 'Hedera', 'Sepolia', 'Privy', 'x402', 'IPFS', 'Groq'],
    gallery: [
      { src: '/projects/cgs/catalog.webp', w: 1600, h: 810, alt: 'The catalog' },
      { src: '/projects/cgs/play.webp', w: 1600, h: 1000, alt: 'Deadzone on a paid trial, meter in the corner' },
      { src: '/projects/cgs/listing.webp', w: 1600, h: 1278, alt: 'A listing with its buy box, trial credit and revenue split' },
      { src: '/projects/cgs/checkout.webp', w: 1600, h: 1000, alt: 'Checkout, with trial credit taken off the price' },
      { src: '/projects/cgs/money.webp', w: 1600, h: 1360, alt: 'My money: earnings, wallet and claimable shares' },
      { src: '/projects/cgs/agent.webp', w: 1600, h: 950, alt: 'Setting up the buying agent' },
      { src: '/projects/cgs/publish.webp', w: 1600, h: 889, alt: 'Publishing starts with dropping in a build' },
      { src: '/projects/cgs/studio.webp', w: 1600, h: 1089, alt: 'A studio page with its games, ENS name and team' },
    ],
  },
]

export type Member = { name: string; links: Link[] }

export const team: Member[] = [
  { name: 'Suparno Saha', links: [{ label: 'suparno.me', href: 'https://suparno.me' }] },
  { name: 'Priyanshu Saha', links: [{ label: 'GitHub', href: 'https://github.com/Kai-972' }] },
]
