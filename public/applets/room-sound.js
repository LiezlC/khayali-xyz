/* One small, gesture-started instrument per standalone room. */
window.roomSound = (() => {
  let ctx, bus, noise, muted = false;
  function wake() {
    if (!window.AudioContext) return;
    if (!ctx) {
      ctx = new AudioContext();
      bus = ctx.createGain();
      bus.gain.value = muted ? 0 : .64;
      bus.connect(ctx.destination);
      noise = ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
      const samples = noise.getChannelData(0);
      for(let i=0;i<samples.length;i++) samples[i] = Math.random()*2-1;
    }
    if(ctx.state==='suspended') void ctx.resume();
  }
  function play(hz, volume=.1, seconds=.7, pan=0, delay=0, type='sine') {
    if(!ctx || muted || document.hidden || ctx.state!=='running' && ctx.state!=='suspended')return;
    const t=ctx.currentTime+delay;
    const env=ctx.createGain(), stereo=ctx.createStereoPanner();
    stereo.pan.value=Math.max(-1,Math.min(1,pan));
    env.connect(stereo).connect(bus);
    env.gain.setValueAtTime(0,t);
    env.gain.linearRampToValueAtTime(volume,t+.007);
    env.gain.exponentialRampToValueAtTime(.00001,t+seconds);
    let source;
    if(type==='noise'){
      source=ctx.createBufferSource();
      source.buffer=noise;
      source.loop=true;
      source.playbackRate.value=.7+Math.random()*.6;
      const filter=ctx.createBiquadFilter();
      filter.type='bandpass';
      filter.frequency.value=hz;
      source.connect(filter).connect(env);
    }else{
      source=ctx.createOscillator();
      source.type=type;
      source.frequency.value=hz;
      source.connect(env);
    }
    source.start(t);source.stop(t+seconds+.01);
  }
  function toggle(button) {
    wake();
    muted=!muted;
    if(bus)bus.gain.setTargetAtTime(muted?0:.64,ctx.currentTime,.015);
    button.textContent=muted?'Sound off':'Sound on';
    button.setAttribute('aria-pressed',String(!muted));
  }
  return {wake,play,toggle};
})();
