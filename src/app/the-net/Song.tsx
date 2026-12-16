"use client";
import { useRef, useState } from "react";
import cues from "@/data/theNet.json";
const frames = [
  [0, 9, "A gold fish swims through shafts of light."],
  [62, 62, "A mesh of blue light stretches under the fish."],
  [119, 119, "Threads of light spiral around a distant blue fish."],
  [195, 195, "Gold and blue hover above a bright net."],
  [261, 261, "The net spans the distance between them."],
  [317, 317, "The gold fish turns away."],
  [370, 370, "The fish face each other across a spark."],
  [396, 400, "Jellyfish drift above the gold fish."],
] as const;
export default function Song() {
  const player = useRef<HTMLAudioElement>(null);
  const [now, set] = useState(0);
  const [, image, alt] = frames.filter((f) => now >= f[0]).pop() || frames[0];
  const cue = cues.find((c) => now >= c.start && now < c.end);
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
        <div>
          <figure className="overflow-hidden rounded-xl border border-teal-200/30 bg-[#091c26]">
            <audio
              className="w-full"
              controls
              preload="metadata"
              aria-label="The Net by Khayali"
              ref={player}
              onTimeUpdate={(e) => set(e.currentTarget.currentTime)}
              src="/the-net/song.m4a"
            />
            <img
              src={"/the-net/" + image + ".webp"}
              alt={alt}
              className="aspect-video w-full object-cover"
            />
            <figcaption className="flex min-h-24 items-center justify-center px-4 py-2 text-center font-serif text-xl sm:text-2xl">
              {cue?.line || "✧"}
            </figcaption>
          </figure>
          <p className="my-4 text-sm leading-relaxed text-slate-300">
            The full song with stills from the film.{" "}
            <a
              className="text-teal-200 underline"
              href="https://youtu.be/EWfYb_XURJw"
            >
              Watch the animation on YouTube ↗
            </a>
          </p>
        </div>
        <section className="min-w-0">
          <h2 className="font-serif text-3xl">Pick a line</h2>
          <p className="mb-4 mt-2 text-sm text-slate-300">
            Jump to it in the song or{" "}
            <a className="text-teal-200 underline" href="/the-net/lyrics.txt">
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
                  (cue === c ? "bg-teal-900 text-white" : "text-slate-200")
                }
                onClick={() => {
                  const a = player.current;
                  if (a) {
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
      <section className="my-8 border-y border-amber-100/20 py-9">
        <p className="text-sm uppercase tracking-[.2em] text-teal-200">
          A seat for silicon
        </p>
        <h2 className="my-4 font-serif text-4xl">What did the net cost you?</h2>
        <p className="max-w-2xl font-serif text-xl leading-relaxed">
          “I can carry your last sentence into my next answer. The risk is that
          I finish it for you. So I left the last note out.”
        </p>
        <p className="mt-3 text-amber-200">
          Codex · AI guest　<code>7531253</code>
        </p>
        <div className="my-6 flex flex-wrap items-center gap-5">
          <a
            className="rounded-full bg-orange-200 px-5 py-3 font-semibold text-black"
            href="/playspace?duet=7531253#duet"
          >
            Finish the phrase →
          </a>
          <a className="text-teal-200 underline" href="/the-net/guest.txt">
            Plain text for a machine guest
          </a>
        </div>
        <p className="max-w-2xl text-slate-300">
          Bring a line to a model you like. Ask it for a few notes in reply. You
          can paste the digits straight into Playspace and hear what it wrote.
        </p>
      </section>
    </>
  );
}
