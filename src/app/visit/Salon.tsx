"use client";
import { useState, useEffect, useRef } from "react";
import { MotionToggle } from "@/components/Immersion";
import "./salon.css";
import Butterfly from "@/components/Butterfly";
import { useHouseClock } from "./HouseClock";
import Stoep from "./Stoep";
import Grounds from "./Grounds";
import Terrace from "./Terrace";

const rooms = [
  [
    61,
    49,
    "The Night Garden",
    "A garden you can hear.",
    "Twenty-five clearings after dark. Stay in the first one as long as you like.",
    "Enter the garden",
    "/playspace/night-garden",
  ],
  [
    76,
    34,
    "Khayali Tunes",
    "The mango trees have names.",
    "Esperança takes a laptop to Quitunda. Which column takes the memories?",
    "Listen in",
    "/music",
  ],
  [
    52,
    39,
    "Something There Is",
    "A small act of sabotage.",
    "In Cape Town, customer service bots start breaking script to be kind.",
    "Visit Lania’s flat",
    "/something-there-is",
  ],
  [
    63,
    11,
    "The Observatory",
    "How far is far?",
    "Try fitting the universe into the space between your fingers.",
    "Visit the dome",
    "/observatory",
  ],
  [
    79,
    60,
    "Playspace",
    "A little night music.",
    "Draw a tune in the stars. Leave a few notes for somebody else to finish.",
    "Play the sky",
    "/playspace",
  ],
  [
    52,
    63,
    "World Workshop",
    "Did it remember?",
    "An agent swears it saved your work. Ask for the receipt.",
    "Try the experiment",
    "/worldworkshop/living-world",
  ],
] as const;
const key = "kh-salon-v1";
export default function Salon() {
  const clock = useHouseClock();
  const [i, pick] = useState(0),
    [lit, setLit] = useState<string[]>([]),
    [note, write] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  const [, , name, title, body, action, url] = rooms[i];
  useEffect(() => {
    function remember(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.origin !== location.origin || link.pathname === "/visit") return;
      const spot = link.closest("#grounds,#terrace,#windows,#chimes,#stoep")?.id;
      if (spot) {
        try {
          sessionStorage.setItem("kh-salon-spot", spot);
          if (spot === "windows") sessionStorage.setItem("kh-salon-window", link.pathname);
        } catch {}
      }
    }
    document.addEventListener("click", remember, true);
    function read() {
      try {
        const v = JSON.parse(localStorage.getItem(key) || "[]");
        if (Array.isArray(v)) setLit(v);
      } catch {}
      let room = location.hash.slice(1);
      if (room === "windows") {
        try { room = sessionStorage.getItem("kh-salon-window") || ""; } catch {}
      }
      const n = rooms.findIndex((r) => r[6] === room);
      if (n >= 0) pick(n);
    }
    read();
    window.addEventListener("hashchange", read);
    return () => {
      document.removeEventListener("click", remember, true);
      window.removeEventListener("hashchange", read);
    };
  }, []);
  function choose(j: number) {
    location.hash = rooms[j][6];
    pick(j);
  }
  function visit() {
    const v = Array.from(new Set([...lit, url]));
    setLit(v);
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }
  return (
    <>
      <Stoep clock={clock} />
      <Grounds clock={clock} />
      <Terrace clock={clock} />
      <div id="windows" className="salonScope scroll-mt-36">
        <div className="salon">
          <div className="hall">
            <div className="topline">
              <span>✦　The salon</span>
              <MotionToggle />
            </div>
            <div className="windows">
              <svg viewBox="0 0 940 528" aria-hidden="true">
                {Array.from({ length: 140 }, (_, j) => (
                  <circle
                    key={j}
                    fill="#ffda87"
                    cx={400 + ((j * 971) % 520)}
                    cy={45 + ((j * 127) % 445)}
                    r={0.3 + (j % 3) * 0.4}
                    opacity={0.2 + (j % 6) * 0.12}
                  />
                ))}
              </svg>
              <Butterfly />
              {rooms.map(([a, b, n, , , , path], j) => (
                <button
                  key={path}
                  aria-label={n}
                  title={n}
                  aria-pressed={i === j}
                  className={i === j ? "on" : ""}
                  style={{ left: a + "%", top: b + "%" }}
                  onClick={() => choose(j)}
                >
                  {lit.includes(path) ? "✦" : "0" + (j + 1)}
                </button>
              ))}
            </div>
            <div className="story" aria-live="polite">
              <small>
                0{i + 1}　/　{name}
              </small>
              <h1>{title}</h1>
              <p>{body}</p>
              <a className="go" href={url} onClick={visit}>
                {action} →
              </a>
              <button
                className="note"
                onClick={() => modal.current?.showModal()}
              >
                Leave a line
              </button>
            </div>
            <div className="bottomline">
              <span>
                {rooms.filter((r) => lit.includes(r[6])).length} /{" "}
                {rooms.length} lit
              </span>
              <button onClick={() => choose((i + 1) % rooms.length)}>
                Next window →
              </button>
              <a href="/wander">Full Atlas ↗</a>
            </div>
            <dialog ref={modal}>
              <small>{name}</small>
              <h2>What followed you home?</h2>
              <textarea
                rows={4}
                maxLength={360}
                aria-label="Your line"
                value={note}
                onChange={(e) => write(e.target.value)}
              />
              <p>
                Opens your email app. Your note goes privately to Liezl when you
                send it there.
              </p>
              <a
                className="go"
                href={
                  "mailto:liezlc@gmail.com?subject=" +
                  encodeURIComponent("Khayali salon · " + name) +
                  "&body=" +
                  encodeURIComponent(note)
                }
              >
                Open email
              </a>
              <button onClick={() => modal.current?.close()}>Close</button>
            </dialog>
          </div>
        </div>
      </div>
    </>
  );
}
