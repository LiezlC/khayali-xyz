// The doorway: every standalone room in the house gets a way back, a way onward,
// and one quiet way to keep the lights on. It stays out of embedded frames,
// so instruments shown inside a Next.js page never get a second bar.
(() => {
  if (window.self !== window.top || document.getElementById('khayali-doorway')) return;

  const fromAtlas = new URLSearchParams(location.search).get('from') === 'atlas';
  const home = fromAtlas ? { href: '/wander', label: 'Back to the house' } : { href: '/playspace', label: 'The arcade' };
  const asks = [
    { href: '/commission', label: 'Commission one like this' },
    { href: '/support', label: 'Keep the lights on' },
    { href: '/something-there-is/opening', label: 'Read the novel’s prologue' },
  ];
  // Rotate the ask per visit, so a wanderer meets each of them in turn.
  let turn = 0;
  try { turn = Number(sessionStorage.getItem('khayali-doorway-turn') || '0'); sessionStorage.setItem('khayali-doorway-turn', String(turn + 1)); } catch {}
  const ask = asks[turn % asks.length];

  // Lanterns and sigils share one record with the Next.js rooms (src/lib/lanterns.ts).
  // The applet sigils mirror src/data/sigils.ts; keep the two in step.
  const KEY = 'khayali-lanterns-v1', TOTAL = 7, OPEN_AT = 3;
  const SIGILS = {
    '/applets/art-mindfulness/mindfulness-sound/neon-rain-zen-walk/index.html': { id: 'rain', name: 'the Rain', glyph: '☂' },
    '/applets/speculative-ai-futures/authentic-human-simulator/index.html': { id: 'mask', name: 'the Mask', glyph: '☺' },
  };
  const read = () => { try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); return { rooms: Array.isArray(s.rooms) ? s.rooms : [], sigils: Array.isArray(s.sigils) ? s.sigils : [] }; } catch { return { rooms: [], sigils: [] }; } };
  const write = (t) => { try { localStorage.setItem(KEY, JSON.stringify(t)); } catch {} };
  const trail = read();
  if (!trail.rooms.includes(location.pathname)) { trail.rooms.push(location.pathname); write(trail); }

  const sigil = SIGILS[location.pathname];
  const mountLater = (el) => document.body ? document.body.appendChild(el) : document.addEventListener('DOMContentLoaded', () => document.body.appendChild(el));
  if (sigil && !trail.sigils.includes(sigil.id)) {
    const glow = document.createElement('button');
    glow.type = 'button';
    glow.textContent = sigil.glyph;
    glow.setAttribute('aria-label', 'A glowing sigil: collect ' + sigil.name);
    glow.style.cssText = 'position:fixed;left:18px;top:58%;z-index:2147483646;width:44px;height:44px;border:0;border-radius:50%;background:radial-gradient(circle,#e8bd7333,transparent 70%);color:#ffe39a;font-size:22px;cursor:pointer;text-shadow:0 0 10px #ffd36a,0 0 24px #ffb83a;transition:opacity 1.6s ease-in-out;opacity:.4';
    let up = false; const pulse = setInterval(() => { up = !up; glow.style.opacity = up ? '1' : '.35'; }, 1600);
    glow.addEventListener('click', () => {
      clearInterval(pulse);
      const now = read();
      if (!now.sigils.includes(sigil.id)) now.sigils.push(sigil.id);
      write(now);
      const n = now.sigils.length;
      const note = document.createElement('div');
      note.setAttribute('role', 'status');
      note.style.cssText = 'position:fixed;left:50%;bottom:80px;transform:translateX(-50%);z-index:2147483647;max-width:calc(100vw - 32px);padding:16px 20px;background:#050d17f5;border:1px solid #e8bd7399;color:#f0e5d2;font:14px/1.5 system-ui,sans-serif;box-shadow:0 10px 40px #000b';
      note.innerHTML = '<span style="color:#ffe39a;font-size:22px;margin-right:10px">' + sigil.glyph + '</span>You found ' + sigil.name + '. ' + n + ' of ' + TOTAL + '. ' + (n >= OPEN_AT ? 'A hidden door has opened. ' : (OPEN_AT - n) + ' more and a hidden door opens. ') + '<a href="/lantern-room" style="color:#e8bd73">' + (n >= OPEN_AT ? 'Enter the Lantern Room →' : 'See the clues →') + '</a>';
      glow.replaceWith(note);
      setTimeout(() => note.remove(), 9000);
    });
    mountLater(glow);
  }

  let back = '/visit';
  try {
    const spot = sessionStorage.getItem('kh-salon-spot');
    if (['grounds','terrace','windows','stoep','chimes'].includes(spot)) back += '#' + spot;
  } catch {}

  const bar = document.createElement('nav');
  bar.id = 'khayali-doorway';
  bar.setAttribute('aria-label', 'khayali doorway');
  bar.style.cssText = 'position:fixed;right:14px;bottom:max(14px,env(safe-area-inset-bottom));z-index:2147483646;display:flex;align-items:stretch;flex-wrap:wrap;max-width:calc(100vw - 28px);background:#050d17f2;border:1px solid #e8bd7366;box-shadow:0 6px 28px #000a;font:13px/1.3 system-ui,-apple-system,sans-serif;backdrop-filter:blur(6px)';

  const style = 'display:flex;align-items:center;min-height:44px;padding:0 14px;text-decoration:none;border:0;background:none;cursor:pointer;font:inherit;';
  const link = (href, text, colour, external) => {
    const a = document.createElement('a');
    a.href = href; a.textContent = text;
    a.style.cssText = style + 'color:' + colour + ';border-right:1px solid #e8bd7333';
    if (external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  };

  const brand = link('/', 'khayali', '#f0e5d2');
  brand.style.fontFamily = 'Georgia,serif';
  brand.setAttribute('aria-label', 'khayali home');

  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = 'Random door ✦';
  next.style.cssText = style + 'color:#7cddd0;border-right:1px solid #e8bd7333';
  next.addEventListener('click', async () => {
    try {
      const doors = (await (await fetch('/house-doors.json')).json()).filter((d) => d !== location.pathname);
      location.assign(doors[Math.floor(Math.random() * doors.length)]);
    } catch { location.assign('/wander'); }
  });

  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Collapse the doorway');
  close.style.cssText = style + 'color:#93a7a4;padding:0 12px;font-size:18px';
  const lit = link('/lantern-room', '✦ ' + trail.rooms.length + ' lit · ' + trail.sigils.length + '/' + TOTAL, '#93a7a4');
  lit.title = trail.sigils.length >= OPEN_AT ? 'A hidden door is open' : 'Lanterns lit and sigils found';
  if (trail.sigils.length >= OPEN_AT) lit.style.color = '#ffe39a';
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = '/house-flight.css';
  document.head.appendChild(sheet);
  const visitor = document.createElement('div');
  visitor.className = 'kh-roamer';
  visitor.style.setProperty('--kh-phase', '-' + (Date.now() % 29000) + 'ms');
  visitor.setAttribute('aria-hidden', 'true');
  visitor.appendChild(document.createElement('span'));
  const motion = document.createElement('button');
  motion.type = 'button';
  motion.style.cssText = style + 'color:#e8bd73';
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'khayali-motion-v1';
  function syncFlight() {
    let paused = false;
    try { paused = localStorage.getItem(key) === 'paused'; } catch {}
    motion.style.display = preference.matches ? 'none' : 'inline-flex';
    setFlight(paused || preference.matches);
  }
  function setFlight(paused) {
    visitor.hidden = paused;
    motion.textContent = paused ? 'Resume flight' : 'Pause flight';
  }
  motion.addEventListener('click', () => {
    setFlight(!visitor.hidden);
    try { localStorage.setItem(key, visitor.hidden ? 'paused' : 'playing'); } catch {}
  });
  syncFlight();
  preference.addEventListener('change', syncFlight);
  window.addEventListener('storage', syncFlight);
  window.addEventListener('pageshow', syncFlight);
  const salon = link(back, '← Back to salon', '#ffe39a');
  salon.style.whiteSpace = 'nowrap';
  const links = [brand, link(home.href, '← ' + home.label, '#9ce4d7'), next, link(ask.href, ask.label + (ask.external ? ' ↗' : ''), '#e8bd73', ask.external), lit, motion];
  function expand(open) {
    close.textContent = open ? '×' : '•••';
    close.setAttribute('aria-label', open ? 'Collapse the doorway' : 'More destinations');
    close.setAttribute('aria-expanded', String(open));
    bar.replaceChildren(salon, close, ...(open ? links : []));
    bar.style.maxHeight = '80dvh';
    bar.style.overflowY = 'auto';
  }
  close.addEventListener('click', () => expand(close.getAttribute('aria-expanded') !== 'true'));
  expand(false);
  const hideDuplicateDock = document.createElement('style');
  hideDuplicateDock.textContent = '#kh-wing-dock{display:none!important}';
  document.head.appendChild(hideDuplicateDock);
  const mount = () => document.body.append(bar, visitor);
  document.body ? mount() : document.addEventListener('DOMContentLoaded', mount);
})();
