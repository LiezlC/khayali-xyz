import { pageMeta } from '@/lib/pageMeta'
import CommissionBrief from '@/components/CommissionBrief'

export const metadata = pageMeta('/commission', 'Commission the house', 'Commission a song, an interactive world, or accountability work from Khayali. Everything happens in writing, with a fixed quote before anything starts.')

const doors = [
  {
    n: '01', tone: '#f29ac8', title: 'A song',
    line: 'Your question, paper, character or system failure, found at its pressure point and finished as a track with lyrics, cover art and a note from the dig.',
    price: 'From US$99, founding rate',
    cta: 'Song Excavation →', href: '/song-excavation',
  },
  {
    n: '02', tone: '#7cddd0', title: 'A world to walk through',
    line: 'An interactive piece, applet, explainer or visual world for a campaign, a classroom, an event or a gift. Built like the rooms in the Playspace and the Observatory.',
    price: 'Scoped in writing, fixed quote first',
    cta: 'Send a brief ↓', href: '#brief',
  },
  {
    n: '03', tone: '#e8bd73', title: 'The serious half',
    line: 'AI governance, ESG and social impact reviews through Sociable Systems. You get a written memo on which claims hold and what to fix first.',
    price: 'Fixed, published fees from US$99',
    cta: 'Sociable Systems ↗', href: 'https://sociable.systems/advisory', external: true,
  },
]

export default function CommissionPage() {
  return <div className="commission">
    <section className="commission-hero">
      <p className="threshold-eyebrow threshold-eyebrow-gold">Commission the house</p>
      <h1>Bring me the thing you can’t explain yet.</h1>
      <p className="commission-lede">Everything in this house started as a strange idea and a long night with the machines. You can have one made for you.</p>
    </section>

    <section className="commission-doors" aria-label="Three ways to commission">
      {doors.map(d => <a key={d.n} href={d.href} className="commission-door" style={{ ['--door-tone' as string]: d.tone }} {...(d.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        <span className="commission-number">{d.n}</span>
        <h2>{d.title}</h2>
        <p>{d.line}</p>
        <span className="commission-price">{d.price}</span>
        <span className="commission-cta">{d.cta}</span>
      </a>)}
    </section>

    <section className="commission-how">
      <h2>How it works</h2>
      <ol>
        <li><span>01</span><div><h3>You send a brief</h3><p>A few lines are enough: what it is, who it’s for, and when you need it.</p></div></li>
        <li><span>02</span><div><h3>You get a written scope</h3><p>What I’ll make, what it costs, and when it lands. The price is fixed before anything starts.</p></div></li>
        <li><span>03</span><div><h3>The house builds it</h3><p>Everything happens in writing, so you can read the whole trail whenever you like.</p></div></li>
      </ol>
    </section>

    <section id="brief" className="commission-brief-wrap">
      <div>
        <h2>Send a brief</h2>
        <p>The form opens a ready-written email, so nothing is stored here and you can edit it before it goes.</p>
        <p className="commission-small">For governance and impact work, use the <a href="https://sociable.systems/about/contact" target="_blank" rel="noopener noreferrer">Sociable Systems enquiry form ↗</a>.</p>
      </div>
      <CommissionBrief />
    </section>
  </div>
}
