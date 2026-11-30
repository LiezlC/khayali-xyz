// The doorway: every standalone room in the house gets a way back, a way onward,
// and one quiet way to keep the lights on. It stays out of embedded frames,
// so instruments shown inside a Next.js page never get a second bar.
(() => {
  if (window.self !== window.top || document.getElementById('khayali-doorway')) return;

  const fromAtlas = new URLSearchParams(location.search).get('from') === 'atlas';
  const home = fromAtlas ? { href: '/wander', label: 'Back to the house' } : { href: '/playspace', label: 'The arcade' };
  const asks = [
    { href: '/commission', label: 'Commission one like this' },
    { href: 'https://ko-fi.com/khayali', label: 'Buy Khayali a coffee', external: true },
    { href: '/something-there-is', label: 'Read the novel' },
  ];
  // Rotate the ask per visit, so a wanderer meets each of them in turn.
  let turn = 0;
  try { turn = Number(sessionStorage.getItem('khayali-doorway-turn') || '0'); sessionStorage.setItem('khayali-doorway-turn', String(turn + 1)); } catch {}
  const ask = asks[turn % asks.length];

  try { if (sessionStorage.getItem('khayali-doorway-closed') === location.pathname) return; } catch {}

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
  close.setAttribute('aria-label', 'Hide the doorway');
  close.style.cssText = style + 'color:#93a7a4;padding:0 12px;font-size:18px';
  close.addEventListener('click', () => {
    bar.remove();
    try { sessionStorage.setItem('khayali-doorway-closed', location.pathname); } catch {}
  });

  bar.append(brand, link(home.href, '← ' + home.label, '#9ce4d7'), next, link(ask.href, ask.label + (ask.external ? ' ↗' : ''), '#e8bd73', ask.external), close);
  const mount = () => document.body.appendChild(bar);
  document.body ? mount() : document.addEventListener('DOMContentLoaded', mount);
})();
