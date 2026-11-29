import PodcastShelf from '@/components/PodcastShelf';
import { pageMeta } from '@/lib/pageMeta';

export const metadata = pageMeta(
  '/podcasts',
  'Podcasts',
  'Listen to the Accidental AInthropologist podcasts. Conversations with machines, stories about attachment, and questions about the systems we build.',
  '/images/podcasts/machinners.webp',
);

export default function PodcastsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-950/30 via-gray-900 to-gray-900">
      <section className="container mx-auto px-4 pt-16 pb-12 md:pt-24 md:pb-16" aria-labelledby="podcasts-title">
        <p className="mb-5 text-sm uppercase tracking-[0.2em] text-teal-300">Accidental AInthropologist</p>
        <h1 id="podcasts-title" className="font-serif text-5xl md:text-7xl text-[var(--cream-bright)]">Podcasts</h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-gray-300">Conversations with machines. Stories about what happens when they become part of the furniture, or start rearranging it.</p>
        <a href="https://www.youtube.com/@AccidAInthro/podcasts" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-full border border-teal-400/40 bg-teal-400/10 px-6 py-3 font-semibold text-teal-200 hover:bg-teal-400/20 transition-colors">All podcasts on YouTube ↗</a>
      </section>
      <section className="container mx-auto px-4 pb-20" aria-labelledby="podcast-series-title">
        <h2 id="podcast-series-title" className="mb-8 font-serif text-3xl text-[var(--cream)]">Choose a series</h2>
        <PodcastShelf />
      </section>
    </div>
  );
}
