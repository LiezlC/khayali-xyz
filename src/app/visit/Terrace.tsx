"use client";
import type { HouseClock } from "./HouseClock";
import { useState } from "react";
import "./terrace.css";

// Up top, a year after the grounds: the roof terrace above the harbor where
// Christmas 2013 turned into a month-long roof-wetting wedding. Stretch tent,
// mirror ball in the tree, a paddling pool, painted busts by the railing,
// a sarong-draped DJ table. No people are drawn; the busts are the only
// guests who never leave.

type Phase = "noon" | "dusk" | "fire" | "dawn";

const phases: { id: Phase; label: string; line: string }[] = [
  {
    id: "noon",
    label: "Midday",
    line: "Turquoise shade, a paddling pool and the whole harbor below. The dogs keep watch over the street.",
  },
  {
    id: "dusk",
    label: "Sundown",
    line: "The mountain goes pink and the mirror ball starts to earn its keep. Someone has refilled the water pistols.",
  },
  {
    id: "fire",
    label: "Fireside",
    line: "A fire in a ring of round stones, rope lights up the tent poles, and someone spinning fire by the railing.",
  },
  {
    id: "dawn",
    label: "First light",
    line: "The sun comes up behind the mountain. The fire is down to embers and the pool has gone quiet.",
  },
];

const overheard: Record<Phase, [number, number, string][]> = {
  noon: [
    [27, 74, "Someone stands in the pool in their clothes and calls it the VIP lounge."],
    [55, 52, "The busts get a fresh coat of paint most afternoons."],
    [70, 78, "The kettle braai has been going since lunch. Nobody is sure who lit it."],
  ],
  dusk: [
    [34, 24, "The mirror ball catches the last sun and throws it at the harbor."],
    [14, 62, "Hula hoops change hands without a word."],
    [82, 82, "A water fight ends where it always ends, at the dogs’ bowls."],
  ],
  fire: [
    [55, 52, "Under the black light the busts are the best-dressed guests."],
    [41, 60, "The fire spinner only stops when the paraffin runs out."],
    [78, 34, "Week three, and the DJ still has songs nobody has heard."],
  ],
  dawn: [
    [33, 50, "The dogs are back at the railing, waiting for the street to wake up."],
    [66, 90, "The huskies have taken the best cushions again."],
    [80, 30, "One last song, very quietly, for the sunrise."],
  ],
};

function rand(seed: number) {
  const x = Math.sin(seed * 7919 + 104729) * 233280;
  return Math.round((x - Math.floor(x)) * 1e4) / 1e4;
}

// Little houses on the slope down to the harbor.
const houses = Array.from({ length: 34 }, (_, i) => {
  const x = 20 + i * 34 + (rand(i) - 0.5) * 14;
  const row = i % 3;
  return {
    x,
    y: 436 + row * 22 + rand(i + 50) * 8,
    w: 26 + rand(i + 100) * 14,
    h: 16 + rand(i + 150) * 10,
    c: ["#e8a3b8", "#7fb6e8", "#9bd36e", "#f2e2c6", "#c9a6e0", "#f4c26b"][
      Math.floor(rand(i + 200) * 6)
    ],
    lit: rand(i + 250) > 0.35,
  };
}).filter((h) => h.x < 1180);

const leaves = Array.from({ length: 90 }, (_, i) => ({
  x: rand(i + 300) * 820,
  y: rand(i + 400) * 250,
  r: 10 + rand(i + 500) * 22,
  shade: rand(i + 600),
}));

const shadows = Array.from({ length: 30 }, (_, i) => ({
  x: rand(i + 700) * 1500,
  y: 590 + rand(i + 800) * 160,
  rx: 18 + rand(i + 900) * 40,
  ry: 6 + rand(i + 1000) * 10,
  delay: -rand(i + 1100) * 9,
}));

// Specks of light thrown by the mirror ball. They sit on circles around the
// ball, so turning the group sweeps them across the terrace.
const BALL = { x: 560, y: 262 };
const flecks = Array.from({ length: 70 }, (_, i) => {
  const a = rand(i + 1200) * Math.PI * 2;
  const d = 120 + rand(i + 1300) * 760;
  return {
    x: BALL.x + Math.cos(a) * d,
    y: BALL.y + Math.sin(a) * d * 0.55,
    s: 3 + rand(i + 1400) * 4,
    c: rand(i + 1500),
  };
});

const stars = Array.from({ length: 60 }, (_, i) => ({
  x: rand(i + 1600) * 1600,
  y: rand(i + 1700) * 230,
  r: 0.6 + rand(i + 1800) * 1.2,
}));

// A mannequin bust standing on the terrace floor at x, base b.
function bustPath(x: number, b: number) {
  return `M${x - 40} ${b} C${x - 46} ${b - 50} ${x - 44} ${b - 78} ${x - 26} ${b - 90} Q${x - 12} ${b - 96} ${x - 8} ${b - 104} L${x - 8} ${b - 112} L${x + 8} ${b - 112} L${x + 8} ${b - 104} Q${x + 12} ${b - 96} ${x + 26} ${b - 90} C${x + 44} ${b - 78} ${x + 46} ${b - 50} ${x + 40} ${b} Z`;
}

// The neon parts, drawn once in daylight colors and again above the dark
// for the black light.
function Neon() {
  return (
    <>
      {/* Paint on the busts */}
      <circle cx="760" cy="560" r="12" fill="none" stroke="#39ff7a" strokeWidth="6" />
      <path d="M744 520 q10 -8 22 2 q6 10 -6 16 q-14 4 -16 -18z" fill="#ff3d3d" />
      <path d="M752 462 q8 -18 20 -6 l-4 -12 q10 4 8 14" fill="#39ff7a" />
      <path d="M871 462 q9 -8 18 0 q4 10 -9 14 q-11 -2 -9 -14z" fill="#ff7a1a" />
      <path d="M886 458 l8 -12 l2 10" fill="none" stroke="#ffe23d" strokeWidth="3" />
      <path d="M986 540 q14 -16 30 -2 q8 14 -10 20 q-20 4 -20 -18z" fill="#ff3db8" />
      <path d="M1008 520 v26 M1016 524 v18 M996 560 v14" stroke="#ffe23d" strokeWidth="4" strokeLinecap="round" />
      <path d="M992 460 q8 -10 16 0" fill="none" stroke="#31e6ff" strokeWidth="4" />
      {/* Fluffy scarf over the top rail */}
      <path d="M640 468 q22 -8 44 0 q22 8 40 0" className="t-scarf" stroke="url(#t-fluff)" />
      <path d="M648 472 q-4 30 4 64 M714 472 q6 26 -2 54" className="t-scarf" stroke="url(#t-fluff)" />
      {/* Hula hoops against the pillar */}
      <ellipse cx="104" cy="556" rx="44" ry="54" fill="none" stroke="#ff3db8" strokeWidth="6" strokeDasharray="22 10" />
      <ellipse cx="146" cy="562" rx="42" ry="50" fill="none" stroke="#39ff7a" strokeWidth="6" strokeDasharray="18 12" />
      {/* Water pistol on the wall */}
      <path d="M300 512 h38 v10 h-14 l-6 18 h-10 l4 -18 h-12z" fill="#ff7a1a" />
      <rect x="336" y="510" width="14" height="8" rx="2" fill="#39ff7a" />
      {/* Spray cans on the pillar */}
      <rect x="1086" y="428" width="12" height="28" rx="3" fill="#ffe23d" />
      <rect x="1104" y="432" width="12" height="24" rx="3" fill="#ff7a1a" />
      {/* Pool rim */}
      <ellipse cx="420" cy="642" rx="200" ry="40" fill="none" stroke="#31e6ff" strokeWidth="5" />
    </>
  );
}

const pin =
  "terrace-pin absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#9ff2ff] bg-[#0b1a2aeb] px-3 py-2 text-sm text-white hover:bg-[#123a4c] focus-visible:outline focus-visible:outline-4";

export default function Terrace({ clock }: { clock: HouseClock }) {
  const phase: Phase = clock.hour;
  const [watching, watch] = useState(false);
  const current = phases.find((p) => p.id === phase)!;

  return (
    <section
      id="terrace"
      aria-label="Up top, on the roof terrace"
      className="terrace border-b border-[#9ff2ff44] text-cyan-50"
      data-phase={phase}
      data-watching={watching}
    >
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-end justify-between gap-4 px-[5%] pb-4 pt-8">
          <div>
            <p className="text-xs uppercase tracking-[.2em] text-[#ff9ad8]">
              ✦ Same place, a year later
            </p>
            <h2 className="mt-1 font-serif text-3xl text-white sm:text-5xl">
              The terrace
            </h2>
            <p className="mt-2 max-w-xl text-sm text-cyan-50/80 sm:text-base">
              By the next Christmas the roof had been flattened into a big
              deck, and a new deck needs wetting. The wedding that did it ran
              for about a month. Pull up a cushion anywhere along the railing.
            </p>
          </div>
          <div
            role="radiogroup"
            aria-label="Time of day on the terrace"
            className="flex flex-wrap gap-2"
          >
            {phases.map((p) => (
              <button
                key={p.id}
                role="radio"
                aria-checked={phase === p.id}
                className="rounded-full border border-cyan-200/50 px-4 py-2 text-sm aria-checked:bg-cyan-200 aria-checked:text-black"
                onClick={() => clock.choose(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          {clock.control}
        </header>

        <div className="terrace-stage">
          <div className="terrace-scene relative">
            <svg
              viewBox="0 0 1600 760"
              role="img"
              aria-label="A roof terrace above a harbor town: a turquoise stretch tent, a mirror ball hanging in a tree, an inflatable paddling pool, painted mannequin busts by a wooden pole railing, hula hoops, a fluffy neon scarf, and a DJ table draped in sarongs. Mountains and the harbor beyond."
            >
              <defs>
                <pattern id="t-stripe" width="10" height="10" patternUnits="userSpaceOnUse">
                  <rect width="10" height="10" fill="#c23a30" />
                  <rect width="10" height="3" fill="#e9a08a" />
                </pattern>
                <linearGradient id="t-sky-noon" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3f9be0" />
                  <stop offset="1" stopColor="#d8eef6" />
                </linearGradient>
                <linearGradient id="t-sky-dusk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3d3f86" />
                  <stop offset=".5" stopColor="#e2789a" />
                  <stop offset="1" stopColor="#ffc27a" />
                </linearGradient>
                <linearGradient id="t-sky-uv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#07031a" />
                  <stop offset="1" stopColor="#25104a" />
                </linearGradient>
                <linearGradient id="t-sky-dawn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#4a5a96" />
                  <stop offset=".6" stopColor="#f3b19a" />
                  <stop offset="1" stopColor="#ffe2a8" />
                </linearGradient>
                <radialGradient id="t-flame" cx=".5" cy=".8" r=".7">
                  <stop offset="0" stopColor="#fff6c0" />
                  <stop offset=".35" stopColor="#ffc23a" />
                  <stop offset=".7" stopColor="#ff6a1a" />
                  <stop offset="1" stopColor="#d8312a" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="t-firelight" cx=".5" cy=".5" r=".5">
                  <stop offset="0" stopColor="#ff9a3a" stopOpacity=".55" />
                  <stop offset="1" stopColor="#ff6a1a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="t-fluff" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffe23d" />
                  <stop offset=".35" stopColor="#ff8ad0" />
                  <stop offset=".6" stopColor="#c6ff4a" />
                  <stop offset="1" stopColor="#ff6fb8" />
                </linearGradient>
                <linearGradient id="t-tiedye" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#ff6a1a" />
                  <stop offset=".25" stopColor="#ff3da8" />
                  <stop offset=".45" stopColor="#ffd23d" />
                  <stop offset=".65" stopColor="#ff8a2a" />
                  <stop offset=".85" stopColor="#ff3da8" />
                  <stop offset="1" stopColor="#ffb02e" />
                </linearGradient>
                <linearGradient id="t-poncho" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2aa7c9" />
                  <stop offset=".55" stopColor="#1d6fa8" />
                  <stop offset=".7" stopColor="#ffb02e" />
                  <stop offset=".85" stopColor="#e2401f" />
                  <stop offset="1" stopColor="#2aa7c9" />
                </linearGradient>
                <radialGradient id="t-ball" cx=".38" cy=".35" r=".7">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset=".5" stopColor="#c9d2d8" />
                  <stop offset="1" stopColor="#6c7880" />
                </radialGradient>
                <radialGradient id="t-lamp" cx=".5" cy=".5" r=".5">
                  <stop offset="0" stopColor="#fff1b8" stopOpacity=".95" />
                  <stop offset="1" stopColor="#ffbf5e" stopOpacity="0" />
                </radialGradient>
                <pattern id="t-paisley" width="46" height="46" patternUnits="userSpaceOnUse">
                  <rect width="46" height="46" fill="#3ec9d6" />
                  <path d="M10 30 q-6 -14 8 -18 q14 -2 10 12 q-4 10 -18 6z M30 8 q8 2 6 10" fill="none" stroke="#c9f6f8" strokeWidth="2" />
                  <circle cx="36" cy="36" r="3" fill="#c9f6f8" />
                </pattern>
                <pattern id="t-indigo" width="30" height="30" patternUnits="userSpaceOnUse">
                  <rect width="30" height="30" fill="#1f4f8f" />
                  <circle cx="8" cy="8" r="4" fill="none" stroke="#bfe6ff" strokeWidth="2" />
                  <circle cx="23" cy="22" r="2.5" fill="#7fd8ee" />
                </pattern>
                <pattern id="t-concrete" width="12" height="12" patternUnits="userSpaceOnUse">
                  <rect width="12" height="12" fill="#8d8a84" />
                  <circle cx="3" cy="4" r="1" fill="#6f6c67" />
                  <circle cx="9" cy="9" r="1.2" fill="#a29f98" />
                </pattern>
                <filter id="t-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="t-soft" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" />
                </filter>
              </defs>

              {/* Sky */}
              <rect className="t-noon" width="1600" height="440" fill="url(#t-sky-noon)" />
              <rect className="t-dusk" width="1600" height="440" fill="url(#t-sky-dusk)" />
              <rect className="t-fire" width="1600" height="440" fill="url(#t-sky-uv)" />
              <rect className="t-dawn" width="1600" height="440" fill="url(#t-sky-dawn)" />
              <circle className="t-dawn" cx="990" cy="250" r="44" fill="#fff1c4" filter="url(#t-soft)" />
              <g className="t-noon">
                <ellipse cx="1260" cy="70" rx="120" ry="34" fill="#ffffff" opacity=".9" />
                <ellipse cx="1340" cy="54" rx="80" ry="30" fill="#ffffff" opacity=".9" />
                <ellipse cx="1180" cy="82" rx="70" ry="22" fill="#ffffff" opacity=".8" />
              </g>
              <g className="t-fire">
                {stars.map((s, i) => (
                  <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#e9dcff" opacity=".8" />
                ))}
              </g>

              {/* Mountains, the harbor and the town on the slope */}
              <path
                className="t-far"
                d="M0 340 L80 270 L150 290 L240 220 L320 262 L400 236 L520 300 L640 350 L760 372 L880 330 L980 250 L1060 200 L1120 130 L1150 112 L1190 150 L1230 138 L1300 200 L1400 250 L1500 270 L1600 260 L1600 400 L0 400 Z"
              />
              <path className="t-near" d="M0 380 Q120 350 260 372 L420 392 L0 400 Z" />
              <rect className="t-water" y="380" width="1600" height="56" />
              <path className="t-glint t-dusk" d="M820 392 h120 M780 404 h200 M840 418 h90" />
              <path className="t-slope" d="M0 436 Q300 420 640 438 Q960 452 1600 430 L1600 540 L0 540 Z" />
              <g>
                {houses.map((h, i) => (
                  <g key={i}>
                    <rect x={h.x} y={h.y} width={h.w} height={h.h} fill={h.c} className="t-house" />
                    <rect x={h.x - 2} y={h.y - 5} width={h.w + 4} height="6" fill="#b84a3a" className="t-house" />
                    {h.lit && (
                      <rect className="t-window" x={h.x + h.w / 2 - 3} y={h.y + 5} width="6" height="6" />
                    )}
                  </g>
                ))}
              </g>

              {/* The tree, with the mirror ball hanging from it */}
              <path className="t-trunk" d="M372 560 C380 440 360 360 330 280 L352 272 C384 350 400 430 400 560 Z" />
              <path className="t-trunk" d="M350 300 C300 240 230 200 150 170 L156 158 C240 186 310 226 362 286 Z" />
              <path className="t-trunk" d="M358 290 C420 230 500 190 610 150 L614 164 C510 200 430 240 372 300 Z" />
              <path className="t-trunk" d="M346 280 C340 200 360 120 400 60 L412 66 C378 130 362 200 366 278 Z" />
              <path className="t-trunk" d="M356 340 L300 318 L306 304 L362 326 Z" />
              <ellipse cx="302" cy="311" rx="5" ry="8" fill="#e59a4c" />
              <g className="t-leaves">
                {leaves.map((l, i) => (
                  <circle
                    key={i}
                    cx={l.x}
                    cy={l.y}
                    r={l.r}
                    className={l.shade > 0.66 ? "t-leaf-a" : l.shade > 0.33 ? "t-leaf-b" : "t-leaf-c"}
                  />
                ))}
              </g>
              <line x1={BALL.x} y1="150" x2={BALL.x} y2={BALL.y - 34} className="t-cord" />
              <g className="t-ball">
                <circle cx={BALL.x} cy={BALL.y} r="34" fill="url(#t-ball)" />
                <path
                  d={`M${BALL.x - 34} ${BALL.y} h68 M${BALL.x - 30} ${BALL.y - 16} h60 M${BALL.x - 30} ${BALL.y + 16} h60 M${BALL.x} ${BALL.y - 34} v68 M${BALL.x - 17} ${BALL.y - 30} v60 M${BALL.x + 17} ${BALL.y - 30} v60`}
                  stroke="#5f6a72"
                  strokeWidth="1.5"
                  opacity=".6"
                />
                <path d={`M${BALL.x - 34} ${BALL.y - 4} a34 34 0 0 1 68 0 a34 12 0 0 1 -68 0z`} fill="#e3b53e" opacity=".55" />
              </g>

              {/* Stretch tent, with the patterned cloth across one corner */}
              <line x1="900" y1="214" x2="900" y2="590" className="t-pole" />
              <line x1="1430" y1="250" x2="1430" y2="590" className="t-pole" />
              <path
                className="t-tent"
                d="M760 150 Q980 200 1180 110 Q1380 40 1600 60 L1600 230 Q1490 300 1390 248 Q1250 176 1130 252 Q1000 320 900 226 Q830 176 760 150 Z"
              />
              <path className="t-tent-fold" d="M900 226 Q960 160 1180 110 M1130 252 Q1250 120 1400 70" />
              <path d="M1370 66 Q1480 46 1600 52 L1600 150 Q1490 132 1370 66 Z" fill="url(#t-indigo)" />
              <g className="t-lanterns">
                {[
                  [1040, 236],
                  [1290, 196],
                ].map(([x, y]) => (
                  <g key={x}>
                    <line x1={x} y1={y - 40} x2={x} y2={y} className="t-cord" />
                    <circle cx={x} cy={y + 18} r="34" fill="url(#t-lamp)" className="t-lampglow" />
                    <rect x={x - 9} y={y} width="18" height="30" rx="3" fill="#f3efe3" opacity=".85" />
                    <rect x={x - 10} y={y - 4} width="20" height="7" rx="2" fill="#d8312a" />
                  </g>
                ))}
              </g>

              {/* House wall on the right */}
              <rect className="t-wall" x="1500" y="150" width="100" height="560" />
              <path className="t-wallline" d="M1508 160 V700" />

              {/* Railing: concrete wall, pillars and wooden poles */}
              <rect x="0" y="520" width="1600" height="62" className="t-parapet" />
              <rect x="0" y="516" width="1600" height="8" className="t-parapet-top" />
              {[150, 620, 1100].map((x) => (
                <rect key={x} x={x - 30} y="452" width="60" height="130" fill="url(#t-concrete)" />
              ))}
              <rect x="0" y="462" width="1600" height="14" rx="7" className="t-rail" />
              <rect x="0" y="494" width="1600" height="12" rx="6" className="t-rail" />
              <path d="M0 466 H1600 M0 497 H1600" className="t-rail-hi" />

              {/* Dogs with their front paws up on the rail, watching the street */}
              <g className="t-dogs">
                {[
                  { x: 458, flip: false, coat: "#9a9a98", mask: "#f1eee8" },
                  { x: 600, flip: true, coat: "#232222", mask: "#ece8e0" },
                ].map((d) => (
                  <g key={d.x} transform={`translate(${d.x} 0)${d.flip ? " scale(-1 1)" : ""}`}>
                    <path d="M-34 522 C-30 490 -8 470 14 466 C30 464 38 474 34 488 L30 522 Z" fill={d.coat} />
                    <path d="M22 486 L44 466" stroke={d.coat} strokeWidth="10" strokeLinecap="round" />
                    <circle cx="46" cy="465" r="6" fill={d.mask} />
                    <path d="M14 472 C24 480 30 494 26 520 L34 520 C38 496 34 478 20 468 Z" fill={d.mask} />
                    <ellipse cx="30" cy="442" rx="17" ry="14" fill={d.coat} />
                    <path d="M36 440 L64 446 Q60 456 40 456 Z" fill={d.mask} />
                    <path d="M24 446 Q34 458 46 456 L40 440 Z" fill={d.mask} />
                    <circle cx="63" cy="446" r="2.6" fill="#141212" />
                    <circle cx="36" cy="438" r="2" fill="#141212" />
                    <path d="M18 434 L20 410 L32 430 Z M26 430 L32 408 L40 430 Z" fill={d.coat} />
                    <path d="M22 428 L23 416 L29 428 Z" fill="#e7b9a8" />
                  </g>
                ))}
              </g>

              {/* The cat, on the rail as usual */}
              <g className="t-cat">
                <path d="M1294 462 C1286 440 1292 426 1302 424 C1312 426 1318 440 1310 462 Z" fill="#1d1b1b" />
                <path d="M1298 460 C1296 446 1300 438 1302 436 C1304 438 1308 446 1306 460 Z" fill="#efebe4" />
                <circle cx="1302" cy="418" r="10" fill="#1d1b1b" />
                <path d="M1294 414 L1293 401 L1301 410 Z M1310 414 L1311 401 L1303 410 Z" fill="#1d1b1b" />
                <path d="M1310 460 q14 10 8 34" stroke="#1d1b1b" strokeWidth="4" fill="none" strokeLinecap="round" />
              </g>

              {/* Terrace floor */}
              <rect y="580" width="1600" height="180" className="t-floor" />
              <g className="t-shadows">
                {shadows.map((s, i) => (
                  <ellipse
                    key={i}
                    cx={s.x}
                    cy={s.y}
                    rx={s.rx}
                    ry={s.ry}
                    style={{ animationDelay: s.delay + "s" }}
                  />
                ))}
              </g>

              {/* The paddling pool, with a tube floating in it */}
              <path d="M220 642 L226 724 Q420 770 614 724 L620 642 Z" className="t-pool-body" />
              <path d="M240 700 Q420 742 600 700" fill="none" stroke="#2a8fb8" strokeWidth="3" opacity=".6" />
              <ellipse cx="420" cy="642" rx="200" ry="40" className="t-pool-rim" />
              <ellipse cx="420" cy="644" rx="182" ry="30" className="t-water-in" />
              <ellipse cx="500" cy="644" rx="34" ry="9" fill="none" stroke="#1a1716" strokeWidth="9" className="t-tube" />
              <path className="t-ripple" d="M330 642 q20 -6 40 0 M420 650 q16 -5 32 0" />

              {/* Busts by the railing */}
              <path d={bustPath(760, 600)} fill="#2b2522" />
              <ellipse cx="760" cy="472" rx="15" ry="19" fill="#3a2e28" />
              <path d={bustPath(880, 600)} fill="#d7b48e" />
              <ellipse cx="880" cy="472" rx="15" ry="19" fill="#d8a070" />
              <path d="M830 600 L836 518 Q880 488 924 518 L930 600 Z" fill="url(#t-poncho)" />
              <path d="M842 586 h76" stroke="#ffe08a" strokeWidth="4" strokeDasharray="4 8" />
              <path d={bustPath(1000, 600)} fill="#e8d4bc" />
              <ellipse cx="1000" cy="472" rx="15" ry="19" fill="#ecd7c0" />

              {/* DJ table under its sarongs */}
              <rect x="1180" y="598" width="300" height="12" fill="#2a1d17" />
              <path d="M1180 606 L1278 606 L1290 728 Q1230 738 1172 726 Z" fill="url(#t-tiedye)" />
              <path d="M1272 606 L1482 606 L1494 724 Q1380 740 1282 730 Z" fill="url(#t-paisley)" />
              <path d="M1272 606 L1290 728" stroke="#ffffff55" strokeWidth="2" />
              <g>
                <path d="M1292 560 L1372 560 L1376 600 L1288 600 Z" fill="#141414" />
                <rect x="1300" y="566" width="22" height="12" fill="#e8402a" />
                <circle cx="1352" cy="580" r="8" fill="#31b6e0" />
                <circle cx="1310" cy="588" r="6" fill="#31b6e0" />
                <rect x="1210" y="576" width="22" height="24" rx="3" fill="#1d1d1d" />
                <rect x="1244" y="580" width="20" height="20" rx="3" fill="#1d1d1d" />
                <rect x="1392" y="578" width="22" height="22" rx="3" fill="#1d1d1d" />
                <rect x="1440" y="580" width="14" height="20" rx="2" fill="#c9ccd0" />
                <rect x="1458" y="584" width="14" height="16" rx="2" fill="#b5b9be" />
              </g>

              {/* Pet bowls by the wall */}
              <ellipse cx="1520" cy="720" rx="26" ry="9" fill="#f07a2a" />
              <ellipse cx="1520" cy="716" rx="18" ry="5" fill="#a84d14" />
              <ellipse cx="1570" cy="734" rx="24" ry="8" fill="#f2b93a" />
              <ellipse cx="1570" cy="730" rx="16" ry="4.5" fill="#9c6a12" />

              {/* Couch dragged out to the edge, with its flowered cushion */}
              <g className="t-couch">
                <path d="M-20 606 Q90 594 214 606 L214 676 L-20 676 Z" fill="#b3a68c" />
                <rect x="-20" y="664" width="246" height="70" rx="12" fill="#a19478" />
                <rect x="186" y="628" width="44" height="104" rx="16" fill="#ad9f84" />
                <path d="M54 608 Q60 594 110 600 Q150 606 146 640 Q100 652 60 646 Z" fill="#c8362a" />
                {[[78, 616], [116, 626], [94, 636], [130, 612]].map(([x, y]) => (
                  <g key={x}>
                    <circle cx={x} cy={y} r="6" fill="#f4efe6" />
                    <circle cx={x} cy={y} r="2" fill="#2a8fb8" />
                  </g>
                ))}
                <rect x="-20" y="728" width="246" height="10" fill="#8f8775" />
              </g>

              {/* The round chair with the blue back */}
              <g className="t-chair">
                <path d="M668 606 L662 668 M712 606 L718 668 M676 612 L674 676 M704 612 L708 676" stroke="#4a2f22" strokeWidth="6" strokeLinecap="round" />
                <circle cx="690" cy="560" r="32" fill="#4a2f22" />
                <circle cx="690" cy="560" r="26" fill="#1f2f7a" />
                {Array.from({ length: 12 }, (_, i) => {
                  const a = (i / 12) * Math.PI * 2;
                  return <line key={i} x1="690" y1="560" x2={690 + Math.cos(a) * 24} y2={560 + Math.sin(a) * 24} stroke="#5b7bd8" strokeWidth="1.4" />;
                })}
                <circle cx="690" cy="560" r="14" fill="none" stroke="#5b7bd8" strokeWidth="1.4" />
                <ellipse cx="690" cy="610" rx="30" ry="9" fill="#1f2f7a" stroke="#4a2f22" strokeWidth="4" />
              </g>

              {/* Kettle braai, lid on */}
              <g className="t-braai">
                <path d="M1110 630 L1086 694 M1110 630 L1134 694 M1110 630 L1112 698" stroke="#3a3a3c" strokeWidth="4" strokeLinecap="round" />
                <circle cx="1086" cy="696" r="5" fill="#2a2a2c" />
                <circle cx="1134" cy="696" r="5" fill="#2a2a2c" />
                <path d="M1074 612 Q1110 650 1146 612 Z" fill="#1c1c1e" />
                <path d="M1072 612 Q1110 568 1148 612 Z" fill="#232325" />
                <path d="M1090 594 Q1104 584 1120 586" stroke="#6a6a6e" strokeWidth="3" fill="none" strokeLinecap="round" />
                <rect x="1104" y="572" width="12" height="6" rx="2" fill="#8a8a8e" />
              </g>

              {/* A husky asleep on a striped floor cushion */}
              <g className="t-sleeper">
                <ellipse cx="1060" cy="734" rx="66" ry="18" fill="url(#t-stripe)" />
                <path d="M1012 732 C1012 712 1040 704 1068 706 C1096 708 1110 718 1104 732 C1080 742 1036 742 1012 732 Z" fill="#a3a19c" />
                <path d="M1020 734 C1040 724 1076 724 1098 732 C1076 740 1040 742 1020 734 Z" fill="#f1eee8" />
                <path d="M1102 728 q14 -8 6 -20" stroke="#a3a19c" strokeWidth="9" fill="none" strokeLinecap="round" />
                <ellipse cx="1012" cy="726" rx="16" ry="11" fill="#a3a19c" />
                <path d="M998 728 L978 734 Q990 740 1004 736 Z" fill="#f1eee8" />
                <path d="M1006 718 L1002 702 L1014 714 Z" fill="#a3a19c" />
                <path d="M996 726 q4 2 8 0" stroke="#141212" strokeWidth="1.6" fill="none" />
              </g>

              {/* Fire pit in a ring of round stones, cushions around it */}
              <path d="M760 716 q20 -22 52 -10 q10 -14 34 -6 L842 730 Q790 742 760 716 Z" fill="#c8362a" />
              <path d="M930 704 q30 -16 56 0 q14 10 4 26 Q950 742 922 730 Z" fill="#2aa7a8" />
              <path d="M700 744 q24 -18 60 -6 l-4 18 h-56 z" fill="#e88a2a" />
              <g className="t-ash">
                <ellipse cx="880" cy="716" rx="56" ry="14" fill="#5a524c" />
              </g>
              <g className="t-stones">
                {Array.from({ length: 16 }, (_, i) => {
                  const a = (i / 16) * Math.PI * 2;
                  return (
                    <ellipse
                      key={i}
                      cx={880 + Math.cos(a) * 74}
                      cy={716 + Math.sin(a) * 20}
                      rx={14 + rand(i + 1900) * 6}
                      ry={9 + rand(i + 2000) * 3}
                      fill={rand(i + 2100) > 0.5 ? "#cfc6ba" : "#b2a89b"}
                      stroke="#6b6158"
                      strokeWidth="1.5"
                    />
                  );
                })}
              </g>
              <g className="t-dawn">
                <ellipse cx="880" cy="714" rx="40" ry="9" fill="#ff6a1a" opacity=".7" filter="url(#t-soft)" />
                <path className="t-smoke" d="M872 700 q-10 -20 4 -40 q12 -18 -2 -40 M890 700 q-8 -18 4 -34 q10 -16 0 -34" />
              </g>

              <Neon />

              {/* Sundown warms everything; black light takes the rest */}
              <rect className="t-warm" width="1600" height="760" />
              <rect className="t-shade" width="1600" height="760" />

              {/* Lit things above the dark */}
              <g className="t-uvlayer" filter="url(#t-glow)">
                <Neon />
                <path d="M1180 606 L1278 606 L1290 728 Q1230 738 1172 726 Z" fill="url(#t-tiedye)" opacity=".55" />
                <ellipse cx="420" cy="644" rx="182" ry="30" fill="#31e6ff" opacity=".25" />
              </g>
              <g className="t-nightwin">
                {houses
                  .filter((h) => h.lit)
                  .map((h, i) => (
                    <rect key={i} x={h.x + h.w / 2 - 3} y={h.y + 5} width="6" height="6" fill="#ffd27a" />
                  ))}
              </g>
              <g className="t-lampnight">
                <circle cx="1040" cy="254" r="40" fill="url(#t-lamp)" />
                <circle cx="1290" cy="214" r="40" fill="url(#t-lamp)" />
              </g>
              <g className="t-firelayer">
                <ellipse cx="880" cy="690" rx="260" ry="120" fill="url(#t-firelight)" />
                <g className="t-flames">
                  <path d="M850 716 C846 690 862 672 866 646 C878 668 872 690 884 700 C890 680 896 666 904 650 C914 676 912 700 908 716 Z" fill="url(#t-flame)" />
                  <path d="M864 716 C866 700 874 690 878 676 C886 692 884 704 896 716 Z" fill="#fff2b0" opacity=".85" />
                </g>
                {[900, 1430].map((x) => (
                  <path
                    key={x}
                    className="t-ropelight"
                    d={Array.from({ length: 14 }, (_, i) => `${i ? "L" : "M"}${x + (i % 2 ? 9 : -9)} ${580 - i * 26}`).join(" ")}
                  />
                ))}
                <g className="t-poi">
                  <circle cx="680" cy="500" r="42" className="t-poi-a" />
                  <circle cx="680" cy="500" r="30" className="t-poi-b" />
                </g>
              </g>
              <g className="t-flecks" style={{ transformOrigin: `${BALL.x}px ${BALL.y}px` }}>
                {flecks.map((f, i) => (
                  <rect
                    key={i}
                    x={f.x}
                    y={f.y}
                    width={f.s}
                    height={f.s}
                    className={f.c > 0.5 ? "t-fleck-a" : "t-fleck-b"}
                  />
                ))}
              </g>
              <circle className="t-ballshine" cx={BALL.x} cy={BALL.y} r="38" fill="#ffffff" filter="url(#t-soft)" />

              {/* The fly, on the pillar between the busts and the cans */}
              <g className="t-fly">
                <ellipse cx="1108" cy="500" rx="5" ry="3.4" fill="#141414" />
                <ellipse cx="1104" cy="494" rx="5" ry="2.6" fill="#cfe6ee" opacity=".8" transform="rotate(-30 1104 494)" />
                <ellipse cx="1112" cy="494" rx="5" ry="2.6" fill="#cfe6ee" opacity=".8" transform="rotate(30 1112 494)" />
              </g>
            </svg>

            <a className={pin + " left-[18%] top-[53%]"} href="/observatory">
              Look out over the harbor
            </a>
            <a className={pin + " left-[55%] top-[57%]"} href="/applets/omnicanvas/index.html">
              The painted guests
            </a>
            <a className={pin + " left-[83%] top-[90%]"} href="/music">
              The decks
            </a>
            <button
              className="terrace-fly absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: "69.25%", top: "65.8%" }}
              aria-pressed={watching}
              aria-label={watching ? "Stop watching from the pillar" : "Watch from the pillar, like a fly"}
              title="Fly on the wall"
              onClick={() => watch(!watching)}
            />

            {watching &&
              overheard[phase].map(([x, y, text]) => (
                <p
                  key={text}
                  className="terrace-note absolute max-w-[15rem] -translate-x-1/2 rounded-lg px-3 py-2 font-serif text-sm sm:text-base"
                  style={{ left: x + "%", top: y + "%" }}
                >
                  {text}
                </p>
              ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-[5%] pb-7 pt-4">
          <p aria-live="off" className="max-w-3xl font-serif text-xl sm:text-3xl">
            {current.line}
          </p>
          <button
            className="rounded-full border border-[#ff9ad8]/60 px-5 py-3 text-sm text-[#ffd0ec] hover:bg-[#ff9ad8]/10"
            aria-pressed={watching}
            onClick={() => watch(!watching)}
          >
            {watching ? "Back to the party" : "Watch from the pillar"}
          </button>
        </div>
      </div>
    </section>
  );
}
