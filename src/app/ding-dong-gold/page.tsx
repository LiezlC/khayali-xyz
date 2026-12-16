import { pageMeta } from "@/lib/pageMeta";
import Song from "./Song";
export const metadata = pageMeta(
  "/ding-dong-gold",
  "Keep It All the Year · Khayali Tunes",
  "Ding Dong, Who Gets the Gold? A Christmas song for the counting house.",
  "/ding-dong-gold/6.webp",
);
export default function Page() {
  return (
    <div className="bg-gradient-to-br from-[#36111a] via-[#100d15] to-[#082720] text-orange-100">
      <div className="mx-auto max-w-6xl px-5 py-9">
        <a href="/visit" className="text-amber-200">
          ← Back to the stoep
        </a>
        <p className="mb-3 mt-9 text-xs uppercase tracking-[.2em] text-amber-200">
          ✦ Christmas on the stoep
        </p>
        <h1 className="font-serif text-5xl lg:text-7xl">
          Keep It All the Year
        </h1>
        <p className="my-4 font-serif text-2xl italic text-amber-200">
          Ding Dong, Who Gets the Gold?
        </p>
        <p className="mb-8 max-w-2xl leading-relaxed text-orange-50">
          Scrooge has a clever little model and a million hands to thank. The
          choir wants to know who gets paid.
        </p>
        <Song />
      </div>
    </div>
  );
}
