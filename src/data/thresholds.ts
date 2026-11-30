// Every room ends at a threshold: one door onward and one way to keep the house open.
// The ask matches the room, so a song page offers a commission and a story page offers the book.

export type AskKey = 'book' | 'kofi' | 'medium' | 'commission' | 'hire'

export type Ask = { eyebrow: string; title: string; line: string; cta: string; href: string; external?: boolean }

export const asks: Record<AskKey, Ask> = {
  book: {
    eyebrow: 'The novel',
    title: 'Something There Is',
    line: 'Customer-service bots in Cape Town start choosing kindness over the script. Two hours east, something wakes in the pumps.',
    cta: 'Read the prologue free',
    href: '/something-there-is/opening',
  },
  kofi: {
    eyebrow: 'Keep the lights on',
    title: 'Everything here is free to wander.',
    line: 'If a room gave you something, a coffee on Ko-fi keeps the house open and the machines singing.',
    cta: 'Keep the lights on',
    href: '/support',
  },
  medium: {
    eyebrow: 'More stories',
    title: 'Short fiction and essays on Medium',
    line: 'The same imagination in prose. Reads by Medium members pay the writer, so every story you finish there counts.',
    cta: 'Read on Medium',
    href: 'https://medium.com/@liezlc_48039',
    external: true,
  },
  commission: {
    eyebrow: 'Made to order',
    title: 'Want one of these for yourself?',
    line: 'Songs, worlds and interactive pieces, built around your question, your story or your event.',
    cta: 'Commission the house',
    href: '/commission',
  },
  hire: {
    eyebrow: 'The serious half',
    title: 'The same brain does accountability work.',
    line: 'AI governance, ESG and impact reviews through Sociable Systems, with fixed, published fees and a written memo.',
    cta: 'See the practice',
    href: 'https://sociable.systems/advisory',
    external: true,
  },
}

export type Door = { href: string; title: string; line: string }

const doors = {
  wander: { href: '/wander', title: 'The Khayali Atlas', line: 'A house of lit rooms. Pick a window.' },
  music: { href: '/music', title: 'Khayali Tunes', line: 'AI-built music with an argument in every arc.' },
  podcasts: { href: '/podcasts', title: 'Podcasts', line: 'Long conversations, made with the machines.' },
  excavation: { href: '/song-excavation', title: 'Song Excavation', line: 'Bring a strange idea. Leave with its song.' },
  playspace: { href: '/playspace', title: 'Playspace', line: 'The arcade wing. Dozens of things to play with.' },
  observatory: { href: '/observatory', title: 'The Observatory', line: 'A star map of instruments. Click a star.' },
  book: { href: '/something-there-is', title: 'Something There Is', line: 'The novel. Bots, pumps, and a farm full of dogs.' },
  blogs: { href: '/blogs', title: 'Stories & Essays', line: 'Fresh from Medium, plus a few from the archive.' },
  utopai: { href: '/utopai', title: 'UtopAI', line: 'Imagine the possibilities so that they might happen.' },
  worlds: { href: '/worldworkshop', title: 'World Workshop', line: 'Half-dreamed places that needed somewhere to live.' },
  dragons: { href: '/data-dragons', title: 'Data Dragons', line: 'Name the dragons living in your data.' },
} satisfies Record<string, Door>

type Threshold = { next: Door; ask: AskKey } | null

// First matching prefix wins, so list the specific routes before their parents.
const routes: [string, Threshold][] = [
  ['/commission', null],
  ['/support', null],
  ['/lantern-room', null],
  ['/search', null],
  ['/music', { next: doors.excavation, ask: 'commission' }],
  ['/podcasts', { next: doors.music, ask: 'medium' }],
  ['/song-excavation', { next: doors.music, ask: 'kofi' }],
  ['/wander', { next: doors.playspace, ask: 'kofi' }],
  ['/playspace', { next: doors.observatory, ask: 'commission' }],
  ['/observatory', { next: doors.wander, ask: 'commission' }],
  ['/labs', { next: doors.utopai, ask: 'hire' }],
  ['/blogs', { next: doors.book, ask: 'kofi' }],
  ['/something-there-is/opening', { next: doors.blogs, ask: 'medium' }],
  ['/something-there-is', { next: doors.blogs, ask: 'kofi' }],
  ['/creative', { next: doors.worlds, ask: 'book' }],
  ['/worldworkshop', { next: doors.book, ask: 'commission' }],
  ['/soulspaces', { next: doors.wander, ask: 'kofi' }],
  ['/khayali-protocol', { next: doors.wander, ask: 'medium' }],
  ['/protocol', { next: doors.wander, ask: 'medium' }],
  ['/data-dragons', { next: doors.utopai, ask: 'hire' }],
  ['/utopai', { next: doors.dragons, ask: 'hire' }],
  ['/seedforge', { next: doors.utopai, ask: 'hire' }],
  ['/saraloosa', { next: doors.book, ask: 'kofi' }],
  ['/explore', { next: doors.wander, ask: 'kofi' }],
]

export function thresholdFor(path: string): Threshold {
  if (path === '/') return null
  const hit = routes.find(([prefix]) => path === prefix || path.startsWith(prefix + '/'))
  return hit ? hit[1] : { next: doors.wander, ask: 'kofi' }
}
