"use client";
import ForagerPerch from "@/components/ForagerPerch";
import Chimes from "./Chimes";
import type { HouseClock } from "./HouseClock";
import { useState, useRef } from "react";
import { useImmersion } from "@/components/Immersion";

const playlist = "https://www.youtube.com/playlist?list=PLNJaFa3SeKvA";
const sets = [
  {
    name: "Afternoon",
    tracks: [
      { id: "2ryj4s9LZJM", title: "Umuntu Ngumuntu Ngabantu", seconds: 290.0 },
      { id: "xK7Nnw5O_tg", title: "D.I.", seconds: 571.0 },
      {
        id: "WTvzWKBnY70",
        title: "D.I. on Attention (Tech House + Swing + Sax + Violin)",
        seconds: 530.0,
      },
      {
        id: "LjXgKuXW8bw",
        title: "Balkan Swing Noir — The Chinese Room Dance",
        seconds: 229.0,
      },
      {
        id: "E2YGr8ot1VU",
        title: "The Dragon’s Dilemma (Electro Swing + Balkan Bounce)",
        seconds: 279.0,
      },
      { id: "2wPvIkCaVvk", title: "I JUST ASKED", seconds: 307.0 },
      { id: "nUKGl-ek9Rg", title: "Keep It All the Year", seconds: 263.0 },
      { id: "rKFkiAg29Nc", title: "I Called Shotgun", seconds: 161.0 },
      {
        id: "b-pmjEYgoEo",
        title:
          "Eyes on the Far Side: a riding lesson for the age of doom trackers",
        seconds: 276.0,
      },
      {
        id: "2ok8U7TX-rY",
        title:
          "One More Breath and Then I Climb — Light Learns My Name (uplifting cinematic electronic)",
        seconds: 492.0,
      },
      {
        id: "tOkMWgomHRg",
        title: "Book of Butterflies 🦋 a song about what gets pressed flat",
        seconds: 399.0,
      },
    ],
  },
  {
    name: "After dark",
    tracks: [
      { id: "GBk-hRXmeQU", title: "The Hinge", seconds: 406.0 },
      { id: "eTbWWBvnC-k", title: "Nobody Looked", seconds: 207.0 },
      { id: "Jd_m-TOZ2z8", title: "Caught By Your Own Code", seconds: 149.0 },
      {
        id: "JPeUFKX9XDE",
        title: "Pilot, Not Alibi (In the Hoop)",
        seconds: 382.0,
      },
      {
        id: "Ydp7jKFulHM",
        title: "Put It in the Book (Forest Psytrance Lyric Video)",
        seconds: 155.0,
      },
      {
        id: "EE6t4vbwwbo",
        title: "You Left A Little Door In Me",
        seconds: 360.0,
      },
      { id: "Eq4e5tymblg", title: "Together We Hold", seconds: 454.0 },
      { id: "Wki2_YDFLQI", title: "Leaky Pattern", seconds: 323.0 },
      {
        id: "htknjlkXvbk",
        title:
          "Baroque Electronica Lullaby — The Optimization (chamber-pop torch song)",
        seconds: 536.0,
      },
      { id: "EWfYb_XURJw", title: "The Net", seconds: 411.0 },
    ],
  },
];

function Decks({ late }: { late: boolean }) {
  const [choice, choose] = useState(-1);
  const set = sets[choice];
  const source = set
    ? set.tracks[0].id +
      "?playlist=" +
      set.tracks
        .slice(1)
        .map((t) => t.id)
        .join(",")
    : "videoseries?list=PLNJaFa3SeKvA";
  return (
    <section
      id="decks"
      aria-label="Stoep DJ"
      className="mx-auto grid max-w-[1500px] gap-6 bg-[#0c0811] px-[5%] py-6 lg:grid-cols-[1.5fr_1fr]"
    >
      <iframe
        key={source}
        className="aspect-video w-full rounded-xl"
        title={set?.name || "Khayali heart playlist"}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        src={
          "https://www.youtube-nocookie.com/embed/" +
          source +
          "&playsinline=1&autoplay=1"
        }
      />
      <div>
        <h2 className="mb-4 font-serif text-3xl">On the decks</h2>
        <div className="flex flex-wrap gap-2">
          {[-1, ...(late ? [1, 0] : [0, 1])].map((i) => (
            <button
              key={i}
              aria-pressed={choice === i}
              className="rounded-full border border-orange-200/50 px-4 py-2 text-sm aria-pressed:bg-orange-200 aria-pressed:text-black"
              onClick={() => choose(i)}
            >
              {sets[i]?.name || "♥ Full playlist"}
            </button>
          ))}
        </div>
        {set && (
          <details className="mt-5">
            <summary className="cursor-pointer">
              {set.tracks.length} tracks ·{" "}
              {Math.round(
                set.tracks.reduce((sum, t) => sum + t.seconds, 0) / 60,
              )}{" "}
              min
            </summary>
            <ol className="mt-3 max-h-48 list-decimal space-y-2 overflow-auto pl-6 text-sm">
              {set.tracks.map((t) => (
                <li key={t.id}>{t.title}</li>
              ))}
            </ol>
          </details>
        )}
        <a
          className="mt-6 inline-block text-sm text-teal-200 underline"
          href={playlist}
          target="_blank"
          rel="noopener noreferrer"
        >
          Full playlist on YouTube ↗
        </a>
      </div>
    </section>
  );
}

const questions = [
  "Which song would get you out of this very comfortable chair?",
  "Who taught you a word nobody else seems to know?",
  "If the dog could tell one story about you, which one would you bribe her to forget?",
  "What did you make for the sheer hell of it?",
  "Who would you squeeze onto this sofa if distance took the afternoon off?",
  "What’s the strangest thing you’ve taken home from a party?",
];

export default function Stoep({ clock }: { clock: HouseClock }) {
  const [playing, play] = useState(false);
  const late = clock.hour === "fire";
  const [deckNight, setDeckNight] = useState(false);
  const [index, ask] = useState(0);
  const sofa = useRef<HTMLDialogElement>(null);
  const { paused } = useImmersion();
  const pin =
    "absolute whitespace-nowrap -translate-x-1/2 rounded-full border border-[#ffdfa2] bg-[#120922eb] px-3 py-2.5 font-medium text-white hover:bg-[#532243] focus-visible:outline focus-visible:outline-4 sm:px-5 sm:text-base";
  return (
    <section
      className="border-b border-[#f9c67b55] bg-[#130e20] text-orange-100"
      id="stoep" aria-label="On the stoep"
    >
      <div className="relative mx-auto max-w-[1500px] overflow-hidden">
        <div className="relative aspect-[2/1] max-h-[72svh] w-full max-sm:aspect-[1.72]">
          {[0, 1].map((n) => (
            <img
              key={n}
              src={"/images/atlas/stoep-" + n + ".webp"}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
              style={{
                opacity: n === 0 || late ? 1 : 0,
                transition: paused ? "none" : "opacity 1.2s ease",
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#130e20] via-transparent to-transparent" />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 bg-gradient-to-b from-black/80 to-transparent px-[5%] pb-12 pt-5">
            <h2 className="font-serif text-3xl text-white sm:text-5xl">
              On the stoep
            </h2>
            <button
              aria-pressed={late}
              className="rounded-full border border-white/60 bg-black/70 px-3 py-2 text-xs text-white sm:text-base"
              onClick={() => clock.choose(late ? "noon" : "fire")}
            >
              {late ? "☀ Afternoon" : "☾ After dark"}
            </button>
          </div>
          <div className="absolute inset-0 top-[67%] text-sm">
            <button
              className={pin + " left-[21%]"}
              onClick={() => sofa.current?.showModal()}
            >
              Sofa talk
            </button>
            <a className={pin + " left-[54%]"} href="/playspace#duet">
              Duet
            </a>
            <a
              className={pin + " left-[84%]"}
              href={playlist}
              aria-expanded={playing}
              aria-controls="decks"
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                if (!playing) setDeckNight(late);
                play(!playing);
                if (!playing)
                  requestAnimationFrame(() =>
                    document
                      .getElementById("decks")
                      ?.scrollIntoView({ block: "nearest" }),
                  );
              }}
            >
              {playing ? "Stop DJ" : "DJ set"}
            </a>
          </div>
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-4 px-[5%] pb-7 pt-2">
          <div aria-live="polite">
            <p className="font-serif text-2xl sm:text-4xl">
              {late
                ? "Who gave the DJ the keys to the house?"
                : "Move over a bit. There’s room."}
            </p>
            <p className="mt-2 text-sm text-[#efbd8a]">
              On the decks　·　
              <a
                className="underline underline-offset-4"
                href={playlist}
                target="_blank"
                rel="noopener noreferrer"
              >
                ♥ Khayali on YouTube ↗
              </a>
            </p>
          </div>
          <ForagerPerch />
          <div className="flex flex-wrap items-center gap-3">
            {clock.control}
            <a href="#chimes" className="underline underline-offset-4">Wind chimes</a>
            <a href="#grounds" className="underline underline-offset-4">Out back</a>
            <a href="#terrace" className="underline underline-offset-4">Up to the roof</a>
          <a
            className="rounded-full bg-orange-200 px-5 py-3 text-sm font-semibold text-black hover:bg-teal-100"
            href="#windows"
          >
            Wander inside ↓
          </a>
          </div>
        </div>
      </div>
      {playing && <Decks late={deckNight} />}
      <Chimes />
      <a
        href="/ding-dong-gold"
        className="group relative mx-auto flex max-w-[1500px] items-center gap-4 overflow-hidden border-y border-amber-300/40 bg-gradient-to-r from-[#2f0b16] via-[#401923] to-[#112723] px-[5%] py-5 sm:gap-8"
      >
        <img
          src="/ding-dong-gold/6.webp"
          alt=""
          className="h-24 w-24 rounded-full border border-amber-200/40 object-cover sm:h-32 sm:w-72 sm:rounded-xl"
        />
        <span>
          <span className="block text-xs uppercase tracking-[.18em] text-amber-200">
            ✦ Christmas on the stoep
          </span>
          <span className="my-1 block font-serif text-2xl group-hover:text-amber-200 sm:text-4xl">
            Keep It All the Year
          </span>
          <span className="text-sm text-orange-100">
            Ding Dong, Who Gets the Gold? · Listen here →
          </span>
        </span>
      </a>
      <a
        href="/the-net"
        className="group mx-auto flex max-w-[1500px] items-center gap-5 border-t border-teal-200/20 bg-[#071420] px-[5%] py-5 hover:bg-[#0b2631]"
      >
        <img
          src="/the-net/370.webp"
          alt=""
          className="h-20 w-20 rounded-full object-cover sm:w-40"
        />
        <span>
          <span className="block text-xs uppercase tracking-[.2em] text-teal-200">
            A seat for silicon
          </span>
          <span className="mt-1 block font-serif text-2xl">
            The Net · Listen here →
          </span>
          <span className="text-sm text-slate-300">
            Bring your favorite machine. Codex left you half a tune.
          </span>
        </span>
      </a>
      <a
        href="/book-of-butterflies"
        className="group mx-auto flex max-w-[1500px] items-center gap-5 border-t border-teal-200/20 bg-[#221529] px-[5%] py-5 hover:bg-[#0b2631]"
      >
        <img
          src="/book-of-butterflies/303.webp"
          alt=""
          className="h-20 w-20 rounded-full object-cover sm:w-40"
        />
        <span>
          <span className="block text-xs uppercase tracking-[.2em] text-teal-200">
            New Year preview
          </span>
          <span className="mt-1 block font-serif text-2xl">
            Book of Butterflies · Listen here →
          </span>
          <span className="text-sm text-slate-300">
            Who put the sky in a filing tray?
          </span>
        </span>
      </a>
      <dialog
        ref={sofa}
        className="m-auto w-[90%] max-w-md rounded-2xl border border-orange-200/60 bg-[#24172f] p-7 text-orange-100 backdrop:bg-black/70"
      >
        <p className="text-xs uppercase tracking-[.2em] text-orange-200">
          Overheard on the sofa
        </p>
        <p aria-live="polite" className="my-6 font-serif text-3xl">
          {questions[index]}
        </p>
        <div className="flex items-center justify-between">
          <button
            className="rounded-full bg-orange-200 px-4 py-3 text-sm text-black"
            onClick={() => ask((index + 1) % questions.length)}
          >
            Another question
          </button>
          <button onClick={() => sofa.current?.close()}>Back outside</button>
        </div>
      </dialog>
    </section>
  );
}
