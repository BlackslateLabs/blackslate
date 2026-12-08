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
    slug: 'rage-quit',
    name: 'Rage Quit',
    tagline: 'A guaranteed exit price for prediction-market positions, backed by cash in escrow.',
    url: 'https://rage-quit.blackslate.me',
    tags: ['Solana', 'pm-AMM', 'Prediction markets'],
    event: 'Solana Perps and Prediction Markets hackathon',
    links: [
      { label: 'Live app', href: 'https://rage-quit.blackslate.me' },
      { label: 'Program on Solscan', href: 'https://solscan.io/account/4iiVL4oSLQ7fvdKpQ7vgfWMUyXeuGeZbCHsGPMnmqDNb?cluster=devnet' },
      { label: 'Source', href: 'https://github.com/BlackslateLabs/rage-quit' },
    ],
    highlights: [
      { title: 'Exit at a price you chose', body: 'An underwriter escrows USDC and sells exit rights. A holder can hand over their YES or NO at the agreed price, in cash, any time before the offer ends.' },
      { title: 'Liquidity that melts', body: 'In a pm-AMM the pool gets thinner as expiry nears, so exits get worse exactly when people want out. The floor does not move.' },
      { title: 'Two wrongs make a right', body: 'When one holder quits YES and another quits NO, the escrow ends up with a matched pair that pm-AMM redeems for a dollar inside the same transaction.' },
      { title: 'Half the collateral', body: 'The reserve only has to cover the larger side, not both. In the spec example that is $400 locked instead of $800.' },
      { title: 'The reserve is checked every time', body: 'Every buy, exercise and withdraw re-checks it on-chain, and an underwriter cannot pull cash out below it.' },
      { title: 'Try it with a burner wallet', body: 'The devnet app makes a wallet in your browser and funds it from a faucet. Buy protection, press the red button and watch the pair net through.' },
    ],
    stack: ['Rust', 'Anchor', 'Solana', 'pm-AMM', 'TypeScript', 'React', 'Vite'],
    gallery: [
      { src: '/projects/rage-quit/landing-hero.webp', w: 1440, h: 900, alt: 'The landing page: a draining lava vat over the 40 cent floor' },
      { src: '/projects/rage-quit/landing-two-wrongs.webp', w: 1440, h: 889, alt: 'Two wrongs make a right: YES and NO quit into one escrow' },
      { src: '/projects/rage-quit/landing-melt-chart.webp', w: 1440, h: 856, alt: 'The melt chart: the AMM payout falls below the floor' },
      { src: '/projects/rage-quit/landing-reserve-report.webp', w: 1440, h: 678, alt: 'The reserve inspection report: $400 required instead of $800' },
      { src: '/projects/rage-quit/market-before-quit.webp', w: 1240, h: 1440, alt: 'A live market: sell on the AMM or take the guaranteed floor' },
      { src: '/projects/rage-quit/market-melt-chart.webp', w: 720, h: 825, alt: 'The melt chart on the market page, with pool depth on the right' },
      { src: '/projects/rage-quit/market-after-quit.webp', w: 505, h: 925, alt: 'After the quit: paid in cash, pairs netted' },
      { src: '/projects/rage-quit/underwriter-desk.webp', w: 1240, h: 1875, alt: 'The underwriter desk: required reserve against the naive one' },
    ],
  },
  {
    slug: 'pinky',
    name: 'Pinky Swear',
    tagline: 'Short-term credit for AI agents. Their own wallet keeps the promise.',
    url: 'https://pinky-swear.blackslate.me',
    tags: ['Base Sepolia', 'Bloxchain', 'Agents'],
    event: 'ETHGlobal Agentic Markets',
    links: [
      { label: 'Live dashboard', href: 'https://pinky-swear.blackslate.me/#live' },
      { label: 'Submission + demo', href: 'https://ethglobal.com/showcase/pinky-swear-gcya6' },
      { label: 'Source', href: 'https://github.com/BlackslateLabs/pinky-swear' },
    ],
    highlights: [
      { title: 'Borrow without a blank cheque', body: 'No lender hands money to a bot that can send it anywhere. So for the length of the loan, the agent puts enforceable rules on its own Bloxchain account.' },
      { title: 'Routine payments go straight through', body: 'The agent signs, and a restricted Controller checks the recipient, the routine cap and the cash reserve before it relays anything.' },
      { title: 'Sensitive ones wait for the lender', body: 'Paying a new vendor becomes a time-locked request that only the lender can approve or cancel.' },
      { title: 'No quiet way out', body: 'Swapping out the Controller to dodge the rules is a visible 24-hour request, and it counts as a default.' },
      { title: 'Recovery has a ceiling', body: 'On default the lender can collect at most what is owed, and nobody gets an unchecked key. Repay, and the rules come off.' },
      { title: 'The model never touches money', body: 'Gemini picks which financing offer to take. Deterministic checks and the contracts decide every payment.' },
    ],
    stack: ['Solidity', 'Foundry', 'Bloxchain', 'Base Sepolia', 'viem', 'TypeScript', 'Gemini', 'React 19', 'Vite'],
    gallery: [
      { src: '/projects/pinky/landing.webp', w: 1280, h: 720, alt: 'The landing page' },
      { src: '/projects/pinky/live-sandbox.webp', w: 1600, h: 900, alt: 'Try to break it: a refused payment, simulated against the live contracts' },
      { src: '/projects/pinky/live-agent.webp', w: 1600, h: 900, alt: "The agent's choice of offer" },
      { src: '/projects/pinky/live-accounts.webp', w: 1600, h: 900, alt: 'Accounts A and B, read from Base Sepolia' },
      { src: '/projects/pinky/live-payments.webp', w: 1600, h: 900, alt: 'The payments feed' },
      { src: '/projects/pinky/live-loans.webp', w: 1600, h: 900, alt: 'Every loan, its state and what is still owed' },
    ],
  },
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
