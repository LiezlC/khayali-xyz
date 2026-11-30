import { pageMeta } from '@/lib/pageMeta';

export const metadata = pageMeta('/support', 'Keep the lights on', 'Everything in the khayali house is free to wander. Support it with a coffee on Ko-fi, a read on Medium, the novel, or a commission.');

const KOFI = 'https://ko-fi.com/khayali';

const ways = [
  { title: 'Read a story on Medium', line: 'If you’re a Medium member, the time you spend reading pays the writer. It costs you nothing extra.', cta: 'Read on Medium ↗', href: 'https://medium.com/@liezlc_48039', external: true },
  { title: 'Read the novel', line: 'Something There Is starts free on this site. Kindle US$5.99, paperback US$16.99.', cta: 'Read the prologue →', href: '/something-there-is/opening' },
  { title: 'Stream the tunes', line: 'A play on Spotify or a follow on YouTube tells the algorithms this music deserves a room.', cta: 'Khayali Tunes →', href: '/music' },
  { title: 'Commission something', line: 'A song, a world or an interactive piece, made for you and paid for once.', cta: 'Commission the house →', href: '/commission' },
];

export default function SupportPage() {
  return <div className="commission">
    <section className="commission-hero">
      <p className="threshold-eyebrow threshold-eyebrow-gold">Keep the lights on</p>
      <h1>Everything here is free to wander.</h1>
      <p className="commission-lede">No paywalls and no ads. The house stays open because people who found something here chose to keep it open. A coffee is the quickest way.</p>
    </section>

    <section className="support-kofi">
      <div>
        <h2>A coffee on Ko-fi</h2>
        <p>One-off or monthly, in whatever amount feels right.</p>
        <a href={KOFI} target="_blank" rel="noopener noreferrer" className="house-button">Open Ko-fi in a new tab ↗</a>
      </div>
      <iframe
        title="Support Khayali on Ko-fi"
        src={`${KOFI}/?hidefeed=true&widget=true&embed=true&preview=true`}
        className="support-kofi-frame"
        loading="lazy"
      />
    </section>

    <section className="commission-how">
      <h2>Other ways to help</h2>
      <div className="support-ways">
        {ways.map(w => <a key={w.title} href={w.href} className="support-way" {...(w.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          <h3>{w.title}</h3>
          <p>{w.line}</p>
          <span className="library-read">{w.cta}</span>
        </a>)}
      </div>
    </section>

    <section className="commission-brief-wrap" id="letters">
      <div>
        <h2>Leave a light on</h2>
        <p>New songs, stories and rooms, sent by email when they’re ready. Free, and you can leave whenever you like.</p>
      </div>
      <iframe title="Subscribe to Khayali by email" src="https://khayali.substack.com/embed" className="support-substack" loading="lazy" />
    </section>
  </div>;
}
