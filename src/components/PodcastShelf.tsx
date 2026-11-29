'use client';

import { useState } from 'react';
import Image from 'next/image';
import podcasts from '@/data/podcasts.json';

export default function PodcastShelf() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
      {podcasts.map((podcast) => (
        <article key={podcast.id} className="overflow-hidden rounded-2xl border border-gray-700 bg-gray-800/40">
          <div className="relative aspect-square bg-black">
            {playing === podcast.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/videoseries?list=${podcast.id}&autoplay=1`}
                title={`${podcast.title} podcast player`}
                className="absolute inset-0 h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(podcast.id)} className="group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-teal-300" aria-label={`Play ${podcast.title}`}>
                <Image src={podcast.image} alt="" fill sizes="(min-width: 1280px) 31vw, (min-width: 640px) 46vw, 94vw" className="object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-3 rounded-full border border-white/30 bg-black/60 px-5 py-3 text-sm font-semibold text-white group-hover:bg-teal-900/90 transition-colors"><span aria-hidden="true">▶</span> Play podcast</span>
              </button>
            )}
          </div>
          <div className="p-6">
            <h3 className="font-serif text-2xl leading-snug text-[var(--cream)]">{podcast.title}</h3>
            <p className="mt-3 leading-relaxed text-gray-300">{podcast.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
              <a href={`https://www.youtube.com/playlist?list=${podcast.id}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-300 underline underline-offset-4 hover:text-teal-100" aria-label={`Open ${podcast.title} on YouTube`}>Full series on YouTube ↗</a>
              {playing === podcast.id && <button type="button" onClick={() => setPlaying(null)} className="text-gray-300 underline underline-offset-4 hover:text-white">Close player</button>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
