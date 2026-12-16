"use client";
import { useState, useRef, useEffect } from "react";
import { useImmersion } from "@/components/Immersion";

const questions = [
  "Which song would get you out of this very comfortable chair?",
  "Who taught you a word nobody else seems to know?",
  "If the dog could tell one story about you, which one would you bribe her to forget?",
  "What did you make for the sheer hell of it?",
  "Who would you squeeze onto this sofa if distance took the afternoon off?",
  "What’s the strangest thing you’ve taken home from a party?",
];

export default function Stoep() {
  const [late, switchSet] = useState(false);
  useEffect(() => {
    if (location.hash === "#late") switchSet(true);
  }, []);
  const [index, ask] = useState(0);
  const sofa = useRef<HTMLDialogElement>(null);
  const { paused } = useImmersion();
  const pin =
    "absolute whitespace-nowrap -translate-x-1/2 rounded-full border border-[#ffdfa2] bg-[#120922eb] px-3 py-2.5 font-medium text-white hover:bg-[#532243] focus-visible:outline focus-visible:outline-4 sm:px-5 sm:text-base";
  return (
    <section
      className="border-b border-[#f9c67b55] bg-[#130e20] text-orange-100"
      aria-label="On the stoep"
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
              onClick={() => switchSet(!late)}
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
              href={late ? "/music#house-party" : "/music#saturday-afternoon"}
            >
              DJ set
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
              On the decks　·　{late ? "House Party" : "Saturday Afternoon"}
            </p>
          </div>
          <a
            className="rounded-full bg-orange-200 px-5 py-3 text-sm font-semibold text-black hover:bg-teal-100"
            href="#windows"
          >
            Wander inside ↓
          </a>
        </div>
      </div>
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
