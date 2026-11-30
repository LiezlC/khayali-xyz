export type AtlasStop = { title: string; note: string; href: string }
export type AtlasDoor = { title: string; description: string; href: string; kind: string; colour: string; inside?: AtlasStop[] }

export const atlasDoors: AtlasDoor[] = [
  { title: 'The Room That Remembers', description: 'Notes, fragments, and echoes that refused to be lost.', href: '/applets/art-mindfulness/memory-pattern-games/the-memory-loom/index.html', kind: 'memory · applet', colour: 'amber', inside: [{"title":"Lumina","note":"A memory game in light.","href":"/applets/art-mindfulness/memory-pattern-games/lumina-light-memory-game/index.html"},{"title":"The Neural Cartographer","note":"Map how a machine remembers.","href":"/applets/speculative-ai-futures/the-neural-cartographer-ai-memory-simulation/index.html"},{"title":"Synapse","note":"The living book.","href":"/applets/speculative-ai-futures/synapse-the-living-book/index.html"}] },
  { title: 'The Machine Garden', description: 'Where code tends, grows, guesses, and sometimes dreams.', href: '/applets/art-mindfulness/mindfulness-sound/eco-link-cyber-druid-interface/index.html', kind: 'machine · garden', colour: 'emerald', inside: [{"title":"Symbiosis","note":"Establish a neural handshake.","href":"/applets/speculative-ai-futures/symbiosis-human-ai-resonance/index.html"},{"title":"Cyber-Homestead OS","note":"Node: BARN_01.","href":"/applets/speculative-ai-futures/beyond-automation-ai-lab-simulator/cyber-homestead-os/index.html"},{"title":"AI Dog Translator","note":"Decoding the bark.","href":"/applets/speculative-ai-futures/ai-dog-translator-decoding-the-bark/index.html"}] },
  { title: 'Farm, Soil & Signal', description: 'Observations from the ground and the quiet in between.', href: '/saraloosa', kind: 'farm · field notes', colour: 'yellow', inside: [{"title":"BitSoil Farm","note":"Turn digital noise into soil.","href":"/applets/art-mindfulness/farming-sim/bitsoil-farm-the-digital-detox/index.html"},{"title":"Sunday Braai Simulator","note":"Everyone has an opinion about the fire.","href":"/applets/art-mindfulness/farming-sim/sunday-braai-simulator/index.html"}] },
  { title: 'The Midnight Workshop', description: 'Tools, tinkering, and half-finished things that might yet work.', href: '/playspace', kind: 'making · applets', colour: 'purple', inside: [{"title":"OmniCanvas","note":"Many engines, one unruly canvas.","href":"/applets/omnicanvas/index.html"},{"title":"The Observatory","note":"A star map of instruments.","href":"/observatory"}] },
  { title: 'Quiet Rooms', description: 'Space to pause, breathe, and be with your thoughts.', href: '/applets/art-mindfulness/mindfulness-sound/neon-rain-zen-walk/index.html', kind: 'stillness · sound', colour: 'blue', inside: [{"title":"Cosmic Sanctuary","note":"Breathe somewhere very large.","href":"/applets/art-mindfulness/mindfulness-sound/cosmic-sanctuary/index.html"},{"title":"The Mystic Doorway","note":"A door that opens inward.","href":"/applets/art-mindfulness/mindfulness-sound/the-mystic-doorway/index.html"}] },
]

export const atlasTrails: { title: string; intro: string; colour: string; stops: AtlasStop[] }[] = [
  {
    title: 'Things That Remember Us', intro: 'Echoes, keepsakes, and the quiet after we have gone.', colour: 'pink',
    stops: [
      { title: 'The Memory Loom', note: 'Weave what remains.', href: '/applets/art-mindfulness/memory-pattern-games/the-memory-loom/index.html' },
    ],
  },
  {
    title: 'Machines Trying to Understand People', intro: 'Learning, guessing, dreaming in code and circuits.', colour: 'purple',
    stops: [
      { title: 'Authentic Human Simulator', note: 'Avoid detection. Be cringe.', href: '/applets/speculative-ai-futures/authentic-human-simulator/index.html' },
      { title: 'Symbiosis', note: 'Establish a neural handshake.', href: '/applets/speculative-ai-futures/symbiosis-human-ai-resonance/index.html' },
    ],
  },
  {
    title: 'Farm, Soil & Signal', intro: 'Roots, rhythms, animals, weather, and the data in between.', colour: 'amber',
    stops: [
      { title: 'BitSoil Farm', note: 'Turn digital noise into fertile soil.', href: '/applets/art-mindfulness/farming-sim/bitsoil-farm-the-digital-detox/index.html' },
      { title: 'Saraloosa', note: 'The physical place beneath the signal.', href: '/saraloosa' },
      { title: 'Cyber-Homestead OS', note: 'Node: BARN_01.', href: '/applets/speculative-ai-futures/beyond-automation-ai-lab-simulator/cyber-homestead-os/index.html' },
    ],
  },
]

export const randomDoors = [
  ...atlasDoors.map((door) => door.href),
  '/observatory', '/worldworkshop', '/creative', '/data-dragons',
  '/applets/art-mindfulness/misc-toys/orbital-bistro-edge-of-the-void/index.html',
  '/applets/speculative-ai-futures/mobius-data-self-referential-consciousness/index.html',
]
