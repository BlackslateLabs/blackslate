export type Project = {
  slug: string
  name: string
  tagline: string
  url: string
  tags: string[]
  repo?: string
}

export const projects: Project[] = [
  {
    slug: 'ldgb',
    name: 'Lil Dudes Go Brr',
    tagline: 'Live 1v1 crowd-cannon duels with hidden gates and real stakes on Solana.',
    url: 'https://ldgb.blackslate.me',
    tags: ['Solana', 'MagicBlock', '1v1'],
    repo: 'https://github.com/BlackslateLabs/lil-dudes-go-brr',
  },
  {
    slug: 'cgs',
    name: 'Cosmic Game Sanctuary',
    tagline: 'A storefront for browser-playable indie games. Pay, own the key, play in the tab.',
    url: 'https://cgs.blackslate.me',
    tags: ['Storefront', 'Browser games'],
  },
]

export type Member = {
  name: string
  links: { label: string; href: string }[]
}

export const team: Member[] = [
  { name: 'Suparno Saha', links: [{ label: 'suparno.me', href: 'https://suparno.me' }] },
  { name: 'Priyanshu Saha', links: [{ label: 'GitHub', href: 'https://github.com/Kai-972' }] },
]
