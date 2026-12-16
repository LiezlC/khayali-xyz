"use client";
import { useRef, useState } from "react";
export default function SongPlayer({
  title,
  base,
  video,
  frames,
  cues,
}: {
  title: string;
  base: string;
  video: string;
  frames: readonly (readonly [number, number, string])[];
  cues: { start: number; end: number; line: string; back?: boolean }[];
}) {
  const player = useRef<HTMLAudioElement>(null);
  const [now, set] = useState(0);
  const [, image, alt] = frames.filter((f) => now >= f[0]).pop() || frames[0];
  const active = cues.filter((c) => now >= c.start && now < c.end);
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
        <div>
          <figure className="overflow-hidden rounded-xl border border-teal-200/30 bg-[#091c26]">
            <audio
              className="w-full"
              controls
              preload="metadata"
              aria-label={title + " by Khayali"}
              ref={player}
              onTimeUpdate={(e) => set(e.currentTarget.currentTime)}
              src={base + "/song.m4a"}
            />
            <img
              src={base + "/" + image + ".webp"}
              alt={alt}
              className="w-full h-auto"
            />
            <figcaption className="flex flex-col min-h-24 items-center justify-center px-4 py-2 text-center font-serif text-xl sm:text-2xl">
              {active.length
                ? active.map((c) => (
                    <span
                      key={c.start}
                      className={c.back ? "text-lg italic text-amber-200" : ""}
                    >
                      {c.line}
                    </span>
                  ))
                : "✧"}
            </figcaption>
          </figure>
          <p className="my-4 text-sm leading-relaxed text-slate-300">
            The full song with stills from the film.{" "}
            <a className="text-teal-200 underline" href={video}>
              Watch the animation on YouTube ↗
            </a>
          </p>
        </div>
        <section className="min-w-0">
          <h2 className="font-serif text-3xl">Pick a line</h2>
          <p className="mb-4 mt-2 text-sm text-slate-300">
            Jump to it in the song or{" "}
            <a className="text-teal-200 underline" href={base + "/lyrics.txt"}>
              read in plain text
            </a>
            .
          </p>
          <div
            tabIndex={0}
            aria-label="Timed lyrics"
            className="max-h-[24rem] overflow-auto rounded-lg border border-teal-100/20"
          >
            {cues.map((c) => (
              <button
                key={c.start}
                className={
                  "flex w-full gap-3 px-3 py-2 text-left hover:bg-white/10 " +
                  (active.includes(c)
                    ? "bg-teal-900 text-white"
                    : "text-slate-200")
                }
                onClick={() => {
                  const a = player.current;
                  if (a) {
                    set(c.start);
                    a.currentTime = c.start;
                    void a.play().catch(() => {});
                  }
                }}
              >
                <span className="pt-1 font-mono text-xs text-amber-200">
                  {Math.floor(c.start / 60)}:
                  {String(Math.floor(c.start % 60)).padStart(2, "0")}
                </span>
                {c.line}
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
