export type Project = {
  slug: string
  name: string
  tagline: string
  url: string
  tags: string[]
}

export const projects: Project[] = [
  {
    slug: 'ldgb',
    name: 'Lil Dudes Go Brr',
    tagline: 'Live 1v1 crowd-cannon duels with hidden gates and real stakes on Solana.',
    url: 'https://ldgb.blackslate.me',
    tags: ['Solana', 'MagicBlock', '1v1'],
  },
  {
    slug: 'cgs',
    name: 'Cosmic Game Sanctuary',
    tagline: 'A storefront for browser-playable indie games. Pay, own the key, play in the tab.',
    url: 'https://cgs.blackslate.me',
    tags: ['Storefront', 'Browser games'],
  },
]

export const team = ['Suparno Saha', 'Priyanshu Saha']
