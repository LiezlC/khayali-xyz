"use client";
import { useEffect, useRef, useState } from "react";

const base = "/applets/";
const sounds = [
  ["Lumina Grove", "Enter the grove and touch the floating lights. Switch on the wind chimes for company.", "art-mindfulness/mindfulness-sound/lumina-grove-interactive-soundscape", "#88e2ce", 293.66],
  ["Circle of Unity", "Each hand adds a note. Play the circle back and add to it as it sings.", "art-mindfulness/mindfulness-sound/circle-of-unity-interactive-harmony", "#e4adff", 329.63],
  ["The Whispering Gate", "Find the lights in the dark. Each rings a little closer to the other side.", "art-mindfulness/mindfulness-sound/the-mystic-doorway", "#ffce7a", 440],
  ["Dreamscape Forager", "Tap to jump. Catch a dewdrop and listen for the answer.", "art-mindfulness/farming-sim/dreamscape-forager", "#ff9e93", 493.88],
  ["Neuro-Harmonic Resonator", "Touch a patch of the brain to hear its note. Try Memory Matrix for a challenge.", "art-mindfulness/mindfulness-sound/neuro-harmonic-resonator", "#91d2ff", 587.33],
  ["Deep Dive", "Tap the sky for bells and the water for lower notes. Listen for the echo on the opposite side.", "art-mindfulness/mindfulness-sound/deep-dive-interactive-experience", "#69e4ea", 659.25],
  ["Chromatic Dialogue", "Choose Play a duet. Share a touchscreen or take turns with the mouse.", "art-mindfulness/visual-art/chromatic-dialogue-interactive-art", "#ec97df", 261.63],
  ["Neon Rain", "Choose a surface and press Hear the rain. Catch a floating light for a chord.", "art-mindfulness/mindfulness-sound/neon-rain-zen-walk", "#84ddef", 311.13],
  ["The Memory Loom", "Catch the floating symbols. Open the story as it appears.", "art-mindfulness/memory-pattern-games/the-memory-loom", "#fed489", 349.23],
  ["Sunday Braai", "Light the fire after cleanup. Tap Serve and choose a portion to meet the next guest.", "art-mindfulness/farming-sim/sunday-braai-simulator", "#f99572", 392],
  ["Can AI Speak Dog?", "Ask the dogs about the party. They’ve been watching from the railing.", "speculative-ai-futures/ai-dog-translator-decoding-the-bark", "#92dfbb", 466.16],
] as const;

export default function Chimes() {
  const [index, select] = useState(0);
  const second = index >= 6;
  const [open, show] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const [name, hint, path, color] = sounds[index];
  useEffect(() => {
    function sync() {
      const room = new URLSearchParams(location.search).get("play");
      const i = sounds.findIndex((s) => s[2].split("/").pop() === room);
      if (i >= 0) select(i);
    }
    sync();
  }, []);
  useEffect(() => () => { void audio.current?.close(); }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  function ring(i: number) {
    select(i);
    if (!window.AudioContext) return;
    const ctx = audio.current ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;
    for (const [ratio, volume, length] of [[1,.075,2.8],[2.01,.025,1.4],[4.07,.009,.65]]) {
      const bell = ctx.createOscillator(), gain = ctx.createGain();
      bell.frequency.value = sounds[i][4] * ratio;
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(volume,t+.012);
      gain.gain.exponentialRampToValueAtTime(.00001,t+length);
      bell.connect(gain).connect(ctx.destination);
      bell.start(t);
      bell.stop(t+length);
    }
  }

  return <section aria-label="Wind chimes" id="chimes" className="border-y border-amber-200/20 bg-[radial-gradient(ellipse_at_30%_0%,#342546,#100e20_75%)] text-orange-50">
    <div className="mx-auto grid max-w-6xl items-center gap-5 px-[5%] py-6 md:grid-cols-2">
      <div className="text-center">
        <h2 className="font-serif text-3xl">Wind chimes</h2>
        <p className="mt-1 text-sm text-orange-100/80">Play a chime to find a room.</p>
        <div className="mt-3 flex justify-center gap-2 text-sm">
          <button aria-pressed={!second} className="rounded-full border border-amber-100/40 px-4 py-2 aria-pressed:bg-amber-100 aria-pressed:text-black" onClick={()=>select(0)}>First set</button>
          <button aria-pressed={second} className="rounded-full border border-amber-100/40 px-4 py-2 aria-pressed:bg-amber-100 aria-pressed:text-black" onClick={()=>select(6)}>Five more</button>
        </div>
        <div className="mx-auto mt-4 flex max-w-sm justify-around rounded-t-[50%] border-t-2 border-amber-200/70">
          {sounds.map(([title,,,tint],i) => (i >= 6) === second && <button key={title} aria-label={title} aria-pressed={i===index}
            onClick={() => ring(i)} className="group flex h-36 w-1/6 min-w-11 flex-col items-center rounded-xl focus-visible:outline" style={{color:tint}}>
            <span className="w-px bg-current opacity-70" style={{height:second ? [14,23,29,23,14][i-6] : [14,23,29,29,23,14][i]}} />
            <span className="w-5 rounded-full border border-current group-hover:brightness-125 group-active:scale-90"
              style={{height:85-(i%6)*9,background:'linear-gradient(95deg,#10051e,currentColor 38%,#fff9df 46%,currentColor 57%,#271532)',boxShadow:index===i?'0 0 24px currentColor':'none'}} />
            <span className="h-3 w-px bg-current"/><span className="h-3 w-3 rotate-45 border border-current" style={{background:index===i?tint:'transparent'}}/>
          </button>)}
        </div>
      </div>
      <div className="text-center md:text-left">
        <div aria-live="polite">
          <h3 className="font-serif text-3xl" style={{color}}>{name}</h3>
          <p className="mx-auto my-3 min-h-14 max-w-md md:mx-0">{hint}</p>
        </div>
        <button className="rounded-full px-6 py-3 font-semibold text-black" style={{backgroundColor:color}} onClick={()=>show(true)}>Play here →</button>
      </div>
    </div>
    {open && <dialog ref={dialog} onClose={()=>show(false)} aria-label={name} className="fixed inset-0 m-auto h-[100dvh] max-h-none w-screen max-w-none bg-[#100e20] text-orange-100 backdrop:bg-black">
      <div className="flex h-14 items-center justify-between gap-3 px-3">
        <button className="shrink-0 rounded-full border border-amber-200 px-4 py-2" onClick={()=>dialog.current?.close()}>← Back to salon</button>
        <span className="truncate">{name}</span>
      </div>
      <iframe className="block h-[calc(100dvh-3.5rem)] w-full border-0" title={name} src={base+path+"/index.html"} />
    </dialog>}
  </section>;
}
