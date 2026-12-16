"use client";
import SalonLink from "@/components/SalonLink";
import { useEffect, useRef, useState } from "react";
const pitches = [659.25, 587.33, 493.88, 440, 392, 329.63, 293.66, 246.94];
const seed = "07352461";
const key = "kh-duet-v1";
export default function StarDuet() {
  const [score, set] = useState(seed),
    [beat, step] = useState(-1),
    [message, say] = useState(""),
    [link, share] = useState("");
  const audio = useRef<AudioContext | null>(null),
    timer = useRef<number>(0);
  useEffect(() => {
    const incoming = new URLSearchParams(location.search).get("duet");
    if (incoming && /^[0-7]{1,32}$/.test(incoming)) {
      set(incoming);
      say("Someone started this tune. Add your part.");
    } else
      try {
        const saved = localStorage.getItem(key);
        if (saved !== null && /^[0-7]{0,32}$/.test(saved)) set(saved);
      } catch {}
    return () => {
      clearInterval(timer.current);
      audio.current?.close();
      audio.current = null;
    };
  }, []);
  function tone(n: number) {
    const ctx = audio.current ?? (audio.current = new AudioContext());
    if (ctx.state === "suspended") void ctx.resume();
    const start = ctx.currentTime;
    for (const ratio of [1, 2.001, 3.01]) {
      const osc = ctx.createOscillator(),
        g = ctx.createGain();
      osc.frequency.value = pitches[n] * ratio;
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(
        0.11 / (ratio * ratio),
        start + 0.017,
      );
      g.gain.exponentialRampToValueAtTime(0.0001, start + 1.9 / ratio);
      osc.connect(g).connect(ctx.destination);
      osc.start();
      osc.stop(start + 2);
    }
  }
  function stop() {
    clearInterval(timer.current);
    step(-1);
  }
  function edit(s: string) {
    stop();
    set(s);
    share("");
    say("");
    try {
      localStorage.setItem(key, s);
    } catch {
      say("Saved for this visit only.");
    }
  }
  function play() {
    if (beat >= 0) return stop();
    let j = 0;
    function tick() {
      if (j >= score.length) return stop();
      step(j);
      tone(Number(score[j++]));
    }
    tick();
    timer.current = window.setInterval(tick, 365);
  }
  async function copy() {
    const url = location.origin + "/playspace?duet=" + score + "#duet";
    try {
      await navigator.clipboard.writeText(url);
      say("Tune link copied. Whoever opens it can play along.");
    } catch {
      share(url);
    }
  }
  const points = score
    .split("")
    .map((n, j) => [
      24 + (j * 592) / Math.max(7, score.length - 1),
      30 + Number(n) * 26,
    ]);
  return (
    <section
      id="duet"
      className="relative scroll-mt-40 border-b border-amber-200/20 bg-[#060916] px-[6vw] py-10 lg:grid lg:grid-cols-[35%_1fr] lg:items-center lg:gap-12"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 78% 65%,#32205388,transparent 60%),radial-gradient(ellipse at 56% 20%,#13435055,transparent 45%)",
      }}
    >
      <div>
        <SalonLink className="text-sm text-amber-200" />
        <h2 className="mt-5 font-serif text-5xl text-orange-100">
          A duet in the dark
        </h2>
        <p className="mt-4 max-w-sm leading-relaxed text-slate-300">
          Tap the keys to add stars. Pass the tune to someone who might hear a
          different ending.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-amber-100">
          <button
            disabled={!score}
            className="rounded-full bg-orange-200 px-5 py-3 font-bold text-black disabled:opacity-50"
            onClick={play}
          >
            {beat < 0 ? "▶ Play" : "■ Stop"}
          </button>
          <button disabled={!score} onClick={() => edit(score.slice(0, -1))}>
            Undo
          </button>
          <button onClick={() => edit(score ? "" : seed)}>
            {score ? "Clear" : "Example"}
          </button>
          <button
            disabled={!score}
            className="underline underline-offset-4"
            onClick={copy}
          >
            Copy tune link
          </button>
        </div>
        <p className="mt-3 min-h-6 text-sm text-teal-200" role="status">
          {message || score.length + " / 32 notes"}
        </p>
        <details className="my-3 text-sm text-amber-100">
          <summary className="cursor-pointer">
            Play with a machine guest
          </summary>
          <p className="my-3 break-all">
            Your notes · <code>{score || "empty"}</code>
          </p>
          <a href="/the-net/guest.txt" className="text-teal-200 underline">
            Give a model the score key
          </a>
          <form
            className="my-3 flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const digits = String(
                new FormData(e.currentTarget).get("notes"),
              ).replace(/\s/g, "");
              if (/^[0-7]{1,32}$/.test(digits)) edit(digits);
              else say("Use 1 to 32 digits from 0 through 7.");
            }}
          >
            <input
              aria-label="Reply notes"
              name="notes"
              inputMode="numeric"
              placeholder="Paste the digits"
              className="min-w-0 rounded bg-white px-2 py-2 text-black"
              required
            />
            <button className="rounded border border-amber-100/50 px-3 py-2">
              Replace tune
            </button>
          </form>
          <a href="/the-net" className="underline">
            Hear The Net and pick up Codex’s tune
          </a>
        </details>
        {link && (
          <input
            readOnly
            aria-label="Tune link"
            className="w-full text-black"
            value={link}
            onFocus={(e) => e.target.select()}
          />
        )}
      </div>
      <div>
        <svg className="w-full" viewBox="0 0 640 250" aria-hidden="true">
          {Array.from({ length: 190 }, (_, j) => (
            <circle
              key={j}
              cx={(j * 277) % 640}
              cy={(j * j * 53) % 249}
              r={0.3 + (j % 4) * 0.27}
              fill="#d7eaff"
              opacity={0.2 + (j % 5) * 0.11}
            />
          ))}
          <polyline
            fill="none"
            stroke="#ffdf94"
            strokeWidth=".85"
            points={points.map((p) => p.join(",")).join(" ")}
          />
          {points.map(([x, y], j) => (
            <g
              key={j}
              transform={"translate(" + x + " " + y + ")"}
              fill={j === beat ? "#7cffff" : "#ffe6aa"}
              style={{ filter: "drop-shadow(0 0 6px currentColor)" }}
            >
              <circle r={beat === j ? 13 : 4} />
              <path d="M0 -16L2 -2L11 0L2 2L0 16L-2 2L-11 0L-2 -2Z" />
            </g>
          ))}
        </svg>
        <div className="grid grid-cols-8 gap-1">
          {["B₃", "D₄", "E₄", "G₄", "A₄", "B₄", "D₅", "E₅"].map((name, j) => (
            <button
              className="h-14 rounded-b-xl border border-teal-100/30 text-orange-100 hover:bg-white/20 disabled:opacity-50"
              style={{
                background:
                  score[beat] === String(7 - j)
                    ? "#33777c"
                    : "linear-gradient(#ffffff03,#87dcff20)",
              }}
              key={name}
              disabled={score.length >= 32}
              onClick={() => {
                tone(7 - j);
                edit(score + (7 - j));
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
