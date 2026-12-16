/*
 * Dreamscape Forager: keepsakes.
 *
 * Loaded after surprises.js and built on its hooks (window.piSurprises).
 *
 *  - The Feynman point: the six 9s that start at digit 762 of pi set off one
 *    big, rare event. Pi resumes where the last visit stopped, so the digit
 *    can be reached over several visits.
 *  - A combo melody: quick catches in a row climb the scale as a tune. A miss
 *    lets it drift softly back down.
 *  - Sanctuary visitors: the huskies or the cat wander through now and then.
 *  - A field journal: a page for every surprise, filled in as you find them,
 *    with blanks for the ones still hiding. It keeps the song you made, to
 *    play again or save as a sound file.
 *  - A slow wind-down after each migration, so a round ends gently.
 *
 * Everything is counted in game steps, so Pause, the help card and the open
 * journal stop it all. Sounds use the scale the flight is in.
 */
(function () {
  "use strict";
  var api = window.piSurprises;
  if (!api) return;

  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var STEPS = 60;
  var clock = 0; // game steps that have run

  function quiet() { return document.body.classList.contains("quiet"); }
  function base() { return baseSpeed(); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  // Play a frequency if sound is on and the game is running.
  function sing(freq, delay, volume) {
    try {
      if (muted || pausedFlight) return;
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      chime(freq, delay || 0, volume);
    } catch (e) { /* sound is a nicety */ }
  }

  // ---- The journal's memory ---------------------------------------------
  var JKEY = "kh-forager-journal-v1";
  var journal = { found: {} };
  try {
    var stored = JSON.parse(localStorage.getItem(JKEY));
    if (stored && stored.found) journal = stored;
  } catch (e) {}
  function saveJournal() { try { localStorage.setItem(JKEY, JSON.stringify(journal)); } catch (e) {} }
  var lastRecorded = {};
  // Returns true the first time something is found.
  function record(key) {
    if (lastRecorded[key] !== undefined && clock - lastRecorded[key] < 180) return false; // one swarm, one entry
    lastRecorded[key] = clock;
    var f = journal.found[key];
    var fresh = !f;
    if (!f) f = journal.found[key] = { n: 0, first: flights[level][0] };
    f.n++;
    saveJournal();
    if (panelOpen) renderJournal();
    return fresh;
  }

  // ---- The combo melody -------------------------------------------------
  // Catches within two and a half seconds keep the tune climbing. The tune
  // goes up the scale in a step-back pattern (0 2 1 3 2 4 ...), so it reads
  // as a melody rather than a run.
  var QUICK = 150, DRIFT = 24;
  var combo = 0, lastCatch = -1e9, drifting = false, driftSoft = false, driftTick = 0;
  var song = [], SONG_MAX = 128;
  function contour(k) { var i = (k - 1) % 24; return Math.floor(i / 2) + (i % 2) * 2; }
  function catchNote() {
    combo++;
    lastCatch = clock;
    drifting = false;
    var f = api.noteFreq(contour(combo));
    sing(f, 0.07, combo > 1 ? 0.34 : 0.26);
    song.push({ f: f, t: clock });
    if (song.length > SONG_MAX) song.shift();
    if (combo >= 3) floatNote();
    if (panelOpen) renderSongLine();
  }
  function miss() {
    if (combo <= 0) return;
    drifting = true;
    driftSoft = true;
    driftTick = clock - DRIFT;
  }
  function tickCombo() {
    if (combo <= 0) return;
    if (!drifting && clock - lastCatch > QUICK) { drifting = true; driftSoft = false; driftTick = clock; }
    if (drifting && clock - driftTick >= DRIFT) {
      driftTick = clock;
      combo--;
      if (driftSoft && combo > 0) sing(api.noteFreq(contour(combo)), 0, 0.14);
    }
  }
  function floatNote() {
    if (reduced) return;
    var n = document.createElement("span");
    n.textContent = combo % 2 ? "♪" : "♫";
    n.setAttribute("aria-hidden", "true");
    n.style.cssText = "position:absolute;z-index:44;pointer-events:none;font:18px Georgia;color:#fff5db;text-shadow:0 0 6px var(--moss,#fff)";
    n.style.left = birdX + 14 + "px";
    n.style.top = birdY - 10 + "px";
    container.appendChild(n);
    var lift = 40 + Math.min(combo, 16) * 3;
    var a = n.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: "translate(-30px,-" + lift + "px)", opacity: 0 }],
      { duration: 1100, easing: "ease-out", fill: "forwards" });
    if (a && a.finished) a.finished.then(function () { n.remove(); }); else setTimeout(function () { n.remove(); }, 1200);
  }

  // A dewdrop that scrolls away uncaught is a miss.
  function checkMisses() {
    for (var i = 0; i < dewdrops.length; i++) {
      var d = dewdrops[i];
      if (!d.collected && !d.missed && d.x - speed < -50) { d.missed = true; miss(); }
    }
  }

  // ---- Keep the song: play it again, or save it as a sound file ----------
  function gaps() {
    var out = [];
    for (var i = 0; i < song.length; i++) {
      out.push(i + 1 < song.length ? clamp((song[i + 1].t - song[i].t) / STEPS, 0.14, 0.8) : 0);
    }
    return out;
  }
  var playing = null;
  function stopSong() {
    clearTimeout(playing);
    playing = null;
    if (audioCtx && (muted || pausedFlight)) audioCtx.suspend();
    if (panelOpen) renderSongLine();
  }
  function playSong() {
    if (playing) return stopSong();
    if (!song.length) return;
    if (muted) { songNote("Sound is off. Turn it on with Sound on, then play."); return; }
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
    } catch (e) { return; }
    var notes = song.slice(), wait = gaps(), i = 0;
    function next() {
      if (i >= notes.length) return stopSong();
      chime(notes[i].f, 0, 0.6);
      playing = setTimeout(next, (wait[i] || 0.6) * 1000);
      i++;
    }
    playing = setTimeout(next, 0);
    renderSongLine();
  }
  function offlineChime(ctx, freq, t, volume) {
    var partials = [[1, 0.12], [2.003, 0.036], [3.01, 0.01]];
    for (var p = 0; p < partials.length; p++) {
      var osc = ctx.createOscillator(), env = ctx.createGain();
      osc.frequency.value = freq * partials[p][0];
      osc.connect(env);
      env.connect(ctx.destination);
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(partials[p][1] * volume, t + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
      osc.start(t);
      osc.stop(t + 1.75);
    }
  }
  function toWav(samples, rate) {
    var peak = 0;
    for (var i = 0; i < samples.length; i++) peak = Math.max(peak, Math.abs(samples[i]));
    var gain = peak > 0 ? 0.9 / peak : 1;
    var buf = new ArrayBuffer(44 + samples.length * 2), v = new DataView(buf);
    function str(o, s) { for (var k = 0; k < s.length; k++) v.setUint8(o + k, s.charCodeAt(k)); }
    str(0, "RIFF"); v.setUint32(4, 36 + samples.length * 2, true); str(8, "WAVE");
    str(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, "data"); v.setUint32(40, samples.length * 2, true);
    for (var j = 0; j < samples.length; j++) v.setInt16(44 + j * 2, clamp(samples[j] * gain, -1, 1) * 32767, true);
    return new Blob([buf], { type: "audio/wav" });
  }
  function saveSong() {
    var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!song.length) return;
    if (!OAC) { songNote("This browser can't make a sound file."); return; }
    var wait = gaps(), times = [], t = 0.3;
    for (var i = 0; i < song.length; i++) { times.push(t); t += wait[i]; }
    var rate = 44100, ctx = new OAC(1, Math.ceil(rate * (t + 2.2)), rate);
    for (var n = 0; n < song.length; n++) offlineChime(ctx, song[n].f, times[n], 0.6);
    songNote("Making the sound file…");
    function done(buffer) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(toWav(buffer.getChannelData(0), rate));
      a.download = "dreamscape-forager-song.wav";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      songNote("Saved as dreamscape-forager-song.wav.");
    }
    var r = ctx.startRendering();
    if (r && r.then) r.then(done, function () { songNote("The sound file couldn't be made."); });
    else ctx.oncomplete = function (e) { done(e.renderedBuffer); };
  }

  // ---- Sanctuary visitors ---------------------------------------------------
  // Drawn like the dogs and the cat on the terrace at /visit, seen side on.
  function huskySvg(coat, mask) {
    return '<svg width="84" height="58" viewBox="0 0 84 58" style="overflow:visible">' +
      '<g class="kv-legs">' +
      [22, 29, 52, 59].map(function (x, i) {
        return '<g class="kv-leg" data-i="' + i + '" style="transform-origin:' + x + 'px 36px">' +
          '<path d="M' + x + ' 36 L' + x + ' 54" stroke="' + (i % 2 ? coat : mask) + '" stroke-width="5" stroke-linecap="round"/></g>';
      }).join("") + "</g>" +
      '<g class="kv-body">' +
      '<path d="M18 26 C6 22 6 6 16 7 C23 8 22 15 17 16" stroke="' + coat + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="40" cy="30" rx="25" ry="11" fill="' + coat + '"/>' +
      '<path d="M22 34 C34 42 50 42 62 34 C54 38 32 39 22 34 Z" fill="' + mask + '"/>' +
      '<path d="M56 26 C60 18 62 14 66 12 L70 24 C66 30 62 32 58 32 Z" fill="' + coat + '"/>' +
      '<ellipse cx="67" cy="13" rx="9" ry="8" fill="' + coat + '"/>' +
      '<path d="M70 12 L83 16 Q80 21 71 20 Z" fill="' + mask + '"/>' +
      '<path d="M62 16 Q68 22 74 20 L70 12 Z" fill="' + mask + '"/>' +
      '<path d="M60 8 L62 -3 L67 6 Z M66 6 L69 -4 L72 7 Z" fill="' + coat + '"/>' +
      '<circle cx="82" cy="16" r="1.8" fill="#141212"/><circle cx="70" cy="11" r="1.5" fill="#141212"/>' +
      "</g></svg>";
  }
  function catSvg() {
    var coat = "#1d1b1b", bib = "#efebe4";
    return '<svg width="56" height="44" viewBox="0 0 56 44" style="overflow:visible">' +
      '<g class="kv-legs">' +
      [15, 20, 33, 38].map(function (x, i) {
        return '<g class="kv-leg" data-i="' + i + '" style="transform-origin:' + x + 'px 28px">' +
          '<path d="M' + x + ' 28 L' + x + ' 41" stroke="' + coat + '" stroke-width="3.6" stroke-linecap="round"/></g>';
      }).join("") + "</g>" +
      '<g class="kv-body">' +
      '<g class="kv-tail" style="transform-origin:12px 24px"><path d="M12 24 C3 20 1 9 7 2" stroke="' + coat + '" stroke-width="3.6" fill="none" stroke-linecap="round"/></g>' +
      '<ellipse cx="26" cy="24" rx="15" ry="7.5" fill="' + coat + '"/>' +
      '<path d="M36 20 C40 24 40 30 37 32 C34 30 34 24 36 20 Z" fill="' + bib + '"/>' +
      '<circle cx="42" cy="14" r="7" fill="' + coat + '"/>' +
      '<path d="M37 10 L37 2 L42 8 Z M44 8 L48 1 L48 10 Z" fill="' + coat + '"/>' +
      '<circle cx="45" cy="13" r="1.3" fill="#d9e86a"/>' +
      "</g></svg>";
  }
  var GREY = ["#9a9a98", "#f1eee8"], BLACK = ["#232222", "#ece8e0"];
  var visitor = null;
  var nextVisitorAt = (40 + Math.random() * 35) * STEPS;
  var nextKind = Math.random() < 0.5 ? "cat" : "huskies";
  function visitorEl(markup, w, h) {
    var el = document.createElement("div");
    el.className = "kv-visitor";
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = "position:absolute;z-index:31;pointer-events:none;width:" + w + "px;height:" + h + "px;filter:drop-shadow(0 0 4px var(--moss,#fff)) brightness(.9)";
    el.innerHTML = markup;
    container.appendChild(el);
    return el;
  }
  function startVisitor() {
    var kind = nextKind;
    nextKind = Math.random() < 0.7 ? (kind === "cat" ? "huskies" : "cat") : kind;
    var walkers = kind === "cat"
      ? [{ el: visitorEl(catSvg(), 56, 44), gap: 0, h: 44 }]
      : [{ el: visitorEl(huskySvg(GREY[0], GREY[1]), 84, 58), gap: 0, h: 58 },
         { el: visitorEl(huskySvg(BLACK[0], BLACK[1]), 84, 58), gap: 96, h: 58 }];
    visitor = {
      kind: kind, walkers: walkers, phase: 0,
      x: reduced ? innerWidth * (kind === "cat" ? 0.62 : 0.34) : -110,
      vx: kind === "cat" ? 1.0 : 1.7,
      sitAt: innerWidth * (0.5 + Math.random() * 0.15), sat: 0, stay: reduced ? 6 * STEPS : 0,
    };
    record(kind);
    placeVisitor();
  }
  function placeVisitor() {
    var v = visitor;
    for (var i = 0; i < v.walkers.length; i++) {
      var w = v.walkers[i];
      w.el.style.left = v.x - w.gap + "px";
      w.el.style.top = innerHeight - 18 - w.h + "px";
      if (reduced) continue;
      var swing = Math.sin(v.phase + i * 1.3) * 24;
      var legs = w.el.querySelectorAll(".kv-leg");
      for (var j = 0; j < legs.length; j++) legs[j].style.transform = "rotate(" + ((j === 0 || j === 3) ? swing : -swing) + "deg)";
      var body = w.el.querySelector(".kv-body");
      if (body) body.style.transform = "translateY(" + (-Math.abs(Math.sin(v.phase + i)) * 1.6).toFixed(2) + "px)";
      var tail = w.el.querySelector(".kv-tail");
      if (tail) tail.style.transform = "rotate(" + (Math.sin(clock / 22) * 12).toFixed(1) + "deg)";
    }
  }
  function tickVisitor() {
    if (!visitor) {
      if (gameRunning && clock >= nextVisitorAt) startVisitor();
      return;
    }
    var v = visitor;
    if (reduced) {
      if (--v.stay <= 0) endVisitor();
      return;
    }
    if (v.kind === "cat" && !v.sat && v.x >= v.sitAt) v.sat = 4 * STEPS; // the cat stops to look around
    if (v.sat > 1) { v.sat--; }
    else { v.x += v.vx; v.phase += v.vx * 0.22; }
    placeVisitor();
    var tailEnd = v.x - v.walkers[v.walkers.length - 1].gap;
    if (tailEnd > innerWidth + 40) endVisitor();
  }
  function endVisitor() {
    for (var i = 0; i < visitor.walkers.length; i++) visitor.walkers[i].el.remove();
    visitor = null;
    nextVisitorAt = clock + (60 + Math.random() * 80) * STEPS;
  }

  // ---- Pace -----------------------------------------------------------------
  // The usual pace is the game as it was. "Slow, then faster" starts at the
  // slow pace and gains a little after every hundred drops.
  var PACES = { usual: 1, slow: 0.65, brisk: 1.3, fast: 1.6 };
  var PACE_KEY = "kh-forager-pace-v1";
  var paceSel = document.getElementById("pace");
  try {
    var savedPace = localStorage.getItem(PACE_KEY);
    if (paceSel && (PACES[savedPace] || savedPace === "rising")) paceSel.value = savedPace;
  } catch (e) {}
  window.paceFactor = function () {
    var v = paceSel ? paceSel.value : "usual";
    if (v === "rising") return Math.min(1.9, 0.65 + 0.15 * Math.floor(score / 100));
    return PACES[v] || 1;
  };
  function applyPace() { if (!settle && !api.active("slow")) speed = base(); }
  if (paceSel) paceSel.onchange = function () {
    try { localStorage.setItem(PACE_KEY, paceSel.value); } catch (e) {}
    applyPace();
    paceSel.blur();
  };
  speed = base();

  // ---- Short presses hop low, long presses fly higher --------------------
  // Every press starts the same hop. Let go quickly and the climb is cut short;
  // keep holding (up to about a quarter of a second) and gravity eases off.
  // A tap climbs about 40px, an ordinary click about 90 (as before), a long
  // hold about 165. Heights don't depend on the speed setting.
  var LIFT = 0.4, MAXHOLD = 14, CUT = -5.5;
  var held = false, heldFor = 0;
  window.liftFactor = function () { return held && heldFor < MAXHOLD ? LIFT : 1; };
  function canHop() {
    return !pausedFlight && !panelOpen && !(document.getElementById("kh-game-help") || {}).offsetHeight;
  }
  function press() {
    if (!canHop()) return;
    held = true;
    heldFor = 0;
  }
  function release() {
    if (!held) return;
    held = false;
    if (heldFor < MAXHOLD && velocityY < CUT) velocityY = CUT;
  }
  window.addEventListener("keydown", function (e) {
    if (e.code === "Space" && !e.repeat && !(e.target.closest && e.target.closest("button,a,input,select"))) press();
  });
  window.addEventListener("keyup", function (e) { if (e.code === "Space") release(); });
  container.addEventListener("pointerdown", function (e) { if (e.button === 0) press(); });
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  window.addEventListener("blur", release);
  // A long touch should flap, not open the phone's press-and-hold menu.
  container.addEventListener("contextmenu", function (e) { if (held) e.preventDefault(); });
  container.style.webkitTouchCallout = "none";

  // ---- After the migration: a slow wind-down --------------------------------
  var settle = null, SETTLE = 9 * STEPS;
  function beginSettle() {
    settle = { left: SETTLE };
    var rising = paceSel && paceSel.value === "rising" && window.paceFactor() < 1.9;
    announce("Round " + Math.round(score / 100) + " · the wings settle" + (rising ? " · a little faster now" : ""));
    var fall = [7, 5, 4, 2, 0];
    for (var i = 0; i < fall.length; i++) api.ring(fall[i], 0.4 + i * 0.6, 0.42);
    drifting = true; driftSoft = false; driftTick = clock;
  }
  function tickSettle() {
    if (!settle) return;
    var t = 1 - settle.left / SETTLE;
    if (settle.left % 6 === 0) api.setFilter("settle", "brightness(" + (1 - 0.16 * Math.sin(Math.PI * t)).toFixed(3) + ")");
    if (--settle.left <= 0) {
      settle = null;
      api.setFilter("settle", null);
      if (!api.active("slow")) speed = base();
    }
  }

  // ---- The Feynman point: six 9s from digit 762 ---------------------------
  var nines = 0;
  for (var s = api.seen.length - 1; s >= 0 && api.seen[s] === 9; s--) nines++;
  var feynmanDue = false, rainLeft = 0, rainCount = 0;
  var RAIN = [0, 1, 4, 5, 7, 8, 9];
  api.on("digit", function (d) {
    nines = d === 9 ? nines + 1 : 0;
    if (nines === 6) feynmanDue = true;
  });
  function feynman() {
    record("feynman");
    announce("999999 · the Feynman point");
    for (var i = 0; i < 6; i++) api.ring(9, i * 0.17, 0.3 + i * 0.05);
    for (var j = 0; j < 15; j++) api.ring(14 - j, 1.3 + j * 0.08, 0.4);
    api.timed("feynman", 14,
      function () { api.stars.style.opacity = "1"; api.setFilter("feynman", "saturate(1.35) brightness(1.08)"); },
      function () { if (!api.active("night")) api.stars.style.opacity = "0"; api.setFilter("feynman", null); });
    rainLeft = 7 * STEPS;
  }
  function tickRain() {
    if (rainLeft <= 0) return;
    rainLeft--;
    if (rainLeft % 14 === 0) api.rain(RAIN[rainCount++ % RAIN.length], innerWidth * (0.3 + Math.random() * 0.95), -20);
  }

  // ---- Catches, misses and finds from surprises.js -------------------------
  api.voice = true; // fireflies and berries now sing the combo tune
  api.on("collect", function (it) {
    if (it.rain) return;
    if (!api.isDrop(it.kind)) catchNote(); // colored drops arrive through the drop count
    if (it.kind === "berry" || (it.kind === 8 && it.second)) return;
    return record(String(it.kind));
  });
  api.on("miss", function (it) { if (!it.rain && api.isDrop(it.kind)) miss(); });

  // ---- One game step --------------------------------------------------------
  var inner = window.step;
  window.step = function () {
    if (panelOpen) return;
    clock++;
    if (held) heldFor++;
    if (settle) speed = base() * (1 - 0.45 * Math.sin(Math.PI * (1 - settle.left / SETTLE)));
    var before = score, wasMigrating = !!migration;
    if (gameRunning) checkMisses();
    inner();
    for (var i = before; i < score; i++) catchNote();
    if (!wasMigrating && migration) record("wings");
    if (wasMigrating && !migration) beginSettle();
    tickSettle();
    tickCombo();
    if (gameRunning) {
      tickVisitor();
      tickRain();
      if (feynmanDue) { feynmanDue = false; feynman(); }
    }
  };

  // ---- The field journal ----------------------------------------------------
  var K = api.KINDS;
  var ENTRIES = [
    { key: "0", hint: "A pale one that slows the world down." },
    { key: "1", hint: "A rosy one that sings upward." },
    { key: "2", hint: "Something sweet that trails petals. Honey Bay is full of it." },
    { key: "3", hint: "Something that drops berries. First Light is the place." },
    { key: "4", hint: "A warm one that tints the sky." },
    { key: "5", hint: "One that makes you feather light. Amethyst Hollow keeps them." },
    { key: "6", hint: "Small lights to chase. The Firefly Wood is full of them." },
    { key: "7", hint: "A bright one with a ring of light." },
    { key: "8", hint: "Two that come together." },
    { key: "9", hint: "A dark one that brings the stars. The Southern Lights keep them." },
    { key: "wings", name: "A hundred wings", note: "the flock and the dew magnet", hint: "Every hundredth drop." },
    { key: "huskies", name: "The huskies", note: "passing through on their rounds", hint: "Someone wanders through now and then." },
    { key: "cat", name: "The cat", note: "stopped to look around", hint: "Someone else wanders through, when it suits them." },
    { key: "feynman", name: "The Feynman point", note: "six 9s in a row, from digit 762 of pi", hint: "" },
  ];
  function iconFor(key) {
    var box = document.createElement("div");
    box.className = "kj-icon";
    var k = K[key];
    if (k && (k.form === "drop")) box.appendChild(api.dropEl(k.color, Math.min(22, k.size)));
    else if (k && k.form === "twins") { box.appendChild(api.dropEl(k.color, 13)); box.appendChild(api.dropEl(k.color, 13)); }
    else if (k && k.form === "honeysuckle") box.innerHTML = api.honeysuckleSvg();
    else if (k && k.form === "blossom") box.innerHTML = api.blossomSvg();
    else if (k && k.form === "fireflies") box.innerHTML = '<svg width="40" height="30" viewBox="0 0 40 30"><g fill="#d8ff6a"><circle cx="8" cy="20" r="3"/><circle cx="20" cy="9" r="3"/><circle cx="32" cy="18" r="3"/></g></svg>';
    else if (key === "wings") box.innerHTML = '<svg width="40" height="24" viewBox="-12 -8 24 16"><path d="M-10 2 Q-4 -6 0 0 Q4 -6 10 2 Q4 -1 0 4 Q-4 -1 -10 2 Z" fill="#ffd88f"/></svg>';
    else if (key === "huskies") box.innerHTML = huskySvg(GREY[0], GREY[1]);
    else if (key === "cat") box.innerHTML = catSvg();
    else if (key === "feynman") { box.textContent = "999999"; box.classList.add("kj-nines"); }
    return box;
  }
  var panelOpen = false;
  var panel = document.createElement("div");
  panel.id = "kh-journal";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", "kj-title");
  panel.innerHTML =
    '<div class="kj-card">' +
    '<div class="kj-head"><div><h2 id="kj-title">Field journal</h2><div class="kj-sub"></div></div>' +
    '<button type="button" class="kj-close" aria-label="Close the journal">Close</button></div>' +
    '<div class="kj-grid"></div>' +
    '<div class="kj-song"><div class="kj-song-line"></div>' +
    '<button type="button" class="kj-play">Play the song</button><button type="button" class="kj-save">Save as a sound file</button>' +
    '<div class="kj-song-note" role="status"></div></div>' +
    '<div class="kj-foot"><span class="kj-pi"></span><button type="button" class="kj-clear">Clear the journal</button></div>' +
    "</div>";
  document.body.appendChild(panel);

  var jcss = document.createElement("style");
  jcss.textContent = [
    "#kh-journal{position:fixed;inset:0;z-index:300;display:flex;align-items:center;justify-content:center;background:#0b0718b3;padding:14px}",
    "#kh-journal[hidden]{display:none}",
    ".kj-card{background:#1b1330f5;color:#fff5db;border:1px solid #ffffff40;border-radius:18px;max-width:660px;width:100%;max-height:88vh;overflow:auto;padding:18px 20px;font:14px Georgia,serif;box-shadow:0 10px 40px #000a}",
    ".kj-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}",
    ".kj-card h2{margin:0 0 2px;font-weight:400;font-size:24px}",
    ".kj-sub{opacity:.8;font-size:13px;margin-bottom:12px}",
    ".kj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}",
    ".kj-entry{display:flex;gap:10px;align-items:center;padding:8px;border-radius:12px;background:#ffffff10}",
    ".kj-entry.blank{border:1px dashed #ffffff45;background:transparent}",
    ".kj-entry.blank .kj-icon{font:20px Georgia;color:#ffffff80;border:1px dashed #ffffff45;border-radius:50%;width:34px;height:34px;flex-basis:34px;margin:3px}",
    ".kj-icon{flex:0 0 40px;height:40px;display:flex;align-items:center;justify-content:center;gap:3px}",
    ".kj-icon svg{max-width:40px;max-height:40px;width:auto;height:auto}",
    ".kj-icon .pi-drop{animation:none}",
    ".kj-nines{font:bold 9px ui-monospace,Menlo,Consolas,monospace;color:#ffd700;letter-spacing:0}",
    ".kj-name{font-size:15px}",
    ".kj-note{font-size:12px;opacity:.82;line-height:1.35}",
    ".kj-song{margin-top:14px;padding-top:12px;border-top:1px solid #ffffff26}",
    ".kj-card button{background:#150e28;border:1px solid #ffffff66;color:#fff;border-radius:20px;padding:7px 14px;cursor:pointer;font:13px Georgia,serif;margin:6px 6px 0 0}",
    ".kj-card button:disabled{opacity:.45;cursor:default}",
    ".kj-card .kj-close{margin:0}",
    ".kj-song-note{font-size:12px;opacity:.85;min-height:1.2em;margin-top:4px}",
    ".kj-foot{display:flex;justify-content:space-between;align-items:center;margin-top:12px;font-size:12px;opacity:.85;flex-wrap:wrap;gap:6px}",
    "body.quiet .kj-count{display:none}",
  ].join("");
  document.head.appendChild(jcss);

  var grid = panel.querySelector(".kj-grid");
  function entryName(e) { return e.name || K[e.key].name; }
  function entryNote(e) { return e.note !== undefined ? e.note : K[e.key].note; }
  function renderJournal() {
    grid.innerHTML = "";
    var count = 0;
    for (var i = 0; i < ENTRIES.length; i++) {
      var e = ENTRIES[i], f = journal.found[e.key];
      var row = document.createElement("div");
      row.className = "kj-entry" + (f ? "" : " blank");
      var text = document.createElement("div");
      var name = document.createElement("div");
      name.className = "kj-name";
      var note = document.createElement("div");
      note.className = "kj-note";
      if (f) {
        count++;
        row.appendChild(iconFor(e.key));
        name.textContent = entryName(e);
        var what = entryNote(e);
        note.innerHTML = (what ? what.charAt(0).toUpperCase() + what.slice(1) + ". " : "") +
          "First in " + f.first + '.<span class="kj-count"> Found ' + (f.n === 1 ? "once" : f.n + " times") + ".</span>";
      } else {
        var q = document.createElement("div");
        q.className = "kj-icon";
        q.textContent = "?";
        row.appendChild(q);
        name.textContent = "Still hiding";
        note.textContent = e.key === "feynman"
          ? "Six 9s wait at digit 762 of pi. You're at digit " + (api.seen.length - 1) + "."
          : e.hint;
      }
      text.appendChild(name);
      text.appendChild(note);
      row.appendChild(text);
      grid.appendChild(row);
    }
    panel.querySelector(".kj-sub").textContent = count + " of " + ENTRIES.length + " found";
    var at = api.seen.length - 1;
    panel.querySelector(".kj-pi").textContent = at < 2 ? "Pi has only just begun." : "Pi has reached digit " + at + ". It picks up there next visit.";
    renderSongLine();
  }
  function songNote(text) { panel.querySelector(".kj-song-note").textContent = text; }
  function renderSongLine() {
    var line = panel.querySelector(".kj-song-line");
    line.textContent = song.length
      ? "Your song so far: " + song.length + (song.length === 1 ? " note" : " notes") + ", one for each catch" + (song.length >= SONG_MAX ? " (the last " + SONG_MAX + ")" : "") + "."
      : "Catch a few things in a row and a tune starts here.";
    var play = panel.querySelector(".kj-play");
    play.textContent = playing ? "Stop" : "Play the song";
    play.disabled = !song.length;
    panel.querySelector(".kj-save").disabled = !song.length;
  }
  var journalBtn = document.createElement("button");
  journalBtn.id = "journal";
  journalBtn.type = "button";
  journalBtn.textContent = "Journal";
  var controls = document.getElementById("flight-controls");
  var tuning = document.getElementById("tuning");
  if (controls) controls.insertBefore(journalBtn, tuning || null);
  function openJournal() {
    panelOpen = true;
    panel.hidden = false;
    songNote("");
    renderJournal();
    panel.querySelector(".kj-close").focus();
  }
  function closeJournal() {
    panelOpen = false;
    panel.hidden = true;
    if (playing) stopSong();
    resetClear();
    journalBtn.focus();
    journalBtn.blur();
  }
  journalBtn.onclick = function () { panelOpen ? closeJournal() : openJournal(); };
  panel.querySelector(".kj-close").onclick = closeJournal;
  panel.addEventListener("pointerdown", function (e) { if (e.target === panel) closeJournal(); });
  panel.querySelector(".kj-play").onclick = playSong;
  panel.querySelector(".kj-save").onclick = saveSong;
  var clearBtn = panel.querySelector(".kj-clear"), clearArmed = false;
  function resetClear() { clearArmed = false; clearBtn.textContent = "Clear the journal"; }
  clearBtn.onclick = function () {
    if (!clearArmed) { clearArmed = true; clearBtn.textContent = "Tap again to clear it all"; return; }
    journal = { found: {} };
    saveJournal();
    try { localStorage.removeItem("kh-forager-pi-v1"); } catch (e) {}
    resetClear();
    renderJournal();
    panel.querySelector(".kj-pi").textContent = "Cleared. Pi starts again from 3.14 next visit.";
  };
  // While the journal is open, Space doesn't hop and Escape closes it.
  window.addEventListener("keydown", function (e) {
    if (!panelOpen) return;
    if (e.key === "Escape") { e.preventDefault(); closeJournal(); return; }
    if (e.code === "Space" && !(e.target.closest && e.target.closest("button"))) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  window.foragerKeepsakes = {
    journal: function () { return journal; },
    song: song,
    get combo() { return combo; },
    get visitor() { return visitor; },
    get settle() { return settle; },
    get clock() { return clock; },
    feynman: function () { feynmanDue = true; },
    visitNow: function (kind) { if (kind) nextKind = kind; nextVisitorAt = clock; },
    open: openJournal,
    close: closeJournal,
    toWav: toWav,
  };

  if (window.KHAYALI_GAME_HELP && window.KHAYALI_GAME_HELP.steps) {
    window.KHAYALI_GAME_HELP.steps.push("Catch things quickly, one after another, and the notes climb into a tune. The Journal keeps a page for everything you've found, and your song to play again or save.");
  }
})();
