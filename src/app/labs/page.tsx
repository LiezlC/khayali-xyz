import { pageMeta } from '@/lib/pageMeta';

export const metadata = pageMeta("/labs", "The Labs", "Where the odd methods live: multi-model dialogues, thinking instruments, and experiments that stay up even when they fail.");

const rooms = [
  { title: 'UtopAI', line: 'Imagine the possibilities so that they might happen. A sourced record of AI possibilities, and a studio to shape your first experiment.', kind: 'The possibility lab', href: '/utopai' },
  { title: 'The Observatory', line: 'A star map of instruments, from warp drives to quantum foam. Click a star and something starts moving.', kind: 'Nine instruments', href: '/observatory' },
  { title: 'The Khayali Protocol', line: 'Notes on how the long dialogues with the machines work, written while they were happening.', kind: 'Method, in the open', href: '/khayali-protocol' },
  { title: 'Data Dragons', line: 'Name the dragons living in your data. Five failure modes of real data systems, run live against your own case.', kind: 'Diagnostic', href: '/data-dragons' },
  { title: 'Matter Compilers & Seed Architectures', line: 'Every claim graded from demonstrated to extrapolation, with the Diamond Age question underneath: seed or feed.', kind: 'Graded futures', href: '/seedforge' },
  { title: 'World Workshop', line: 'Collaborative worldbuilding, including Project Aethel, and the half-dreamed places that needed somewhere to live.', kind: 'Worldbuilding', href: '/worldworkshop' },
  { title: 'Playspace', line: 'The arcade wing. Dozens of things to play with, and OmniCanvas stacking the visual engines as live layers.', kind: 'Play', href: '/playspace' },
  { title: 'Stories & Essays', line: 'Fresh fiction and essays from Medium, plus the early essays that started the house.', kind: 'Writing', href: '/blogs' },
  { title: 'The complete archive', line: 'Every document across every room, all 300 and more, searchable in one place.', kind: 'Everything', href: '/explore' },
];

export default function LabsPage() {
  return (
    <div className="house-library">
      <div className="library-heading" style={{ paddingTop: 80 }}>
        <p className="threshold-eyebrow threshold-eyebrow-gold" style={{ marginBottom: 18 }}>The Labs</p>
        <h1>Where the odd methods live.</h1>
        <p>Long dialogues with several models at once, and instruments for thinking about things too big to hold. Some experiments fail in interesting ways. They stay up anyway.</p>
      </div>
      <div className="library-index" style={{ borderTop: '1px solid #e8bd7340' }}>
        {rooms.map((room, i) => (
          <a key={room.href} href={room.href} className="library-entry">
            <span className="library-number">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h2>{room.title}</h2>
              <p>{room.line}</p>
              <span className="library-read">{room.kind} <span aria-hidden="true">→</span></span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
