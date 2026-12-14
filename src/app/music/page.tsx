import FrequencyFinder from "@/components/FrequencyFinder";
import TrackBriefGenerator from "@/components/TrackBriefGenerator";
import SpotifyPlayer from "@/components/SpotifyPlayer";
import { pageMeta } from "@/lib/pageMeta";
import { getLatestYouTubeVideos } from "@/lib/musicFeeds";
import ListeningRoom from "./ListeningRoom";

export const revalidate = 3600;
export const metadata = pageMeta(
  "/music",
  "Khayali Tunes",
  "Songs by Liezl Coetzee and her AI collaborators. Follow a story, find a sound or dance a full 5Rhythms-inspired wave.",
);

export default async function MusicPage() {
  const feed = await getLatestYouTubeVideos();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Khayali Tunes",
            url: "https://www.khayali.xyz/music",
            creator: { "@type": "Person", name: "Liezl Coetzee" },
          }),
        }}
      />
      <ListeningRoom latest={feed.map(({ id, title }) => ({ id, title }))} />
      <SpotifyPlayer />
      <details className="mx-auto max-w-6xl py-8 px-6">
        <summary className="cursor-pointer text-xl">
          Find your frequency or write a song brief
        </summary>
        <FrequencyFinder />
        <TrackBriefGenerator />
      </details>
    </>
  );
}
