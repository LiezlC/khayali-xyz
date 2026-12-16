'use client'

import {useEffect,useState} from 'react'
import StarDuet from './StarDuet'
import PortalPreview from './PortalPreview'
import { MotionToggle } from './Immersion'

type Work = { title:string; note:string; path:string; image:string; tone:string; span?:string }

const works: Work[] = [
  {title:'Three-Body Studio',note:'Three bodies, one gravity, no solution. Close passes ring like glass. In the Observatory.',path:'/observatory/three-body',image:'/images/playspace/exhibits/three-body-studio.webp',tone:'#69dfcc',span:'md:col-span-5'},
  {title:'Neon Rain',note:'A city remembers in reflections.',path:'/applets/art-mindfulness/mindfulness-sound/neon-rain-zen-walk/index.html',image:'/images/playspace/exhibits/neon-rain.webp',tone:'#d94f91',span:'md:col-span-5'},
  {title:'Chromatic Dialogue',note:'Two palettes enter. A conversation emerges.',path:'/applets/art-mindfulness/visual-art/chromatic-dialogue-interactive-art/index.html',image:'/images/playspace/exhibits/chromatic-dialogue.webp',tone:'#d89a4b',span:'md:col-span-4'},
  {title:'Noir Studio',note:'Light, shadow, and intention.',path:'/applets/art-mindfulness/visual-art/noir-abstract-studio/index.html',image:'/images/playspace/exhibits/noir-studio.webp',tone:'#69635c',span:'md:col-span-3'},
  {title:'BitSoil Farm',note:'Small systems. Living soil. Slow yields.',path:'/applets/art-mindfulness/farming-sim/bitsoil-farm-the-digital-detox/index.html',image:'/images/playspace/exhibits/bitsoil-farm.webp',tone:'#73a96b',span:'md:col-span-4'},
  {title:'Dreamscape Forager',note:'Drift, hop, and gather dewdrops in a floating dream.',path:'/applets/art-mindfulness/farming-sim/dreamscape-forager/index.html',image:'/images/playspace/exhibits/dreamscape-forager.webp',tone:'#65b8bd'},
  {title:'Sunday Braai',note:'Smoke, stories, and sound. Come closer.',path:'/applets/art-mindfulness/farming-sim/sunday-braai-simulator/index.html',image:'/images/playspace/exhibits/sunday-braai.webp',tone:'#c86a45',span:'md:col-span-4'},
  {title:'Orbital Bistro',note:'Menus for moons. Recipes for strange days.',path:'/applets/art-mindfulness/misc-toys/orbital-bistro-edge-of-the-void/index.html',image:'/images/playspace/exhibits/orbital-bistro.webp',tone:'#48a7a3',span:'md:col-span-4'},
  {title:'Authentic Human Simulator',note:'Not perfect. Surprisingly human. Sometimes.',path:'/applets/speculative-ai-futures/authentic-human-simulator/index.html',image:'/images/playspace/exhibits/authentic-human.webp',tone:'#b56ab7',span:'md:col-span-5'},
  {title:'Deep Dive',note:'Submerge. Follow the signals down.',path:'/applets/art-mindfulness/mindfulness-sound/deep-dive-interactive-experience/index.html',image:'/images/playspace/exhibits/deep-dive.webp',tone:'#4ca2bf',span:'md:col-span-7'},
  {title:'Abstractify',note:'A kinetic canvas for making rather than browsing.',path:'/applets/art-mindfulness/visual-art/abstractify-kinetic-canvas/index.html',image:'/images/playspace/exhibits/abstractify.webp',tone:'#c69451',span:'md:col-span-4'},
  {title:'Can AI Speak Dog?',note:'Hear a bark—or bring your own for a playful reading.',path:'/applets/speculative-ai-futures/ai-dog-translator-decoding-the-bark/index.html',image:'/images/playspace/exhibits/speak-dog.webp',tone:'#55aaa7',span:'md:col-span-4'},
]

function Arrow(){return <svg viewBox="0 0 28 12" aria-hidden="true" className="w-7"><path d="M1 6h24m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1"/></svg>}

function Frame({work,large=false,className=''}:{work:Work;large?:boolean;className?:string}){
  const frameStyle = {
    '--tone': work.tone,
    borderColor: `${work.tone}62`,
    boxShadow: `inset 0 0 0 1px ${work.tone}0d, 0 0 22px ${work.tone}08`,
  } as React.CSSProperties
  return <a href={work.path} target="_blank" rel="noopener noreferrer" style={frameStyle} className={`ps-frame group relative min-w-0 w-full overflow-hidden border bg-[#050a13] transition-shadow duration-500 hover:shadow-[0_0_28px_var(--tone)] ${large?'min-h-[28rem]':'min-h-[10rem]'} ${className}`}>
    <img src={work.image} alt="" className={`absolute inset-0 h-full w-full object-cover saturate-[.82] transition duration-700 group-hover:scale-[1.025] group-hover:saturate-100 ${large?'opacity-72 group-hover:opacity-92':'opacity-80 brightness-[.94] group-hover:opacity-100 group-hover:brightness-100'}`}/>
    <div className={`absolute inset-0 ${large?'bg-gradient-to-t from-[#020711]/95 via-transparent to-[#020711]/25':'bg-gradient-to-r from-[#020711]/95 via-[#020711]/55 to-transparent'}`}/>
    {large&&<div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 overflow-hidden p-5 text-[.62rem] uppercase tracking-[.2em] text-[#d9b4cf]"><span>OmniCanvas</span><span className="hidden whitespace-nowrap sm:block">layers · particles · field</span></div>}
    <div className={`absolute ${large?'inset-x-0 bottom-0 p-5 sm:p-6 sm:flex sm:items-end sm:justify-between sm:gap-6':'inset-0 p-5 flex flex-col justify-end max-w-[78%]'}`}>
      <div><h3 style={{color:large?'#eadbc8':work.tone,textShadow:`0 0 15px ${work.tone}55`}} className={`${large?'text-3xl':'text-xl'} font-serif`}>{work.title}</h3><p className="mt-1.5 text-sm leading-snug text-[#aaa7a3]">{work.note}</p></div>
      <span className={`${large?'mt-4 border border-amber-400/70 bg-black/40 px-5 py-3 sm:mt-0 sm:px-8':'mt-4'} inline-flex shrink-0 items-center gap-3 text-[.62rem] uppercase tracking-[.22em] text-[var(--tone)]`}>{large?'Enter OmniCanvas':'Launch'} <Arrow/></span>
    </div>
  </a>
}

const cabinetKey='kh-cabinet-v1'
const slug=(w:Work)=>w.image.split('/').pop()!.split('.')[0]
const findWork=(id:string)=>works.find(w=>slug(w)===id)
export default function CuratedPlayspace(){
  const [saved,setSaved]=useState<string[]>([])
  const [shared,setShared]=useState<string[]>([])
  const [status,setStatus]=useState('')
  const [fallback,setFallback]=useState('')
  useEffect(()=>{
    const ids=new URLSearchParams(location.search).get('trail')
    if(ids)setShared(Array.from(new Set(ids.split(',').filter(findWork))))
    try{setSaved((localStorage.getItem(cabinetKey)||'').split(',').filter(findWork))}catch{}
  },[])
  function toggle(id:string){
    const next=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id]
    setSaved(next);setStatus('');setFallback('')
    try{localStorage.setItem(cabinetKey,next.join(','))}catch{setStatus('Kept for this visit only.')}
  }
  async function copyTrail(){
    const url=location.origin+'/playspace?trail='+saved.join(',')+'#cabinet'
    try{await navigator.clipboard.writeText(url);setStatus('Trail copied. Your stars stay here.')}catch{setFallback(url)}
  }
  function trail(ids:string[]){
    return <ol className="flex flex-wrap gap-3 py-4">{ids.map((id,i)=>{
      const work=findWork(id)!
      return <li key={id}><a href={work.path} target="_blank" rel="noopener noreferrer" className="block rounded-full border border-amber-200/40 px-4 py-2 text-sm text-amber-100 hover:bg-white/10">{i+1}. {work.title} ↗</a></li>
    })}</ol>
  }
  return <div className="playspace-v3 min-h-screen overflow-hidden bg-[#030914] text-white">
    <div className="pointer-events-none fixed inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_10%,rgba(113,45,115,.18),transparent_34%),radial-gradient(circle_at_10%_46%,rgba(188,115,45,.08),transparent_25%)]"/>

    <StarDuet/>
    <nav aria-label="Playspace shortcuts" className="relative flex flex-wrap justify-center gap-6 border-b border-amber-200/20 py-4 text-sm text-amber-100">
      <a href="#cabinet">Curiosity cabinet · {saved.length} ★</a>
      <a href="/playspace/night-garden">Night Garden →</a>
    </nav>
    <section className="relative border-b border-amber-500/20 px-5 py-10 lg:px-[3vw] lg:py-12">
      <div className="mx-auto grid min-w-0 w-full gap-5 lg:grid-cols-[.58fr_1.38fr_.76fr] lg:items-stretch">
        <header className="relative flex flex-col justify-center py-9 lg:pr-10">
          <div className="mb-5"><MotionToggle /></div>
          <h1 className="font-serif text-6xl leading-none text-[#f0dfc8] md:text-8xl">Playspace</h1>
          <p className="mt-7 max-w-sm text-xl leading-relaxed text-[#b7b0a8]">A small exhibition drawn from<br className="hidden xl:block"/> a very large cupboard.</p>
          <svg viewBox="0 0 420 110" className="mt-12 w-full text-amber-300/45" aria-hidden="true"><path d="M0 85C92 9 158 113 228 38s111 43 192-23M0 98c108-35 166 19 254-19s102 5 166-27" fill="none" stroke="currentColor" strokeWidth=".7" strokeDasharray="2 5"/><circle cx="228" cy="38" r="3" fill="currentColor"/><circle cx="365" cy="39" r="2" fill="currentColor"/></svg>
        </header>
        <PortalPreview/>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <Frame work={{title:'The Memory Loom',note:'Weave fragments. Reveal patterns.',path:'/applets/art-mindfulness/memory-pattern-games/the-memory-loom/index.html',image:'/images/playspace/04-memory-loom.webp',tone:'#8f683c'}}/>
          <Frame work={{title:'Möbius Data',note:'Turn the loop. Find another angle.',path:'/applets/speculative-ai-futures/mobius-data-self-referential-consciousness/index.html',image:'/images/playspace/11-mobius.webp',tone:'#4aa9a7'}}/>
        </div>
      </div>
    </section>

    <section className="relative border-b border-amber-500/20 px-5 py-10 lg:px-[3vw]">
      <div className="mx-auto grid w-full gap-10 lg:grid-cols-[clamp(220px,17vw,340px)_1fr]">
        <header id="cabinet" className="scroll-mt-44">
          <h2 className="font-serif text-4xl text-orange-100">The curiosity cabinet</h2>
          <p className="mt-4 leading-relaxed text-slate-300">Star a few favorites in the order you’d like someone to play them. Your collection stays in this browser.</p>
          {shared.length>0&&<><h3 className="mt-6 text-teal-200">A trail left for you</h3>{trail(shared)}</>}
          {saved.length>0&&<><h3 className="mt-6 text-teal-200">Your trail</h3>{trail(saved)}<button onClick={copyTrail} className="rounded-full bg-orange-200 px-5 py-3 text-sm font-bold text-black">Copy trail link</button></>}
          <p role="status" className="mt-2 text-sm text-teal-200">{status}</p>
          {fallback&&<input className="w-full text-black" aria-label="Trail link" readOnly onFocus={e=>e.target.select()} value={fallback}/>}
        </header>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] auto-rows-[clamp(12rem,15vw,16rem)] gap-3">{works.map(work=>{
          const id=slug(work),active=saved.includes(id)
          return <div key={id} className="relative min-w-0"><Frame work={work} className="block h-full min-h-0"/>
          <button aria-label={'Save '+work.title} aria-pressed={active} onClick={()=>toggle(id)} className="absolute right-2 top-2 z-10 h-11 w-11 rounded-full border border-amber-100/50 bg-black/80 text-2xl text-amber-200 hover:bg-teal-900">{active?'★':'☆'}</button></div>
        })}</div>
      </div>
    </section>

    <section className="relative border-b border-amber-500/20 px-5 py-10 lg:px-[3vw]">
      <a href="/playspace/night-garden" className="group mx-auto flex w-full flex-col items-start justify-between gap-4 border border-purple-400/40 bg-gradient-to-r from-[#0b0716] via-[#070b16] to-[#070b16] px-7 py-8 transition hover:border-purple-300 sm:flex-row sm:items-center">
        <span>
          <span className="block text-[.62rem] uppercase tracking-[.25em] text-purple-300/80">A composite walk · new</span>
          <span className="mt-2 block font-serif text-3xl text-[#e8ddf3]">🏮 The Night Garden</span>
          <span className="mt-2 block max-w-xl text-sm leading-relaxed text-[#9c95ad]">Twenty-five soundscapes planted along one path. Walk it clearing by clearing; lanterns stay lit where you have been.</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-3 text-[.62rem] uppercase tracking-[.22em] text-purple-300 group-hover:text-purple-200">Enter the garden <Arrow/></span>
      </a>
    </section>

  </div>
}
