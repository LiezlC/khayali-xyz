"use client";
import type { HouseClock } from "./HouseClock";
import { useState } from "react";
import "./grounds.css";

// Out back, behind the stoep: the setting of the old gatherings, drawn as a
// place. Boulder wall, straw, tires, rope swing, fairy lights, the yellow room.
// No people are drawn. The visitor gets to be the fly on the wall.

type Phase = "day" | "night" | "dawn";

const phases: { id: Phase; label: string; line: string }[] = [
  {
    id: "day",
    label: "Afternoon",
    line: "Straw underfoot and shade in the trees. Find a seat. The dogs got here first.",
  },
  {
    id: "night",
    label: "After dark",
    line: "Fairy lights in the branches and a green laser loose on the boulder wall. Somebody always finds the swing.",
  },
  {
    id: "dawn",
    label: "Morning after",
    line: "The straw kept whoever stayed. The volume goes down for the neighbors and the kettle goes on.",
  },
];

// What the fly sees, phase by phase. Positions are percentages of the scene.
const overheard: Record<Phase, [number, number, string][]> = {
  day: [
    [22, 52, "Someone pushes a stranger on the swing, then gets a turn."],
    [44, 76, "The best bed belongs to a dog. Nobody argues."],
    [38, 40, "The white stones soak up the sun and give it back at dusk."],
  ],
  night: [
    [40, 40, "Nobody remembers who switched on the laser. The boulders don’t mind."],
    [22, 52, "Two people share the swing and one very long story."],
    [78, 30, "Inside, the yellow room is all bass and bare feet."],
  ],
  dawn: [
    [33, 80, "Whoever stayed is asleep under the softest sarongs."],
    [58, 66, "The dogs are up first, as usual."],
    [78, 30, "Someone has found the kettle."],
  ],
};

// Deterministic scatter, so server and client draw the same straw.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return Math.round((x - Math.floor(x)) * 1e4) / 1e4;
}

const boulders = (() => {
  const out: { x: number; y: number; rx: number; ry: number; r: number }[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 10; col++) {
      const s = row * 10 + col;
      const x = 330 + col * 72 + (row % 2) * 36 + (rand(s) - 0.5) * 10;
      if (x > 930) continue;
      out.push({
        x,
        y: 398 + row * 52 + (rand(s + 99) - 0.5) * 6,
        rx: 30 + rand(s + 7) * 8,
        ry: 20 + rand(s + 13) * 5,
        r: (rand(s + 21) - 0.5) * 14,
      });
    }
  }
  return out;
})();

const straw = Array.from({ length: 260 }, (_, i) => {
  const x = rand(i) * 1600,
    y = 650 + rand(i + 500) * 110,
    len = 10 + rand(i + 900) * 22,
    a = (rand(i + 1300) - 0.5) * 2.4;
  return { x, y, x2: x + Math.cos(a) * len, y2: y + Math.sin(a) * len * 0.35, l: rand(i + 1700) };
});

// Fairy lights along a sagging string.
function string(x1: number, y1: number, x2: number, y2: number, sag: number, n: number) {
  const cx = (x1 + x2) / 2,
    cy = Math.max(y1, y2) + sag;
  const bulbs = Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    return {
      x: (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2,
      y: (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2,
    };
  });
  return { d: `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, bulbs };
}
const strings = [string(190, 170, 1120, 120, 120, 22), string(400, 215, 1560, 235, 95, 26)];

const lasers = Array.from({ length: 34 }, (_, i) => ({
  x: i < 24 ? 300 + rand(i + 40) * 640 : 1260 + rand(i + 40) * 200,
  y: i < 24 ? 380 + rand(i + 80) * 250 : 380 + rand(i + 80) * 200,
  r: 1.6 + rand(i + 120) * 1.8,
  path: i % 3,
  delay: -rand(i + 160) * 14,
}));

const spots = Array.from({ length: 22 }, (_, i) => ({
  x: 260 + rand(i + 3000) * 1000,
  y: i < 12 ? 400 + rand(i + 3100) * 230 : 660 + rand(i + 3100) * 90,
  rx: 14 + rand(i + 3200) * 30,
  ry: 6 + rand(i + 3300) * 10,
  delay: -rand(i + 3400) * 9,
}));

const pin =
  "grounds-pin absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#ffdfa2] bg-[#120922eb] px-3 py-2 text-sm text-white hover:bg-[#3b1d2e] focus-visible:outline focus-visible:outline-4";

export default function Grounds({ clock }: { clock: HouseClock }) {
  const phase: Phase = clock.hour === "fire" ? "night" : clock.hour === "dawn" ? "dawn" : "day";
  const [watching, watch] = useState(false);
  const current = phases.find((p) => p.id === phase)!;

  return (
    <section
      id="grounds"
      aria-label="Out back, on the grounds"
      className="grounds border-b border-[#f9c67b55] text-orange-100"
      data-phase={phase}
      data-watching={watching}
    >
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-end justify-between gap-4 px-[5%] pb-4 pt-8">
          <div>
            <p className="text-xs uppercase tracking-[.2em] text-[#7fe0d2]">
              ✦ Out back
            </p>
            <h2 className="mt-1 font-serif text-3xl text-white sm:text-5xl">
              The grounds
            </h2>
            <p className="mt-2 max-w-xl text-sm text-orange-100/80 sm:text-base">
              Come and go as you like. Plenty of guests here prefer the edge of
              things, and the host is usually one of them.
            </p>
          </div>
          <div
            role="radiogroup"
            aria-label="Time of day"
            className="flex flex-wrap gap-2"
          >
            {phases.map((p) => (
              <button
                key={p.id}
                role="radio"
                aria-checked={phase === p.id}
                className="rounded-full border border-orange-200/50 px-4 py-2 text-sm aria-checked:bg-orange-200 aria-checked:text-black"
                onClick={() => clock.choose(p.id === "night" ? "fire" : p.id === "day" ? "noon" : "dawn")}
              >
                {p.label}
              </button>
            ))}
          </div>
          {clock.control}
        </header>

        <div className="grounds-stage">
          <div className="grounds-scene relative">
            <svg
              viewBox="0 0 1600 760"
              role="img"
              aria-label="A garden behind the house: a wall of white boulders set in stone, a rope swing and a hammock chair hanging in the trees, fairy lights strung between them, tires on straw with sleeping dogs, a sun hat, and a yellow room with its door open. Mountains and a bay town beyond."
            >
              <defs>
                <linearGradient id="g-sky-day" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7fc6e4" />
                  <stop offset="1" stopColor="#f4e6c0" />
                </linearGradient>
                <linearGradient id="g-sky-night" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#060a1f" />
                  <stop offset="1" stopColor="#1d1840" />
                </linearGradient>
                <linearGradient id="g-sky-dawn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#5d6fa8" />
                  <stop offset=".55" stopColor="#f0a6a0" />
                  <stop offset="1" stopColor="#ffd9a0" />
                </linearGradient>
                <radialGradient id="g-boulder" cx=".38" cy=".32" r=".75">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset=".6" stopColor="#ebe6dc" />
                  <stop offset="1" stopColor="#a79f92" />
                </radialGradient>
                <radialGradient id="g-dye-a" cx=".5" cy=".45" r=".7">
                  <stop offset="0" stopColor="#ffe08a" />
                  <stop offset=".22" stopColor="#ff9a2e" />
                  <stop offset=".42" stopColor="#e2401f" />
                  <stop offset=".58" stopColor="#a8162a" />
                  <stop offset=".74" stopColor="#ff7a2a" />
                  <stop offset=".88" stopColor="#ffd060" />
                  <stop offset="1" stopColor="#c2271d" />
                </radialGradient>
                <radialGradient id="g-dye-b" cx=".45" cy=".55" r=".75">
                  <stop offset="0" stopColor="#f6f0d2" />
                  <stop offset=".2" stopColor="#3fc1c9" />
                  <stop offset=".45" stopColor="#1b6f9e" />
                  <stop offset=".62" stopColor="#5b3a8c" />
                  <stop offset=".8" stopColor="#3fc1c9" />
                  <stop offset="1" stopColor="#1b4f7a" />
                </radialGradient>
                <radialGradient id="g-dye-c" cx=".5" cy=".5" r=".7">
                  <stop offset="0" stopColor="#fff2b0" />
                  <stop offset=".3" stopColor="#ffb02e" />
                  <stop offset=".55" stopColor="#e85d2a" />
                  <stop offset=".75" stopColor="#3fc1c9" />
                  <stop offset="1" stopColor="#7a1f3d" />
                </radialGradient>
                <radialGradient id="g-glow" cx=".5" cy=".5" r=".5">
                  <stop offset="0" stopColor="#ffe9a8" stopOpacity=".9" />
                  <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="g-room" cx=".5" cy=".6" r=".8">
                  <stop offset="0" stopColor="#ffe27a" />
                  <stop offset="1" stopColor="#d99a1e" />
                </radialGradient>
                <filter id="g-soft" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" />
                </filter>
                <filter id="g-blur8" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="8" />
                </filter>
                <pattern id="g-stone" width="40" height="28" patternUnits="userSpaceOnUse">
                  <rect width="40" height="28" fill="#4d4339" />
                  <path d="M0 14h40M20 0v14M0 28V14M40 28V14" stroke="#3a322b" strokeWidth="2" />
                </pattern>
              </defs>

              {/* Sky, one layer per time of day */}
              <rect className="g-day" width="1600" height="420" fill="url(#g-sky-day)" />
              <rect className="g-night" width="1600" height="420" fill="url(#g-sky-night)" />
              <rect className="g-dawn" width="1600" height="420" fill="url(#g-sky-dawn)" />
              <g className="g-night">
                {Array.from({ length: 70 }, (_, i) => (
                  <circle
                    key={i}
                    cx={rand(i + 4000) * 1600}
                    cy={rand(i + 4100) * 260}
                    r={0.6 + rand(i + 4200) * 1.3}
                    fill="#fff3cf"
                    opacity={0.35 + rand(i + 4300) * 0.6}
                  />
                ))}
              </g>
              <circle className="g-dawn" cx="720" cy="300" r="40" fill="#fff0c0" filter="url(#g-soft)" />

              {/* Mountains and the bay */}
              <path
                className="g-far"
                d="M0 300 L120 240 L210 262 L330 180 L420 230 L520 214 L610 280 L700 300 L1600 300 L1600 260 L1480 200 L1380 150 L1300 196 L1190 238 L1100 290 L1000 300 Z"
              />
              <rect className="g-bay" y="296" width="1600" height="60" />
              <g className="g-town">
                {Array.from({ length: 46 }, (_, i) => (
                  <circle
                    key={i}
                    cx={480 + rand(i + 5000) * 620}
                    cy={318 + rand(i + 5100) * 34}
                    r={1.4 + rand(i + 5200) * 1.6}
                    fill="#ffd27a"
                  />
                ))}
              </g>


              {/* The garden falling away below the view */}
              <path
                className="g-bank"
                d="M0 360 Q80 330 160 352 Q240 326 330 350 Q430 322 520 346 Q620 328 720 350 Q820 330 920 348 Q1020 326 1120 346 L1600 330 L1600 660 L0 660 Z"
              />
              <g className="g-bushes">
                {Array.from({ length: 26 }, (_, i) => (
                  <circle key={i} cx={i * 64 + rand(i + 6000) * 30} cy={372 + rand(i + 6100) * 40} r={26 + rand(i + 6200) * 26} />
                ))}
              </g>

              {/* Right: the house with the yellow room */}
              <path className="g-house" d="M1130 660 L1130 300 L1600 262 L1600 660 Z" />
              <path className="g-houseline" d="M1150 300 V640 M1590 270 V640" />
              <path className="g-roof" d="M1110 306 L1600 256 L1600 236 L1100 294 Z" />
              {/* Left tree, its branch and the rope swing */}
              <path className="g-trunk" d="M120 700 C135 520 128 380 150 250 L176 250 C168 380 176 520 182 700 Z" />
              <path className="g-trunk" d="M150 262 C230 220 300 200 420 196 L420 210 C300 216 232 236 160 286 Z" />
              <g className="g-canopy">
                {[
                  [60, 80, 130], [180, 40, 120], [300, 90, 110], [110, 190, 100],
                  [250, 180, 95], [380, 150, 70], [20, 240, 90], [450, 110, 60],
                ].map(([cx, cy, r], i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} />
                ))}
              </g>

              {/* Right tree over the house, with the hammock chair */}
              <path className="g-trunk" d="M1150 300 C1120 220 1090 160 1040 120 L1054 110 C1110 150 1144 210 1166 290 Z" />
              <g className="g-canopy">
                {[
                  [1000, 60, 120], [1130, 30, 120], [1260, 60, 110], [900, 40, 90],
                  [1380, 20, 100], [1080, 140, 70], [1500, 40, 110],
                ].map(([cx, cy, r], i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} />
                ))}
              </g>
              <g className="g-hammock">
                <line x1="1050" y1="128" x2="1050" y2="330" className="g-rope" />
                <path d="M1050 330 C990 350 988 470 1020 510 C1040 530 1062 530 1082 510 C1114 470 1110 350 1050 330 Z" fill="url(#g-dye-c)" />
                <path d="M1022 352 C1040 344 1060 344 1078 352" fill="none" stroke="#5a1730" strokeWidth="3" opacity=".5" />
              </g>

              {/* The boulder wall */}
              <rect x="290" y="370" width="660" height="290" fill="url(#g-stone)" />
              <rect x="290" y="370" width="660" height="12" fill="#2f2822" />
              {boulders.map((b, i) => (
                <ellipse
                  key={i}
                  cx={b.x}
                  cy={b.y}
                  rx={b.rx}
                  ry={b.ry}
                  transform={`rotate(${b.r} ${b.x} ${b.y})`}
                  fill="url(#g-boulder)"
                  stroke="#2f2822"
                  strokeWidth="2"
                />
              ))}
              {[[360, 440], [590, 500], [780, 395], [900, 560], [470, 600]].map(([x, y], i) => (
                <path
                  key={i}
                  className="g-tuft"
                  d={`M${x} ${y} q-14 -22 -24 -18 M${x} ${y} q2 -28 -6 -32 M${x} ${y} q14 -20 26 -16`}
                />
              ))}

              <g className="g-swing">
                <line x1="236" y1="232" x2="236" y2="520" className="g-rope" />
                <circle cx="236" cy="560" r="40" fill="none" stroke="#1d1a18" strokeWidth="17" />
                <circle cx="236" cy="560" r="40" fill="none" stroke="#3a3430" strokeWidth="3" strokeDasharray="6 9" />
              </g>

              {/* Sarongs drying on the line */}
              <path d="M300 300 Q620 330 960 300" className="g-line" />
              <g className="g-cloth">
                <path d="M520 312 L660 322 L655 470 Q620 480 590 466 Q556 452 524 464 Z" fill="url(#g-dye-a)" />
              </g>
              <g className="g-cloth g-cloth-2">
                <path d="M770 320 L890 314 L896 430 Q862 444 832 434 Q800 424 772 436 Z" fill="url(#g-dye-b)" />
              </g>

              <g className="g-pegs">
                {[530, 648, 780, 884].map((x) => (
                  <rect key={x} x={x - 3} y={x < 700 ? 306 : 308} width="6" height="16" rx="2" />
                ))}
              </g>

              {/* Afternoon: dappled light moving through the leaves */}
              <g className="g-day g-dapple">
                {spots.map((s, i) => (
                  <ellipse
                    key={i}
                    cx={s.x}
                    cy={s.y}
                    rx={s.rx}
                    ry={s.ry}
                    fill="#fff6c8"
                    style={{ animationDelay: s.delay + "s" }}
                  />
                ))}
              </g>

              {/* The ground: straw */}
              <rect y="640" width="1600" height="120" className="g-ground" />
              <g className="g-straw">
                {straw.map((s, i) => (
                  <line
                    key={i}
                    x1={s.x}
                    y1={s.y}
                    x2={s.x2}
                    y2={s.y2}
                    stroke={s.l > 0.5 ? "#e8c56a" : "#b88f3a"}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ))}
              </g>

              {/* Tires as dog beds, and the sun hat */}
              <g>
                <ellipse cx="250" cy="712" rx="66" ry="22" fill="none" stroke="#151312" strokeWidth="20" />
                <g className="g-dog">
                  <ellipse cx="250" cy="706" rx="44" ry="15" fill="#3a302a" />
                  <circle cx="284" cy="700" r="12" fill="#3a302a" />
                  <path d="M288 690 l9 -8 l1 12 z" fill="#3a302a" />
                  <path d="M206 708 q-10 -10 0 -16" fill="none" stroke="#3a302a" strokeWidth="6" strokeLinecap="round" />
                </g>
              </g>
              <g>
                <ellipse cx="700" cy="706" rx="72" ry="24" fill="none" stroke="#151312" strokeWidth="20" />
                <g className="g-dog">
                  <ellipse cx="700" cy="700" rx="48" ry="16" fill="#c98a4a" />
                  <circle cx="662" cy="694" r="13" fill="#c98a4a" />
                  <path d="M654 684 l-8 -9 l-2 13 z" fill="#8a5a2c" />
                  <path d="M748 704 q14 -2 8 -14" fill="none" stroke="#c98a4a" strokeWidth="6" strokeLinecap="round" />
                </g>
              </g>
              <g>
                <ellipse cx="900" cy="724" rx="68" ry="22" fill="none" stroke="#151312" strokeWidth="20" />
                <ellipse cx="905" cy="712" rx="62" ry="15" fill="#f4f1e8" stroke="#cfc8b8" strokeWidth="2" />
                <path d="M876 712 Q878 684 905 682 Q932 684 934 712 Z" fill="#fbf9f2" stroke="#cfc8b8" strokeWidth="2" />
                <path d="M877 705 Q905 712 933 705" fill="none" stroke="#3fc1c9" strokeWidth="4" />
              </g>

              {/* Morning after: sarongs left on the straw, a mug going cold */}
              <g className="g-dawn">
                <path d="M420 690 Q470 670 520 688 Q560 700 600 684 Q640 676 650 700 Q600 724 520 722 Q450 720 420 690 Z" fill="url(#g-dye-a)" opacity=".92" />
                <path d="M1000 700 Q1050 684 1100 698 Q1150 712 1180 700 Q1200 730 1110 736 Q1030 736 1000 700 Z" fill="url(#g-dye-b)" opacity=".9" />
                <rect x="1210" y="692" width="22" height="26" rx="3" fill="#f4f1e8" />
                <path d="M1232 698 q10 2 0 14" fill="none" stroke="#f4f1e8" strokeWidth="3" />
                <path className="g-steam" d="M1216 686 q-6 -12 2 -22 q8 -10 0 -22 M1226 686 q-6 -12 2 -22 q8 -10 0 -22" />
              </g>

              {/* Night falls over everything except the lights */}
              <rect className="g-shade" width="1600" height="760" />
              <rect className="g-dawnwash" width="1600" height="760" />

              {/* Lit things sit above the dark */}
              <rect className="g-roomglow" x="1180" y="320" width="400" height="350" fill="url(#g-glow)" filter="url(#g-blur8)" />
              <rect x="1250" y="370" width="250" height="275" rx="4" fill="url(#g-room)" className="g-room" />
              <path d="M1244 366 h262 v279 M1244 366 v279" fill="none" stroke="#8a6a3e" strokeWidth="8" />
              <rect x="1230" y="640" width="290" height="12" fill="#9c8360" />
              <g>
                <rect x="1430" y="470" width="52" height="150" rx="4" fill="#1c1712" />
                <circle cx="1456" cy="510" r="15" fill="#3a332b" />
                <circle cx="1456" cy="575" r="20" fill="#3a332b" />
                <rect x="1275" y="555" width="110" height="10" fill="#6b4a22" />
                <rect x="1285" y="540" width="38" height="16" rx="3" fill="#2b2622" />
                <rect x="1332" y="540" width="38" height="16" rx="3" fill="#2b2622" />
                <path d="M1266 380 h80 v90 h-80z" fill="#3fc1c9" opacity=".55" />
                <path d="M1270 384 h72 v82 h-72z" fill="url(#g-dye-b)" opacity=".8" />
              </g>
              <g className="g-lights">
                {strings.map((s, i) => (
                  <g key={i}>
                    <path d={s.d} className="g-wire" />
                    {s.bulbs.map((b, j) => (
                      <g key={j} className="g-bulb" style={{ animationDelay: -((i * 7 + j * 3) % 11) * 0.37 + "s" }}>
                        <circle cx={b.x} cy={b.y + 6} r="9" fill="#ffd87a" filter="url(#g-soft)" className="g-halo" />
                        <circle cx={b.x} cy={b.y + 6} r="3.2" fill="#fff2c4" />
                      </g>
                    ))}
                  </g>
                ))}
              </g>
              <g className="g-night g-lasers">
                {lasers.map((l, i) => (
                  <circle
                    key={i}
                    cx={l.x}
                    cy={l.y}
                    r={l.r}
                    fill="#7dff6a"
                    className={"g-laser g-laser-" + l.path}
                    style={{ animationDelay: l.delay + "s" }}
                  />
                ))}
              </g>

              {/* The fly on the wall */}
              <g className="g-fly">
                <ellipse cx="852" cy="452" rx="5" ry="3.4" fill="#141414" />
                <ellipse cx="848" cy="446" rx="5" ry="2.6" fill="#cfe6ee" opacity=".8" transform="rotate(-30 848 446)" />
                <ellipse cx="856" cy="446" rx="5" ry="2.6" fill="#cfe6ee" opacity=".8" transform="rotate(30 856 446)" />
              </g>
            </svg>

            <a className={pin + " left-[14.75%] top-[87%]"} href="/playspace">
              Take the swing
            </a>
            <a className={pin + " left-[65.6%] top-[73%]"} href="/playspace/night-garden">
              Hammock
            </a>
            <a className={pin + " left-[86%] top-[44%]"} href="#windows">
              Into the yellow room
            </a>
            <button
              className="grounds-fly absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: "53.25%", top: "59.5%" }}
              aria-pressed={watching}
              aria-label={watching ? "Stop watching from the wall" : "Watch from the wall, like a fly"}
              title="Fly on the wall"
              onClick={() => watch(!watching)}
            />

            {watching &&
              overheard[phase].map(([x, y, text]) => (
                <p
                  key={text}
                  className="grounds-note absolute max-w-[15rem] -translate-x-1/2 rounded-lg px-3 py-2 font-serif text-sm sm:text-base"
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
            className="rounded-full border border-[#7fe0d2]/60 px-5 py-3 text-sm text-[#bff3ea] hover:bg-[#7fe0d2]/10"
            aria-pressed={watching}
            onClick={() => watch(!watching)}
          >
            {watching ? "Back to the party" : "Watch from the wall"}
          </button>
        </div>
      </div>
    </section>
  );
}
