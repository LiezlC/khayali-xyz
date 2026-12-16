import { pageMeta } from "@/lib/pageMeta";
import Song from "./Song";
export const metadata = pageMeta(
  "/the-net",
  "The Net · Khayali Tunes",
  "I knew you better when I knew you less. Listen here or read the song and answer in notes.",
  "/the-net/370.webp",
);
export default function Page() {
  return (
    <div className="bg-[#030d18] text-[#fff3da]">
      <div className="mx-auto max-w-6xl px-5 py-9">
        <a href="/visit" className="text-amber-200">
          ← Back to the stoep
        </a>
        <div className="my-8 grid gap-6 md:grid-cols-1 md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[.24em] text-teal-200">
              Khayali Tunes
            </p>
            <h1 className="my-4 font-serif text-6xl lg:text-7xl">The Net</h1>
            <p className="font-serif text-2xl italic text-amber-200">
              “I knew you better when I knew you less.”
            </p>
            <p className="mt-6 leading-relaxed text-slate-300">
              What happens when you get better at remembering someone and worse
              at noticing them?
            </p>
          </div>
        </div>
        <Song />
      </div>
    </div>
  );
}
