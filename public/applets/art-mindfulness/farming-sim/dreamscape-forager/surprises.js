/*
 * Dreamscape Forager: surprises spaced by the digits of pi.
 *
 * Every new platform counts toward the next surprise. Each surprise reads two
 * fresh digits of pi: the first says how many platforms to wait (digit + 3),
 * the second says what turns up. Digits come from an unbounded spigot, so the
 * sequence never repeats and never runs out.
 *
 * Colored drops count as dewdrops, so the landscapes, the splash on every tenth
 * drop and the migration on every hundredth arrive where flights.js puts them.
 * Honeysuckle, berries and fireflies are extras: they ring in the current scale
 * and leave the drop count alone.
 *
 * Loaded after the game script. It reads the game's globals and wraps
 * createPlatform and step, so pausing the game or opening the help card pauses
 * the surprises too.
 */
(function () {
  "use strict";

  // ---- Digits of pi, as many as anyone cares to collect -------------------
  var FALLBACK =
    "31415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679" +
    "82148086513282306647093844609550582231725359408128481117450284102701938521105559644622948954930381964";
  function makeDigits() {
    if (typeof BigInt === "undefined") {
      var i = 0;
      return function () { var d = +FALLBACK[i % FALLBACK.length]; i++; return d; };
    }
    var q = BigInt(1), r = BigInt(0), t = BigInt(1), k = BigInt(1), n = BigInt(3), l = BigInt(3);
    var TWO = BigInt(2), THREE = BigInt(3), FOUR = BigInt(4), SEVEN = BigInt(7), TEN = BigInt(10), ONE = BigInt(1);
    return function next() {
      for (;;) {
        if (FOUR * q + r - t < n * t) {
          var d = Number(n);
          var nr = TEN * (r - n * t);
          n = (TEN * (THREE * q + r)) / t - TEN * n;
          q = q * TEN;
          r = nr;
          return d;
        }
        var nr2 = (TWO * q + r) * l;
        var nn = (q * (SEVEN * k + TWO) + r * l) / (t * l);
        q = q * k;
        t = t * l;
        l = l + TWO;
        k = k + ONE;
        n = nn;
        r = nr2;
      }
    };
  }
  var nextDigit = makeDigits();
  var seen = [];
  // Other scripts can listen for digits, catches and misses (see keepsakes.js).
  var hooks = { digit: [], collect: [], miss: [] };
  function emit(name, a, b) {
    var out;
    for (var i = 0; i < hooks[name].length; i++) {
      try { var r = hooks[name][i](a, b); if (r !== undefined) out = r; } catch (e) { /* a listener's trouble stays its own */ }
    }
    return out;
  }
  // Pi picks up where the last visit left off, so the far digits stay within reach.
  var POS_KEY = "kh-forager-pi-v1";
  function savePos() { try { localStorage.setItem(POS_KEY, String(seen.length)); } catch (e) {} }
  try {
    var resume = Math.min(3000, parseInt(localStorage.getItem(POS_KEY), 10) || 0);
    for (var rs = 0; rs < resume; rs++) seen.push(nextDigit());
  } catch (e) {}
  function digit() {
    var d = nextDigit();
    seen.push(d);
    savePos();
    emit("digit", d, seen.length - 1);
    return d;
  }

  var api = (window.piSurprises = { voice: false });
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var STEPS = 60; // the game steps sixty times a second

  // ---- What each digit brings --------------------------------------------
  var KINDS = {
    0: { name: "Moon drop", note: "the world slows while pi plays", color: "#e8f1ff", form: "drop", size: 24 },
    1: { name: "Rose dewdrop", note: "a rising phrase", color: "#ff7aa8", form: "drop", size: 17 },
    2: { name: "Honeysuckle", note: "a trail of petals", color: "#fff2b0", form: "honeysuckle" },
    3: { name: "Berry blossom", note: "catch the berries", color: "#ff5a7a", form: "blossom" },
    4: { name: "Amber dewdrop", note: "the sky warms", color: "#ffb347", form: "drop", size: 17 },
    5: { name: "Violet dewdrop", note: "feather light for a while", color: "#b98cff", form: "drop", size: 17 },
    6: { name: "Fireflies", note: "catch them", color: "#d8ff6a", form: "fireflies" },
    7: { name: "Golden dewdrop", note: "a ring of light", color: "#ffd700", form: "drop", size: 20 },
    8: { name: "Twin dewdrops", note: "two at once", color: "#6ff7e8", form: "twins" },
    9: { name: "Night drop", note: "stars come out", color: "#6a6cff", form: "drop", size: 18 },
    berry: { name: "Berry", note: "", color: "#d62246" },
  };
  // Each landscape has favorites. Pi still picks the digit; in some landscapes
  // a digit that wouldn't belong there turns into one that does. Landscapes
  // follow flights.js: Honey Bay, the Firefly Wood, Amethyst Hollow, the
  // Southern Lights, First Light.
  var HOME = [
    { 6: 2, 9: 2 },   // Honey Bay: honeysuckle along the warm shore, no night things
    { 1: 6, 4: 6 },   // The Firefly Wood: fireflies wherever they can be
    { 2: 0, 4: 5 },   // Amethyst Hollow: moon drops and violet among the crystals
    { 2: 9, 4: 8 },   // The Southern Lights: night drops and shimmering twins
    { 6: 1, 9: 3 },   // First Light: roses and berry blossoms at dawn
  ];
  var FAVORITE = [2, 6, 5, 9, 3]; // each landscape's own surprise comes in fuller
  function lasts(kind, seconds) { return FAVORITE[level] === kind ? seconds * 1.5 : seconds; }
  function kindFor(d) {
    var h = HOME[level] || {};
    return h[d] !== undefined ? h[d] : d;
  }
  function isDrop(kind) { return kind === 0 || kind === 1 || kind === 4 || kind === 5 || kind === 7 || kind === 8 || kind === 9; }

  // ---- Styles -------------------------------------------------------------
  var css = document.createElement("style");
  css.textContent = [
    ".pi-item{position:absolute;z-index:17;pointer-events:none;transition:transform .25s ease,opacity .25s ease}",
    ".pi-drop{border-radius:50%;animation:piBob 1.6s ease-in-out infinite alternate}",
    "@keyframes piBob{from{margin-top:-3px}to{margin-top:3px}}",
    ".pi-firefly{width:7px;height:7px;border-radius:50%;animation:piBlink 1.1s ease-in-out infinite alternate}",
    "@keyframes piBlink{from{opacity:.35}to{opacity:1}}",
    ".pi-spark{position:absolute;z-index:40;width:6px;height:6px;border-radius:50%;pointer-events:none}",
    ".pi-petal{position:absolute;z-index:19;width:8px;height:5px;border-radius:60% 40% 60% 40%;pointer-events:none}",
    ".pi-label{position:absolute;z-index:60;pointer-events:none;font:16px Georgia;text-shadow:0 1px 4px #120e27,0 0 8px #120e27;",
    "white-space:nowrap;transform:translate(-50%,-100%);transition:opacity .6s ease,margin-top 1.6s ease}",
    ".pi-label small{display:block;font-size:12px;opacity:.9;color:#fff5db}",
    "#pi-digits{font:12px ui-monospace,Menlo,Consolas,monospace;letter-spacing:2px;margin-top:5px;color:#fff5db;opacity:.85}",
    "#pi-digits b{font-weight:700}",
    "body.quiet #pi-digits{display:none}",
    "#pi-stars{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity 1.5s ease}",
    "#pi-stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;box-shadow:0 0 4px #fff}",
    "#scenery{transition:filter 1.5s ease}",
    "#pi-ring{position:absolute;z-index:45;border-radius:50%;border:3px solid #ffd700;pointer-events:none;",
    "transform:translate(-50%,-50%);transition:width .9s ease-out,height .9s ease-out,opacity .9s ease-out}",
  ].join("");
  document.head.appendChild(css);

  // The run of digits sits under the scale in the corner panel.
  var digitsEl = document.createElement("div");
  digitsEl.id = "pi-digits";
  digitsEl.title = "The digits of pi decide when and what";
  digitsEl.textContent = "π";
  var pitchesEl = document.getElementById("pitches");
  var ui = document.getElementById("ui-layer");
  if (pitchesEl && pitchesEl.parentNode) pitchesEl.parentNode.insertBefore(digitsEl, pitchesEl.nextSibling);
  else if (ui) ui.appendChild(digitsEl);

  // A night sky that fades in over the landscape for the night drop.
  var scenery = document.getElementById("scenery");
  var stars = document.createElement("div");
  stars.id = "pi-stars";
  stars.setAttribute("aria-hidden", "true");
  for (var s = 0; s < 70; s++) {
    var st = document.createElement("i");
    st.style.left = (Math.random() * 100).toFixed(2) + "%";
    st.style.top = (Math.random() * 60).toFixed(2) + "%";
    st.style.opacity = (0.4 + Math.random() * 0.6).toFixed(2);
    stars.appendChild(st);
  }
  if (scenery && scenery.parentNode) scenery.parentNode.insertBefore(stars, scenery.nextSibling);
  else document.body.insertBefore(stars, document.body.firstChild);

  function showDigits(kindDigit) {
    var tail = seen.slice(-12);
    var html = "π " + (seen.length > 12 ? "…" : "");
    for (var i = 0; i < tail.length; i++) {
      if (i === tail.length - 1) html += '<b style="color:' + KINDS[kindDigit].color + '">' + tail[i] + "</b>";
      else html += tail[i];
    }
    digitsEl.innerHTML = html;
  }

  // ---- Sound: notes from whatever scale the flight is in --------------------
  var ORIGINAL = [1, 1.25, 1.5, 2, 2.5, 3, 4];
  function noteFreq(i) {
    var scale = typeof scaleAt === "function" ? scaleAt(score) : null;
    if (scale) return pitch(scale[i % scale.length] + 12 * Math.floor(i / scale.length));
    return flights[level][6] * ORIGINAL[i % ORIGINAL.length] * (i >= ORIGINAL.length ? 2 : 1);
  }
  function ring(i, delay, volume) {
    try {
      if (muted || pausedFlight) return;
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      chime(noteFreq(i), delay || 0, volume == null ? 0.7 : volume);
    } catch (e) { /* sound is a nicety */ }
  }

  // ---- Items on screen ----------------------------------------------------
  var items = [];
  var sparks = [];
  var petals = [];
  var effects = [];

  function addEl(x, y, el) {
    el.classList.add("pi-item");
    el.style.left = x + "px";
    el.style.top = y + "px";
    container.appendChild(el);
    return el;
  }
  function dropEl(color, size) {
    var el = document.createElement("div");
    el.className = "pi-drop";
    el.style.width = el.style.height = size + "px";
    el.style.background = "radial-gradient(circle at 30% 30%, #fff, " + color + ")";
    el.style.boxShadow = "0 0 10px " + color + ", 0 0 22px " + color;
    return el;
  }
  function svgEl(markup, w, h) {
    var wrap = document.createElement("div");
    wrap.style.width = w + "px";
    wrap.style.height = h + "px";
    wrap.innerHTML = markup;
    return wrap;
  }
  function honeysuckleSvg() {
    var m = '<svg width="70" height="120" viewBox="0 0 70 120" style="overflow:visible">' +
      '<path d="M35 0 C20 30 50 50 32 80 C24 94 40 104 36 116" stroke="#4e6b2e" stroke-width="3" fill="none"/>';
    var spots = [[30, 22, -30], [42, 44, 25], [28, 66, -20], [40, 88, 30], [34, 110, -10]];
    for (var i = 0; i < spots.length; i++) {
      var p = spots[i], c = i % 2 ? "#ffd1dc" : "#fff2b0";
      m += '<g transform="translate(' + p[0] + " " + p[1] + ") rotate(" + p[2] + ')">' +
        '<path d="M0 0 L18 -4 Q24 -2 22 4 Q24 10 18 8 Z" fill="' + c + '"/>' +
        '<line x1="20" y1="2" x2="28" y2="-2" stroke="#e8b04a" stroke-width="1.2"/>' +
        '<ellipse cx="-2" cy="2" rx="5" ry="3" fill="#7da44a"/></g>';
    }
    return m + "</svg>";
  }
  function blossomSvg() {
    var m = '<svg width="80" height="46" viewBox="0 0 80 46" style="overflow:visible">' +
      '<ellipse cx="40" cy="34" rx="38" ry="14" fill="#3f7d3a"/>' +
      '<ellipse cx="28" cy="28" rx="18" ry="12" fill="#4f9446"/><ellipse cx="54" cy="27" rx="18" ry="12" fill="#4a8c42"/>';
    var fl = [[18, 24], [40, 16], [62, 22], [30, 34], [52, 34]];
    for (var i = 0; i < fl.length; i++) {
      var x = fl[i][0], y = fl[i][1];
      for (var k = 0; k < 5; k++) {
        var a = (k / 5) * Math.PI * 2;
        m += '<circle cx="' + (x + Math.cos(a) * 4).toFixed(1) + '" cy="' + (y + Math.sin(a) * 4).toFixed(1) + '" r="3.4" fill="#ffc2d4"/>';
      }
      m += '<circle cx="' + x + '" cy="' + y + '" r="2" fill="#ffe066"/>';
    }
    m += '<circle cx="12" cy="36" r="3.5" fill="#d62246"/><circle cx="68" cy="36" r="3.5" fill="#d62246"/><circle cx="40" cy="40" r="3.5" fill="#a4133c"/>';
    return m + "</svg>";
  }

  // Keep things where the bird can reach them: the game holds platforms
  // between 36% and 84% of the height and drops no higher than 105px.
  function reachY(y) { return Math.max(105, Math.min(innerHeight * 0.73, y)); }

  function spawn(kindDigit, p) {
    var k = KINDS[kindDigit];
    var cx = p.x + p.width / 2;
    if (k.form === "drop") {
      var y = reachY(p.y - 70 - Math.random() * 60);
      var el = addEl(cx, y, dropEl(k.color, k.size));
      items.push({ el: el, x: cx, y: y, r: k.size / 2, kind: kindDigit });
    } else if (k.form === "twins") {
      var ty = reachY(p.y - 80);
      for (var i = 0; i < 2; i++) {
        var tx = cx + i * 46, tyi = reachY(ty - i * 30);
        var tel = addEl(tx, tyi, dropEl(k.color, 15));
        items.push({ el: tel, x: tx, y: tyi, r: 7.5, kind: kindDigit, second: i === 1 });
      }
    } else if (k.form === "fireflies") {
      var many = FAVORITE[level] === 6 ? 10 : 6;
      for (var f = 0; f < many; f++) {
        var fx = cx - 50 + f * (many > 6 ? 18 : 26), fy = reachY(p.y - 60 - ((f * 37) % 80));
        var fel = document.createElement("div");
        fel.className = "pi-firefly";
        fel.style.background = k.color;
        fel.style.boxShadow = "0 0 8px " + k.color + ", 0 0 16px " + k.color;
        fel.style.animationDelay = (f * 0.17).toFixed(2) + "s";
        addEl(fx, fy, fel);
        items.push({ el: fel, x: fx, y: fy, r: 3.5, kind: kindDigit, wobble: f, n: f });
      }
    } else if (k.form === "honeysuckle") {
      var hy = Math.max(10, p.y - 215);
      var hel = addEl(cx - 35, hy, svgEl(honeysuckleSvg(), 70, 120));
      items.push({ el: hel, x: cx - 35, y: hy, r: 0, kind: kindDigit, box: { w: 70, h: 120 } });
    } else if (k.form === "blossom") {
      var by = p.y - 30;
      var bel = addEl(cx - 40, by, svgEl(blossomSvg(), 80, 46));
      items.push({ el: bel, x: cx - 40, y: by, r: 0, kind: kindDigit, box: { w: 80, h: 46 } });
    }
  }

  // ---- What collecting does ----------------------------------------------
  // A colored drop is a dewdrop: same count, same chime, same milestones.
  function countDrop(x, y) {
    score++;
    if (score % splashEvery === 0) dewSplash(x, y);
    playSound("collect");
    updateFlight();
    if (score % 100 === 0) beginMigration();
    speed = baseSpeed();
  }

  function burst(x, y, color, count) {
    if (reduced) return;
    for (var i = 0; i < count; i++) {
      var sp = document.createElement("div");
      sp.className = "pi-spark";
      sp.style.background = color;
      sp.style.boxShadow = "0 0 6px " + color;
      sp.style.left = x + "px";
      sp.style.top = y + "px";
      container.appendChild(sp);
      var a = (i / count) * Math.PI * 2, v = 2 + Math.random() * 3;
      sparks.push({ el: sp, x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, life: 40 + Math.random() * 20 });
    }
  }

  function label(x, y, k, fresh) {
    var el = document.createElement("div");
    el.className = "pi-label";
    el.innerHTML = k.name + (k.note ? "<small>" + k.note + "</small>" : "") + (fresh ? "<small>new in your journal</small>" : "");
    el.style.left = x + "px";
    el.style.top = (y < 150 ? y + 70 : y) + "px";
    el.style.color = k.color;
    container.appendChild(el);
    requestAnimationFrame(function () { el.style.marginTop = "-30px"; });
    setTimeout(function () { el.style.opacity = "0"; }, 1400);
    setTimeout(function () { el.remove(); }, 2100);
  }

  // A timed effect counted in game steps, so it waits while the game pauses.
  // Starting the same kind again just extends it.
  function timed(key, seconds, start, stop) {
    for (var i = 0; i < effects.length; i++) {
      if (effects[i].key === key) { effects[i].left = seconds * STEPS; return; }
    }
    start();
    effects.push({ key: key, left: seconds * STEPS, stop: stop });
  }
  function active(key) {
    for (var i = 0; i < effects.length; i++) if (effects[i].key === key) return true;
    return false;
  }

  var filters = {};
  function setFilter(key, value) {
    if (value) filters[key] = value; else delete filters[key];
    if (scenery) scenery.style.filter = Object.keys(filters).map(function (k) { return filters[k]; }).join(" ");
  }

  var G0 = gravity;
  var petalsOn = false;

  function collect(it) {
    var k = KINDS[it.kind];
    var bx = it.box ? it.x + it.box.w / 2 : it.x + it.r;
    var by = it.box ? it.y + it.box.h / 2 : it.y + it.r;
    it.el.style.transform = "scale(1.8)";
    it.el.style.opacity = "0";
    setTimeout(function () { it.el.remove(); }, 260);
    if (it.rain) {
      // Rain from the Feynman point: a dewdrop in party colors, nothing more.
      burst(bx, by, k.color, 6);
      countDrop(bx, by);
      emit("collect", it);
      return;
    }
    burst(bx, by, k.color, it.kind === 6 || it.kind === "berry" ? 5 : 14);
    var fresh = emit("collect", it);
    if (it.kind !== "berry" && !(it.kind === 6 && it.n) && !(it.kind === 8 && it.second)) label(bx, by - 18, k, fresh);
    if (isDrop(it.kind)) countDrop(bx, by);

    switch (it.kind) {
      case 0: {
        // Half speed for five seconds while the next five digits of pi play.
        timed("slow", 5, function () {}, function () { speed = baseSpeed(); });
        var tune = [];
        for (var i = 0; i < 5; i++) tune.push(digit());
        for (var j = 0; j < tune.length; j++) ring(tune[j], 0.45 + j * 0.34, 0.55);
        showDigits(0);
        break;
      }
      case 1:
        ring(2, 0.2, 0.5); ring(3, 0.32, 0.5); ring(4, 0.44, 0.55);
        break;
      case 2:
        ring(0, 0, 0.6); ring(2, 0.1, 0.5); ring(4, 0.2, 0.5);
        timed("petals", lasts(2, 4), function () { petalsOn = true; }, function () { petalsOn = false; });
        break;
      case 3: {
        ring(4, 0, 0.5);
        var n = 3 + (seen[seen.length - 1] % 3) + (FAVORITE[level] === 3 ? 2 : 0);
        for (var b = 0; b < n; b++) {
          var berry = dropEl("#d62246", 11);
          var bxp = bx + (b - n / 2) * 26 + 30, byp = by - 60 - b * 18;
          addEl(bxp, byp, berry);
          items.push({ el: berry, x: bxp, y: byp, r: 5.5, kind: "berry", vy: -3 - Math.random() * 2, n: b });
        }
        break;
      }
      case 4:
        timed("amber", lasts(4, 8), function () { setFilter("amber", "sepia(.55) saturate(1.6) hue-rotate(-15deg)"); }, function () { setFilter("amber", null); });
        break;
      case 5:
        timed("light", lasts(5, 5), function () {}, function () { gravity = G0; });
        break;
      case 6:
        if (!api.voice) ring(7 + ((it.n || 0) % 6), 0, 0.35);
        break;
      case 7: {
        // A ring of light and a run up the scale.
        for (var r = 0; r < 6; r++) ring(r + 1, 0.15 + r * 0.09, 0.45);
        if (reduced) break;
        var halo = document.createElement("div");
        halo.id = "pi-ring";
        halo.style.left = bx + "px";
        halo.style.top = by + "px";
        halo.style.width = halo.style.height = "10px";
        container.appendChild(halo);
        requestAnimationFrame(function () {
          halo.style.width = halo.style.height = "600px";
          halo.style.opacity = "0";
        });
        setTimeout(function () { halo.remove(); }, 1000);
        break;
      }
      case 9:
        timed("night", lasts(9, 8),
          function () { stars.style.opacity = "1"; setFilter("night", "brightness(.5) saturate(.8) hue-rotate(200deg)"); },
          function () { if (!active("feynman")) stars.style.opacity = "0"; setFilter("night", null); });
        break;
      case "berry":
        if (!api.voice) ring(3 + ((it.n || 0) % 6), 0, 0.4);
        break;
    }
  }

  // ---- Counting platforms ---------------------------------------------------
  var waitFor = digit() + 3;
  var sincePlatform = 0;
  var originalCreate = window.createPlatform;
  window.createPlatform = function (x, y, width) {
    originalCreate(x, y, width);
    if (!gameRunning) return; // the first screenful is laid down before play
    sincePlatform++;
    if (sincePlatform >= waitFor) {
      var kindDigit = kindFor(digit());
      var p = platforms[platforms.length - 1];
      if (p) spawn(kindDigit, p);
      showDigits(kindDigit);
      sincePlatform = 0;
      waitFor = digit() + 3;
    }
  };

  // ---- One game step ------------------------------------------------------
  var frame = 0;
  var originalStep = window.step;
  window.step = function () {
    var base = baseSpeed();
    if (active("slow")) speed = base * 0.5;
    // A held press lightens the climb (see keepsakes.js).
    gravity = (active("light") ? G0 * 0.45 : G0) * (typeof window.liftFactor === "function" ? window.liftFactor() : 1);
    originalStep();
    afterStep();
  };

  function afterStep() {
    frame++;
    for (var e = effects.length - 1; e >= 0; e--) {
      if (--effects[e].left <= 0) { var done = effects[e]; effects.splice(e, 1); done.stop(); }
    }

    if (gameRunning) {
      var bcx = birdX + 20, bcy = birdY + 20;
      for (var i = items.length - 1; i >= 0; i--) {
        var it = items[i];
        it.x -= speed;
        if (it.vy !== undefined) { it.y += it.vy; it.vy = Math.min(it.vy + 0.08, 1.2); }
        if (it.wobble !== undefined) it.y += Math.sin((frame + it.wobble * 20) / 18) * 0.6;
        var hit = false;
        if (it.box) {
          hit = bcx > it.x - 12 && bcx < it.x + it.box.w + 12 && bcy > it.y - 12 && bcy < it.y + it.box.h + 12;
        } else {
          var dx = bcx - (it.x + it.r), dy = bcy - (it.y + it.r);
          var dist = Math.sqrt(dx * dx + dy * dy);
          // During the migration the dew magnet pulls colored drops in too.
          if (migration && isDrop(it.kind) && dist >= 43 && dist < Math.min(240, innerHeight * 0.38)) {
            it.x += dx * 0.105;
            it.y += dy * 0.105;
          }
          hit = dist < (isDrop(it.kind) ? 43 : 32);
        }
        if (hit) {
          items.splice(i, 1);
          collect(it);
          continue;
        }
        if (it.x < -150 || it.y > innerHeight + 60) {
          it.el.remove();
          items.splice(i, 1);
          emit("miss", it);
          continue;
        }
        it.el.style.left = it.x + "px";
        it.el.style.top = it.y + "px";
      }

      if (petalsOn && !reduced && frame % 4 === 0) {
        var pe = document.createElement("div");
        pe.className = "pi-petal";
        pe.style.background = frame % 8 ? "#fff2b0" : "#ffd1dc";
        container.appendChild(pe);
        petals.push({ el: pe, x: birdX + 8, y: birdY + 24, vx: -1 - Math.random(), vy: 0.6 + Math.random() * 0.8, rot: Math.random() * 360, life: 70 });
      }
    }

    for (var s2 = sparks.length - 1; s2 >= 0; s2--) {
      var sp = sparks[s2];
      sp.x += sp.vx; sp.y += sp.vy; sp.vy += 0.08; sp.life--;
      sp.el.style.left = sp.x + "px";
      sp.el.style.top = sp.y + "px";
      sp.el.style.opacity = Math.max(0, sp.life / 50);
      if (sp.life <= 0) { sp.el.remove(); sparks.splice(s2, 1); }
    }
    for (var p2 = petals.length - 1; p2 >= 0; p2--) {
      var pt = petals[p2];
      pt.x += pt.vx - (gameRunning ? speed * 0.3 : 0); pt.y += pt.vy; pt.rot += 4; pt.life--;
      pt.el.style.left = pt.x + "px";
      pt.el.style.top = pt.y + "px";
      pt.el.style.transform = "rotate(" + pt.rot + "deg)";
      pt.el.style.opacity = Math.max(0, pt.life / 70);
      if (pt.life <= 0) { pt.el.remove(); petals.splice(p2, 1); }
    }
  }

  // A colored drop that falls from the top of the screen.
  function rain(kindDigit, x, y) {
    var k = KINDS[kindDigit];
    var el = addEl(x, y, dropEl(k.color, 14));
    items.push({ el: el, x: x, y: y, r: 7, kind: kindDigit, vy: 0.4, rain: true });
  }

  api.KINDS = KINDS;
  api.seen = seen;
  api.items = items;
  api.spawn = spawn;
  api.rain = rain;
  api.HOME = HOME;
  api.FAVORITE = FAVORITE;
  api.kindFor = kindFor;
  api.isDrop = isDrop;
  api.on = function (name, fn) { hooks[name].push(fn); };
  api.ring = ring;
  api.noteFreq = noteFreq;
  api.burst = burst;
  api.timed = timed;
  api.active = active;
  api.setFilter = setFilter;
  api.stars = stars;
  api.dropEl = dropEl;
  api.honeysuckleSvg = honeysuckleSvg;
  api.blossomSvg = blossomSvg;
  Object.defineProperty(api, "waitFor", { get: function () { return waitFor; } });
  Object.defineProperty(api, "sincePlatform", { get: function () { return sincePlatform; } });

  if (window.KHAYALI_GAME_HELP && window.KHAYALI_GAME_HELP.steps) {
    window.KHAYALI_GAME_HELP.steps.push("Now and then something else turns up: colored drops, honeysuckle, berry blossoms, fireflies. The digits of pi decide when and what, and each landscape has its favorites. Colored drops count like dewdrops.");
  }
})();
