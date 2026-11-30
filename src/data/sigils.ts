// Seven sigils hide in the house. Three open the Lantern Room.
// public/house-return.js carries its own copy of the applet sigils; keep the two in step.

export type Sigil = { id: string; name: string; glyph: string; path: string; hint: string }

export const SIGILS_TO_OPEN = 3

export const sigils: Sigil[] = [
  { id: 'ember', name: 'the Ember', glyph: '✶', path: '/music', hint: 'Where the tunes are kept.' },
  { id: 'comet', name: 'the Comet', glyph: '☄', path: '/observatory', hint: 'Among stars that turn out to be instruments.' },
  { id: 'border', name: 'the Border', glyph: '⌘', path: '/something-there-is/opening', hint: 'In the first pages of the novel.' },
  { id: 'coin', name: 'the Coin', glyph: '◈', path: '/playspace', hint: 'Somewhere in the arcade wing.' },
  { id: 'echo', name: 'the Echo', glyph: '∿', path: '/podcasts', hint: 'Where the long conversations are kept.' },
  { id: 'rain', name: 'the Rain', glyph: '☂', path: '/applets/art-mindfulness/mindfulness-sound/neon-rain-zen-walk/index.html', hint: 'Behind the Atlas door to the Quiet Rooms.' },
  { id: 'mask', name: 'the Mask', glyph: '☺', path: '/applets/speculative-ai-futures/authentic-human-simulator/index.html', hint: 'Where you practise being convincingly human.' },
]

export const hiddenRooms = [
  { title: "Wyrm's Ascent", note: 'Toy', href: '/applets/art-mindfulness/misc-toys/wyrm-s-ascent-the-dragon-pit/index.html' },
  { title: 'Celestial Forest Run', note: 'Toy', href: '/applets/art-mindfulness/misc-toys/celestial-forest-run/index.html' },
  { title: 'The Hall of Reflections', note: 'Sound and stillness', href: '/applets/art-mindfulness/mindfulness-sound/the-astral-shrine/the-hall-of-reflections/index.html' },
  { title: 'The Watercolor Journey', note: 'Visual art', href: '/applets/art-mindfulness/visual-art/the-watercolor-journey/index.html' },
  { title: 'Luminous Strands', note: 'Visual art', href: '/applets/art-mindfulness/visual-art/luminous-strands-ethereal-flow/index.html' },
  { title: 'Cosmic Infinity Engine', note: 'Visual art', href: '/applets/art-mindfulness/visual-art/cosmic-infinity-engine/index.html' },
  { title: 'AI Dream Decoder', note: 'Speculative futures', href: '/applets/speculative-ai-futures/ai-ethics-the-dilemma-engine/ai-dream-decoder/index.html' },
  { title: 'FLAMINGONE', note: 'Speculative futures', href: '/applets/speculative-ai-futures/flamingone-the-turing-test/index.html' },
  { title: 'Forever Alone', note: 'Speculative futures', href: '/applets/speculative-ai-futures/forever-alone-companion-protocol/index.html' },
  { title: "Plato's Cave", note: 'Speculative futures', href: '/applets/speculative-ai-futures/project-plato-s-cave-simulation-architect/index.html' },
  { title: 'Chronos Bridge', note: 'Speculative futures', href: '/applets/speculative-ai-futures/chronos-bridge-the-great-upload/index.html' },
  { title: 'Void Drifter', note: 'Observatory', href: '/observatory/void-drifter-event-horizon/index.html' },
  { title: 'JWST Deep Field', note: 'Observatory', href: '/observatory/jwst-deep-field-explorer/index.html' },
  { title: 'Sunset Ranch', note: 'Farm sim', href: '/applets/art-mindfulness/farming-sim/sunset-ranch-simulator/index.html' },
  { title: '#VibesOnly Tycoon', note: 'Farm sim', href: '/applets/art-mindfulness/farming-sim/vibesonly-tycoon-the-ai-influencer/index.html' },
]
