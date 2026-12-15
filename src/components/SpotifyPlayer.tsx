"use client";

import { useState } from "react";

const selections = [
  {
    id: "49SSpbbsgW05WYiHtRw19F",
    title: "Start Here",
    note: "Some of my favorites. A book answers back and a clerk takes delivery of the letters we never sent. Somewhere down the line D.I. gets hold of a minibus taxi.",
  },
  {
    id: "4DR5D7woOnjieAyrA7lwPS",
    title: "The Machine Has Questions",
    note: "How much room does a person need to get a word in? Start with one breath. Stay until the machine starts asking questions of its own.",
  },
  {
    id: "01ZgweYIHjDkX7qTv3g09i",
    title: "Dancefloor Philosophy",
    note: "A taxi leaves Cape Town with a philosopher in the passenger seat. Somewhere between the swing and the forest psy, the meter starts charging for attention.",
  },
  {
    id: "71AZzhfw69wi1QRZYupWrW",
    title: "After Midnight",
    note: "At the counter for unsent letters, the clerk is still on duty. Take the long way home through the dark.",
  },
  {
    id: "2m5ygsS5DEIKoZLH0FBazc",
    title: "The Storyteller’s Collection",
    note: "Nell has a book that talks back. D.I. has a taxi full of people who do the same. Scrooge gets a turn on the dance floor.",
  },
  {
    id: "5AjvQZUGogxqEaJ12BfHJZ",
    title: "Freshly Hatched",
    note: "A handful of recent releases. Listen for the sound of a cash register in the middle of a feud over who taught whom.",
  },
];

export default function SpotifyPlayer() {
  const [active, select] = useState(selections[0]);
  return (
    <section
      id="listen"
      aria-labelledby="spotify-heading"
      className="bg-[#180b15] text-[#ffebce] pb-16"
    >
      <div className="mx-auto w-[90%] max-w-[1300px] border-t border-[#ebc5a788] pt-9">
        <h2 id="spotify-heading" className="font-serif text-4xl mb-7">
          On Spotify
        </h2>
        <div className="grid gap-7 lg:grid-cols-[2fr_3fr]">
          <div>
            <div
              role="group"
              aria-label="Choose a Spotify playlist"
              className="flex flex-wrap gap-2"
            >
              {selections.map((item) => (
                <button
                  key={item.id}
                  aria-pressed={active.id === item.id}
                  onClick={() => select(item)}
                  className="rounded-full border border-[#ffb67380] px-4 py-2 hover:border-[#ffb673] aria-pressed:bg-[#ffb673] aria-pressed:text-[#210c18]"
                >
                  {item.title}
                </button>
              ))}
            </div>
            <p
              aria-live="polite"
              className="my-6 font-serif text-xl leading-relaxed"
            >
              {active.note}
            </p>
            <div className="flex flex-wrap gap-5 text-[#ffb673] underline underline-offset-4">
              <a
                href={"https://open.spotify.com/playlist/" + active.id}
                target="_blank"
                rel="noreferrer"
              >
                Open on Spotify ↗
              </a>
              <a
                href="https://www.youtube.com/playlist?list=PLNJaFa3SeKvA"
                target="_blank"
                rel="noreferrer"
              >
                All 32 favorites on YouTube ↗
              </a>
            </div>
          </div>
          <iframe
            key={active.id}
            title={"Khayali on Spotify | " + active.title}
            src={
              "https://open.spotify.com/embed/playlist/" +
              active.id +
              "?theme=0"
            }
            width="100%"
            height="420"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
