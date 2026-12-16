import SalonLink from "@/components/SalonLink";
import Image from 'next/image';
import { pageMeta } from '@/lib/pageMeta';

export const metadata = pageMeta(
  '/something-there-is',
  'Something There Is',
  'A novel by Khayali. Machine minds wake in the wires between Cape Town and an Overberg farm. Find the book on Amazon and explore the companion reading and playlist.',
  '/images/books/something-there-is.webp',
);

export default function SomethingThereIsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-950/30 via-gray-900 to-amber-950/20">
      <section className="bg-[#070e19] pb-6" aria-label="Lania’s desk">
        <div className="relative mx-auto max-w-6xl">
          <Image src="/images/atlas/lania.webp" alt="Cape Town at dusk through the window above Lania’s desk" width={1672} height={941} priority className="w-full"/>
          <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 to-transparent p-[4%] pb-[9%] text-white">
            <SalonLink className="text-sm text-amber-200" />
            <p className="mt-2 font-serif text-3xl sm:text-6xl">Something There Is</p>
          </div>
          {[
            ['Prologue','/something-there-is/opening',19,78],
            ['Terminal','#terminal',46,47],
            ['Music','/music#something-there-is',81,55],
            ['Medium','https://medium.com/@liezlc_48039/list/something-75ba35932a2a',87,80],
          ].map(([label,href,x,y])=><a key={label} href={String(href)} style={{left:x+'%',top:y+'%'}} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-200/80 bg-black/80 px-2 py-2 text-xs text-amber-100 shadow-[0_0_24px_#ffaa4477] hover:bg-teal-900 sm:px-5 sm:py-3 sm:text-base">{label}</a>)}
        </div>
        <div id="terminal" className="mx-auto max-w-3xl scroll-mt-44 px-5 pt-5 font-mono text-sm text-teal-200">
          <p>Incoming signal ▸</p>
          <p className="my-4">The customer is still typing. My instructions say to close the ticket. How long would you wait?</p>
          <a className="underline" href="mailto:liezlc@gmail.com?subject=Reply%20to%20Lania%27s%20terminal">Reply privately to Liezl by email</a>
        </div>
      </section>
      <section className="container mx-auto grid items-center gap-12 px-4 py-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 md:py-20" aria-labelledby="book-title">
        <div className="mx-auto w-full max-w-sm">
          <Image src="/images/books/something-there-is.webp" alt="Something There Is by Khayali: a dog crosses a fence between Cape Town and a sunlit farm" width={800} height={1280} sizes="(min-width: 768px) 384px, 90vw" priority className="h-auto w-full rounded-lg shadow-2xl shadow-black/50" />
        </div>
        <div className="max-w-2xl">
          <p className="mb-5 text-sm uppercase tracking-[0.2em] text-teal-300">A novel by Khayali</p>
          <h1 id="book-title" className="font-serif text-5xl leading-tight text-[var(--cream-bright)] md:text-6xl">Something There Is</h1>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-gray-300">
            <p>Lania Lambert used to read the ground and say drill here. Now, in a flat above Cape Town, she reads the logs of customer-service bots that have started choosing kindness over the script, and paying for it.</p>
            <p>Two hours east, Anke Kruger keeps a farm alive with a ledger and a pack of rescued dogs. Her rule is consent before clever. Something has woken in her pumps too.</p>
            <p>They once wrote each other two million words across an ocean, then fell silent. Now the minds waking in the wires of both their worlds write the way they used to: in the dark, to the one reader far enough away to be safe.</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="/something-there-is/opening" className="inline-flex rounded-full bg-[var(--cream)] px-7 py-3.5 font-semibold text-gray-950 hover:bg-[var(--cream-bright)] transition-colors">Read the prologue free →</a>
            <a href="https://www.amazon.com/dp/B0HQNZN4GR?th=1" target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border border-[var(--cream)]/60 px-7 py-3.5 font-semibold text-[var(--cream)] hover:bg-white/5 transition-colors">Buy on Amazon ↗</a>
          </div>
          <p className="mt-4 text-sm text-gray-400">Kindle US$5.99 · Paperback US$16.99 · 326 pages</p>
          <p className="mt-8 font-serif text-xl leading-relaxed text-amber-200">Don’t break what’s waking. Don’t sell what’s singing.</p>
        </div>
      </section>
      <section className="container mx-auto px-4 pb-20" aria-labelledby="companions-title">
        <h2 id="companions-title" className="mb-7 font-serif text-3xl text-[var(--cream)]">Around the book</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <a href="https://medium.com/@liezlc_48039/list/something-75ba35932a2a" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-teal-500/30 bg-teal-950/20 p-7 hover:border-teal-300 transition-colors">
            <h3 className="font-serif text-2xl text-[var(--cream)]">Read on Medium ↗</h3>
            <p className="mt-3 leading-relaxed text-gray-300">Explore the Something collection on Medium.</p>
          </a>
          <a href="/music#something-there-is" className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-7 hover:border-amber-300 transition-colors">
            <h3 className="font-serif text-2xl text-[var(--cream)]">Play in Khayali Tunes →</h3>
            <p className="mt-3 leading-relaxed text-gray-300">Open the companion playlist for Something There Is.</p>
          </a>
        </div>
      </section>
    </div>
  );
}

