// Each landscape is painted once at viewport resolution, then dissolved into the next.
const flights = [
  ['Honey Bay', '#522f74','#fc916c','#ffdd94','#492751','#91c775',293.66],
  ['The Firefly Wood','#071b32','#207772','#abdb8d','#062635','#70d9b7',329.63],
  ['Amethyst Hollow','#130f30','#512b78','#e39ade','#221434','#ac8bee',392],
  ['The Southern Lights','#071037','#195580','#71f7df','#0f2042','#9edbea',440],
  ['First Light','#764574','#ffb281','#fff1b5','#713953','#f2ab75',523.25]
];
const perFlight = 4;
let level = 0, muted = false, pausedFlight = false;
const zone = document.querySelector('#zone');
const meter = document.querySelector('#progress');
const title = document.querySelector('#arrival');
let announcement;
function landscape(n) {
  const [,sky,haze,light,ink,moss] = flights[n];
  const w=innerWidth,h=innerHeight;
  const canvas=document.createElement('canvas');
  const scale=Math.min(devicePixelRatio,1.5);
  canvas.width=w*scale; canvas.height=h*scale;
  const c=canvas.getContext('2d');
  c.scale(scale,scale);
  let seed=383+n;
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function dot(x,y,r,color) {
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  }
  function polygon(points,color) {
    c.fillStyle=color;c.beginPath();
    for(const [x,y] of points)c.lineTo(x,y);
    c.closePath();c.fill();
  }
  const wash=c.createLinearGradient(0,0,0,h);
  wash.addColorStop(0,sky);wash.addColorStop(.53,haze);wash.addColorStop(.69,light);wash.addColorStop(1,ink);
  c.fillStyle=wash;c.fillRect(0,0,w,h);
  const x=w*(n===4?.35:.72), y=h*(n===4?.59:.31),r=Math.min(w,h)*.083;
  const halo=c.createRadialGradient(x,y,0,x,y,r*4);
  halo.addColorStop(0,light);halo.addColorStop(1,light+'00');
  dot(x,y,r*4,halo);
  if(n!==2)dot(x,y,r,'#fff7d9');
  for(let i=0;i<180;i++)dot(rand()*w,rand()*h*.6,rand()*1.25,'#fffde699');
  if(n===3){
    for(let i=0;i<w;i+=2){
      const base=h*(.32+.11*Math.sin(i/w*8)+.03*Math.cos(i/w*17));
      const ribbon=c.createLinearGradient(0,base-h*.32,0,base);
      ribbon.addColorStop(0,'#9269ff00');ribbon.addColorStop(.85,'#54fec94a');ribbon.addColorStop(1,'#bcffde00');
      c.fillStyle=ribbon;c.fillRect(i,0,2,base+rand()*8);
    }
  }
  for(let j=0;j<4;j++){
    const ridge=[[0,h]];
    for(let u=0;u<=w+3;u+=3){
      const z=u/w;
      ridge.push([u,h*(.49+j*.073+.106*Math.sin(z*6+j*2)+.039*Math.sin(z*18+j)+.014*Math.sin(z*43)+rand()*.006)]);
    }
    ridge.push([w,h]);polygon(ridge,ink+['45','68','98','dd'][j]);
  }
  if([0,3,4].includes(n)){
    const water=c.createLinearGradient(0,.71*h,0,h);
    water.addColorStop(0,n===0?'#398691':haze);water.addColorStop(1,ink);
    c.fillStyle=water;c.fillRect(0,h*.71,w,h*.29);
    for(let i=0;i<550;i++){
      const u=rand()*w,v=rand();
      c.fillStyle=Math.abs(u-x)<r*(.25+v)?light+'bb':'#fffdf63b';
      c.fillRect(u,h*(.71+.29*v),1+rand()*w*.033,1+v);
    }
    if(n===0)for(let i=0;i<85;i++){
      const u=rand()**2*w*.46,v=h*(.7+.22*(1-u/(w*.46))+rand()*.055),a=5+rand()*10;
      c.fillStyle=['#ebb890','#9ad7cb','#f4cb7b','#df8681'][i%4];c.fillRect(u,v,a,a*.72);
      polygon([[u-2,v],[u+a*.5,v-a*.46],[u+a+2,v]],ink);
      c.fillStyle=ink;c.fillRect(u+a*.35,v+2,2,4);
    }
  }
  if(n===1||n===4){
    function branch(x,y,len,angle,depth){
      const a=x+Math.sin(angle)*len,b=y-Math.cos(angle)*len;
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(a-x)*.3,y+(b-y)*.65,a,b);
      c.strokeStyle=ink;c.lineWidth=Math.max(1,len*.09);c.stroke();
      if(depth>0){
        for(const sign of [-1,1])branch(a,b,len*(.62+rand()*.17),angle+sign*(.16+rand()*.55),depth-1);
      }else dot(a,b,rand()*h*.04,ink+'91');
    }
    for(let i=0;i<(n===1?12:3);i++){
      c.globalAlpha=.16+i*.044;
      branch(rand()*w,h,h*(.22+rand()*.21),rand()*.34-.17,6);
    }
    c.globalAlpha=1;
    branch(w*.97,h,h*.39,-.21,7);
    if(n===1)for(let i=0;i<110;i++){
      const u=rand()*w,v=rand()*h;
      dot(u,v,5,'#d3ff751e');dot(u,v,1.35,'#edffa2');
    }
  }
  if(n===2)for(let i=0;i<100;i++){
    const u=rand()*w,v=i%2?h:0,a=7+rand()*w*.039;
    const tip=[u+(rand()-.5)*a,v+(i%2?-1:1)*h*(.05+rand()*.32)];
    polygon([[u-a,v],tip,[u+a,v]],ink+'dc');
    polygon([[u-a,v],tip,[u,v]],'#9451cd85');
    polygon([[u,v],tip,[u+a*.16,v]],'#f4bcff6b');
  }
  document.body.style.setProperty('--moss',moss);
  const old=document.querySelector('#scenery canvas');
  document.querySelector('#scenery').prepend(canvas);
  if(old){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      old.animate([{opacity:1},{opacity:0}],{duration:1500,fill:'forwards'}).finished.then(()=>old.remove());
    else old.remove();
  }
}
function announce(line){
  title.textContent=line;title.style.opacity=1;
  clearTimeout(announcement);announcement=setTimeout(()=>title.style.opacity=0,2400);
}
function updateFlight(){
  displayScale();
  const next=Math.floor(score/perFlight)%flights.length;
  if(next!==level || score===0){
    level=next;landscape(level);
    if(score && score%100!==0 && !migration)announce(level?flights[level][0]:'Full circle · '+score+' drops');
  }
  zone.textContent=document.body.classList.contains('quiet')?flights[level][0]:(level+1)+' / '+flights.length+'   ·   '+flights[level][0];
  meter.textContent='◆ '.repeat(score%perFlight)+'◇ '.repeat(perFlight-score%perFlight);
  scoreEl.textContent=score+' drops';
}
function chime(freq,delay=0,volume=1){
  const t=audioCtx.currentTime+delay;
  for(const [ratio,vol] of [[1,.12],[2.003,.036],[3.01,.01]]){
    const osc=audioCtx.createOscillator(),env=audioCtx.createGain();
    osc.frequency.value=freq*ratio;
    osc.connect(env).connect(audioCtx.destination);
    env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(vol*volume,t+.012);
    env.gain.exponentialRampToValueAtTime(.0001,t+1.7);
    osc.start(t);osc.stop(t+1.75);
  }
}

const splashEvery = 10;
function dewSplash(x, y) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tint = flights[level][3];
  const splash = document.createElement('div');
  splash.className = 'dew-splash';
  splash.style.cssText = 'position:absolute;pointer-events:none;z-index:45;width:0;height:0;';
  splash.style.left = x+'px';
  splash.style.top = y+'px';
  container.appendChild(splash);
  const label = document.createElement('span');
  label.textContent = document.body.classList.contains('quiet') ? '✦' : '✦ '+score;
  label.style.cssText = 'position:absolute;white-space:nowrap;font:bold 22px Georgia;color:#fff4bd;text-shadow:0 1px 5px #241538,0 0 9px #59355a;';
  label.style.top = (y<160 ? 28 : -50)+'px';
  label.style.left = '22px';
  splash.appendChild(label);
  const fade = label.animate([
    {opacity:0}, {opacity:1,offset:.12}, {opacity:1,offset:.68}, {opacity:0}
  ], {duration:1350,fill:'forwards'});
  fade.finished.then(()=>splash.remove());
  if(reduced)return;

  const ring = document.createElement('div');
  ring.style.cssText = 'position:absolute;left:-40px;top:-12px;width:80px;height:24px;box-sizing:border-box;border:2px solid #fffce4;border-radius:50%;box-shadow:0 0 10px #8affff,inset 0 0 8px #8affff';
  splash.appendChild(ring);
  ring.animate([{transform:'scale(.1)',opacity:1},{transform:'scale(2.6)',opacity:0}],
    {duration:780,easing:'ease-out',fill:'forwards'});

  // Paired arcs leave the flight path clear and fall back into the ripple.
  const reach = Math.min(1,innerWidth/650,innerHeight/480);
  for(let i=0;i<26;i++){
    const bead=document.createElement('i');
    const color=['#fff1a0','#92ffff',tint,'#ffffff'][i%4];
    const size=3+Math.random()*4;
    bead.style.cssText='position:absolute;border-radius:50%;background:'+color+';box-shadow:0 0 7px '+color+';width:'+size+'px;height:'+size+'px';
    splash.appendChild(bead);
    const dx=(i%2?1:-1)*(48+Math.random()*132)*reach;
    const height=(38+Math.random()*108)*reach;
    const frames=Array.from({length:19},(_,j)=>{
      const t=j/18;
      return {transform:'translate('+dx*t+'px,'+(4*height*t*(t-1)+26*t)+'px) scale('+(1-.65*t)+')',
        opacity:Math.min(1,(1-t)*4)};
    });
    bead.animate(frames,{duration:500+height*3,delay:Math.random()*100,fill:'both'});
  }
}

// A hundred wings over Honey Bay. Flight time stops with the game.
let migration = null;
const flightLength = 600;
function beginMigration() {
  const sky = document.createElement('canvas');
  sky.id='migration';
  sky.setAttribute('aria-hidden','true');
  sky.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3';
  document.body.appendChild(sky);
  const badge=document.createElement('div');
  badge.style.cssText='color:#ffea9e;font:14px Georgia;margin-top:4px';
  document.getElementById('ui-layer').appendChild(badge);
  migration={sky,badge,tick:0,still:matchMedia('(prefers-reduced-motion: reduce)').matches,
    flock:Array.from({length:100},(_,i)=>({
      phase:i*2.39996, depth:Math.sqrt((i+.5)/100), lag:Math.random()*1.9,
      scale:.45+Math.random()*.72
    }))};
  clearTimeout(announcement);
  title.style.fontSize='clamp(20px,4.6vw,54px)';
  title.style.background='linear-gradient(90deg,transparent,#170d39a6 35%,#170d39a6 65%,transparent)';
  title.style.padding='6px 0';
  title.textContent=score+' · A hundred wings';
  title.style.opacity=1;
  birdEl.style.filter='drop-shadow(0 0 5px white) drop-shadow(0 0 12px gold)';
  drawMigration();
}

function advanceMigration(){
  const m=migration;
  if(!m)return;
  if(m.tick%60===0)m.badge.textContent='✦ Dew magnet · '+(10-m.tick/60)+'s';
  if(m.tick===155)title.style.opacity=0;
  if(++m.tick>=flightLength){
    m.sky.remove();m.badge.remove();migration=null;
    birdEl.style.filter='';title.style.fontSize='';title.style.background='';title.style.padding='';
  }
}

function drawMigration(){
  const m=migration;
  if(!m)return;
  const {sky,flock,still}=m;
  const w=innerWidth,h=innerHeight;
  if(still && m.tick && sky.width===w && sky.height===h)return;
  if(sky.width!==w || sky.height!==h){sky.width=w;sky.height=h}
  const c=sky.getContext('2d');
  const t=still?4:m.tick/60;
  const fade=Math.min(1,t*1.6,(10-t)*1.15);
  c.clearRect(0,0,w,h);
  c.globalAlpha=fade;
  const veil=c.createLinearGradient(0,0,0,h*.83);
  veil.addColorStop(0,'#080a32ef');veil.addColorStop(.48,'#2c195d9e');veil.addColorStop(1,'#23114900');
  c.fillStyle=veil;c.fillRect(0,0,w,h);
  const glow=c.createLinearGradient(0,0,0,h*.39);
  glow.addColorStop(0,'#59efff00');glow.addColorStop(.54,'#729aff55');
  glow.addColorStop(.92,'#5effcbad');glow.addColorStop(1,'#ffcafa00');
  c.fillStyle=glow;
  for(let i=0;i<240;i++){
    const u=i/240;
    const y=h*(-.12+.095*Math.sin(u*6+t*.72)+.039*Math.cos(u*15-t)+.009*Math.sin(i*4));
    c.setTransform(1,0,-.28,1,u*w*1.25,y);
    c.fillRect(0,0,w/192+1.7,h*.39);
  }
  c.resetTransform();
  for(const b of flock){
    const a=b.phase, s=b.scale;
    c.globalAlpha=fade*(.6+.4*Math.sin(a+t*3));
    c.fillStyle='#fff3bf';
    c.fillRect((a*53.9)%w,((a*101.3)%(h*.56)),s*2,s*2);
    // Travel along staggered paths. The front of the flock turns first.
    const q=t-b.lag;
    const x=w*(.11+.088*q+.155*Math.sin(q*.79)+.18*b.depth*Math.cos(a+q*.65));
    let y=h*(.42-.16*Math.sin(q*1.02)+.135*b.depth*Math.sin(a+q*.65));
    if(m.tick<205 && x>w*.16 && x<w*.84){
      const space=Math.min(1,(205-m.tick)/50)*Math.min(1,(x/w-.16)*10,(.84-x/w)*10);
      const lane=Math.sin(a)>0 ? .16 : .52;
      y+=(h*(lane+.066*Math.cos(a+q*.65)*b.depth)-y)*space;
    }
    const flap=Math.sin(t*10/s+a);
    c.globalAlpha=fade*Math.min(1,Math.max(0,q*1.6));
    c.setTransform(s,0,0,s,x,y);
    c.rotate(-.32*Math.cos(q)+.16*Math.sin(a));
    c.fillStyle=b.depth<.65?'#fff6c4':'#ffd88f';
    c.beginPath();c.moveTo(-7,flap*6);
    c.quadraticCurveTo(-3,-3,0,0);c.quadraticCurveTo(3,-3,7,flap*6);
    c.quadraticCurveTo(3,flap*2,0,3);c.quadraticCurveTo(-3,flap*2,-7,flap*6);
    c.fill();c.resetTransform();
  }
  c.globalAlpha=1;
}

// Each lap changes one pitch, adds one or takes one away, including the wrap.
const turns = [
  [0,2,4,7,9],
  [0,2,3,7,9],
  [0,2,3,5,7,9],
  [0,2,3,5,7,9,10],
  [0,2,3,5,7,8,10],
  [0,1,3,5,7,8,10],
  [0,1,3,5,7,8],
  [0,2,3,5,7,8],
  [0,2,4,5,7,8],
  [0,2,4,5,7,9]
];
const tuning = document.getElementById('tuning');
const pitches = ['D','E♭','E','F','F♯','G','G♯','A','B♭','B','C','C♯'];
const lapSize = flights.length*perFlight;
const keyName = 'kh-forager-tuning-v1';
try {
  const saved = localStorage.getItem(keyName);
  if (Array.from(tuning.options).some(o=>o.value===saved)) tuning.value=saved;
} catch {}
function scaleAt(total) {
  if(tuning.value==='original')return null;
  const lap=Math.floor(total/lapSize);
  return turns[tuning.value==='revolve'?lap%turns.length:Number(tuning.value)];
}
function pitch(semitones) {
  return flights[0][6]*2**(semitones/12);
}
function displayScale(){
  const scale=scaleAt(score);
  document.getElementById('pitches').textContent=scale?scale.map(n=>pitches[n]).join('  '):'Original flight';
}
tuning.onchange=()=>{
  displayScale();
  try { localStorage.setItem(keyName,tuning.value); } catch {}
  tuning.blur();
};
function playDew(total){
  const scale=scaleAt(total);
  const previous=scaleAt(total-1);
  const accent=scale.find(n=>!previous.includes(n));
  // When a note disappears let its nearest surviving neighbor answer.
  const lost=previous.find(n=>!scale.includes(n));
  const lead=accent ?? (lost===undefined ? 0 : scale.find(n=>n>lost) ?? 12);
  const third=scale.find(n=>n===3 || n===4);
  if(total%100===0){
    const run=[...scale,12,...scale.slice(1).map(n=>12+n),24];
    run.forEach((n,i)=>chime(pitch(n),i*1.32/run.length,.57));
    [lead+12,7,-5,0].forEach((n,i)=>chime(pitch(n),1.5+i*.135,.59));
  }else if(total%splashEvery===0){
    [0,third,7,12,12+(lead||third)].forEach((n,i)=>chime(pitch(n),i*.105,.8));
  }else{
    // A climbing phrase for each landscape. Begin a new lap on its changed note.
    const beat=total%lapSize;
    const priorLap=total>lapSize ? scaleAt(total-beat-1) : scale;
    const start=scale.findIndex(n=>!priorLap.includes(n));
    const degree=(beat-1+Math.max(0,start))%scale.length;
    chime(pitch(scale[degree]+(beat>12?12:0)));
    if(total%perFlight===0){
      chime(pitch(7),.18,.6);
      chime(pitch(12),.38,.7);
    }
  }
}
