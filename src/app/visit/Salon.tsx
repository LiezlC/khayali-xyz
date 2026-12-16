"use client";
import { useState, useEffect, useRef } from "react";
import { MotionToggle, useImmersion } from "@/components/Immersion";
import "./salon.css";
import Stoep from "./Stoep";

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
  const [i, pick] = useState(0),
    [lit, setLit] = useState<string[]>([]),
    [note, write] = useState("");
  const modal = useRef<HTMLDialogElement>(null),
    fly = useRef<SVGGElement>(null),
    wings = useRef<SVGPathElement>(null);
  const { paused } = useImmersion();
  const [x, y, name, title, body, action, url] = rooms[i];
  useEffect(() => {
    function read() {
      try {
        const v = JSON.parse(localStorage.getItem(key) || "[]");
        if (Array.isArray(v)) setLit(v);
      } catch {}
      const n = rooms.findIndex((r) => r[6] === location.hash.slice(1));
      if (n >= 0) pick(n);
    }
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  useEffect(() => {
    let id = 0,
      last = 0,
      t = 0;
    function frame(now: number) {
      if (now - last > 30 || !now) {
        t += Math.min(0.06, (now - last) / 1000);
        last = now;
        fly.current?.setAttribute(
          "transform",
          "translate(" +
            (x * 9.4 + 68 * Math.cos(t)) +
            "," +
            (y * 5.28 + 36 * Math.sin(2 * t)) +
            ") rotate(" +
            28 * Math.sin(2 * t) +
            ")",
        );
        wings.current?.setAttribute(
          "transform",
          "scale(" + (0.65 + 0.34 * Math.cos(t * 13)) + " 1)",
        );
      }
      if (!paused) id = requestAnimationFrame(frame);
    }
    frame(0);
    return () => cancelAnimationFrame(id);
  }, [x, y, paused]);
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
      <Stoep />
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
                <g ref={fly} style={{ filter: "drop-shadow(0 0 6px cyan)" }}>
                  <path
                    ref={wings}
                    fill="#62dce9"
                    stroke="#ffe1aa"
                    d="M0 0C6 -11 23 -18 11 0Q17 14 0 2Q-17 14 -11 0C-23 -18 -6 -11 0 0"
                  />
                </g>
              </svg>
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
