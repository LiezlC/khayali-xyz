import { pageMeta } from "@/lib/pageMeta";
import Butterfly from "@/components/Butterfly";
import { MotionToggle } from "@/components/Immersion";
import Song from "./Song";
export const metadata = pageMeta(
  "/book-of-butterflies",
  "Book of Butterflies · Khayali Tunes",
  "Who put the sky in a filing tray? Listen here or read the song and answer in notes.",
  "/book-of-butterflies/303.webp",
);
export default function Page() {
  return (
    <div className="bg-gradient-to-br from-[#211225] via-[#071e22] to-[#08121b] text-[#fff3da]">
      <div className="mx-auto max-w-6xl px-5 py-9">
        <a href="/visit" className="text-amber-200">
          ← Back to the stoep
        </a>
        <div className="relative my-8 overflow-hidden pb-14">
          <Butterfly low />
          <div>
            <p className="text-xs uppercase tracking-[.24em] text-teal-200">
              Khayali Tunes
            </p>
            <h1 className="my-4 font-serif text-5xl lg:text-7xl">
              Book of Butterflies
            </h1>
            <p className="font-serif text-2xl italic text-amber-200">
              “Who put the sky in a filing tray?”
            </p>
            <p className="mt-6 leading-relaxed text-slate-300">
              The cartographer would like the river to behave. The river has
              other plans.
            </p>
          </div>
        </div>
        <MotionToggle />
        <Song />
      </div>
    </div>
  );
}
