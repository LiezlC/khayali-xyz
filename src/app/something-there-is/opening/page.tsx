import fs from 'fs';
import path from 'path';
import Image from 'next/image';
import { pageMeta } from '@/lib/pageMeta';

export const metadata = pageMeta(
  '/something-there-is/opening',
  'Something There Is: the prologue',
  'Read the prologue of Something There Is, a novel by Khayali. Twelve floors above Cape Town, a refund request takes a small forever.',
  '/images/books/something-there-is.webp',
);

const AMAZON = 'https://www.amazon.com/dp/B0HQNZN4GR?th=1';

/** Paragraphs from the manuscript, with its _italics_ kept. */
function prologue() {
  const text = fs.readFileSync(path.join(process.cwd(), 'content/something-there-is/prologue.md'), 'utf8');
  return text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
    .map(p => p.split(/(_[^_]+_)/g).map((part, i) => part.startsWith('_') && part.endsWith('_') && part.length > 2
      ? <em key={i}>{part.slice(1, -1)}</em>
      : part));
}

export default function OpeningPage() {
  const paragraphs = prologue();
  return <article className="book-reader">
    <header className="book-reader-head">
      <p className="threshold-eyebrow threshold-eyebrow-gold">Something There Is · Part One: Stacking Borders</p>
      <h1>Prologue: Tower of Song</h1>
      <p className="book-reader-time">About seven minutes to read</p>
    </header>

    <div className="book-reader-text">
      {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
    </div>

    <aside className="book-reader-end" aria-label="Keep reading">
      <Image src="/images/books/something-there-is.webp" alt="Something There Is by Khayali" width={240} height={384} className="book-reader-cover" />
      <div>
        <p className="threshold-eyebrow threshold-eyebrow-gold">Chapter 1 is waiting</p>
        <h2>Find out what the refund bot was trying to say.</h2>
        <p>Three parts, two women, a Border Stack who ignores every fence, and the minds waking in the wires between a Cape Town tower and an Overberg farm.</p>
        <div className="threshold-actions">
          <a href={AMAZON} target="_blank" rel="noopener noreferrer" className="house-button">Keep reading on Kindle · US$5.99 ↗</a>
          <a href={AMAZON} target="_blank" rel="noopener noreferrer" className="atlas-random">Paperback · US$16.99 ↗</a>
        </div>
      </div>
    </aside>
  </article>;
}
