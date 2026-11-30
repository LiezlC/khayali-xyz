import { pageMeta } from '@/lib/pageMeta';

export const metadata = pageMeta("/blogs", "Stories & Essays", "Short fiction and essays by Khayali, fresh from Medium, plus the early essays that started the house.");

// Refresh the Medium shelf hourly; a failed fetch leaves the archive standing.
export const revalidate = 3600;

const MEDIUM = 'https://medium.com/@liezlc_48039';
const FEED = 'https://medium.com/feed/@liezlc_48039';

type Story = { title: string; link: string; date: string; image?: string; excerpt: string; tags: string[] };

const decode = (s: string) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
  .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)));

const pick = (block: string, tag: string) => decode(block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1] ?? '').trim();

async function mediumStories(): Promise<Story[]> {
  try {
    const res = await fetch(FEED, { next: { revalidate }, headers: { 'User-Agent': 'Mozilla/5.0 (khayali.xyz feed reader)' } });
    if (!res.ok) return [];
    const xml = await res.text();
    return Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g)).map(([, item]) => {
      // Medium's author feed carries a short card: an image and a one-line snippet.
      // Full posts (content:encoded) appear only on some feeds, so read either.
      const html = pick(item, 'content:encoded') || pick(item, 'description');
      const snippet = decode((html.match(/medium-feed-snippet">([\s\S]*?)<\/p>/)?.[1] ?? '').replace(/<[^>]+>/g, '')).trim();
      const firstParagraph = snippet || (Array.from(html.matchAll(/<p>([\s\S]*?)<\/p>/g))
        .map(m => decode(m[1].replace(/<[^>]+>/g, '')).trim())
        .find(text => text.length > 60) ?? '');
      return {
        title: pick(item, 'title'),
        link: pick(item, 'link').split('?')[0],
        date: new Date(pick(item, 'pubDate')).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' }),
        image: html.match(/<img[^>]+src="([^"]+)"/)?.[1]?.replace(/\/max\/\d+\//, '/max/800/'),
        excerpt: firstParagraph.length > 220 ? firstParagraph.slice(0, 217).replace(/\s+\S*$/, '') + '…' : firstParagraph,
        tags: Array.from(item.matchAll(/<category>([\s\S]*?)<\/category>/g)).map(m => decode(m[1]).replace(/-/g, ' ')).slice(0, 2),
      };
    }).filter(s => s.title && s.link);
  } catch {
    return [];
  }
}

const archive = [
  { title: "Asimov's Emergence Vision", file: 'asimov-emergence-vision.html', line: "Emergence and artificial consciousness through Asimov's lens." },
  { title: 'BossBot: The Future of Management', file: 'Blogs BossBot.html', line: 'What happens to leadership when the manager is a machine.' },
  { title: 'Cyborgs and Androids', file: 'Blogs Cyborgs and Androids.html', line: 'Where the line between human and machine starts to blur.' },
  { title: 'Human-Centric AI Future', file: 'Blogs Human-Centric AI Future.html', line: 'Designing machines that serve human flourishing.' },
];

export default async function BlogsPage() {
  const stories = await mediumStories();
  const [lead, ...rest] = stories;

  return (
    <div className="house-library">
      <div className="library-heading" style={{ paddingTop: 80 }}>
        <p className="threshold-eyebrow threshold-eyebrow-gold" style={{ marginBottom: 18 }}>Stories &amp; Essays</p>
        <h1>The house, in prose.</h1>
        <p>Short fiction and essays from the same imagination as the songs. New ones land on Medium first, and reads by Medium members pay the writer.</p>
        <a href={MEDIUM} target="_blank" rel="noopener noreferrer" className="house-button" style={{ marginTop: 28 }}>Follow Khayali on Medium ↗</a>
      </div>

      {lead && (
        <a href={lead.link} target="_blank" rel="noopener noreferrer" className="story-lead">
          {lead.image && <img src={lead.image} alt="" loading="lazy" />}
          <div>
            <span className="threshold-eyebrow">Newest · {lead.date}</span>
            <h2>{lead.title}</h2>
            <p>{lead.excerpt}</p>
            <span className="library-read">Read on Medium <span aria-hidden="true">↗</span></span>
          </div>
        </a>
      )}

      {rest.length > 0 && (
        <div className="story-grid">
          {rest.map(story => (
            <a key={story.link} href={story.link} target="_blank" rel="noopener noreferrer" className="story-card">
              {story.image && <img src={story.image} alt="" loading="lazy" />}
              <span className="library-number">{story.date}{story.tags.length ? ` · ${story.tags.join(' · ')}` : ''}</span>
              <h2>{story.title}</h2>
              <p>{story.excerpt}</p>
              <span className="library-read">Read on Medium <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      )}

      {stories.length === 0 && (
        <p className="library-entry" style={{ display: 'block' }}>
          The Medium shelf is restocking. <a href={MEDIUM} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--teal)' }}>Read the latest stories on Medium ↗</a>
        </p>
      )}

      <h2 className="story-archive-title">From the archive</h2>
      <div className="library-index">
        {archive.map((essay, i) => (
          <a key={essay.file} href={`/${essay.file}`} className="library-entry">
            <span className="library-number">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h2>{essay.title}</h2>
              <p>{essay.line}</p>
              <span className="library-read">Read the essay <span aria-hidden="true">→</span></span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
