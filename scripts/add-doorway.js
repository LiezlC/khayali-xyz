// Adds the doorway script to every standalone room and writes the next-door list.
const fs = require('fs');
const path = require('path');
const pub = path.resolve(process.argv[2]);
const TAG = '<script src="/house-return.js" defer></script>';
const skip = /^\/(archive|grievoice|multimedia)\//;

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : e.name.endsWith('.html') ? [p] : [];
});

let added = 0, already = 0;
const doors = [];
for (const file of walk(pub)) {
  const url = '/' + path.relative(pub, file).split(path.sep).join('/');
  if (skip.test(url)) continue;
  if (/^\/applets\/.+\/index\.html$/.test(url) || /^\/observatory\/[^/]+\/index\.html$/.test(url)) doors.push(url);
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('/house-return.js')) { already++; continue; }
  html = /<\/body>/i.test(html) ? html.replace(/<\/body>(?![\s\S]*<\/body>)/i, TAG + '\n</body>') : html + '\n' + TAG + '\n';
  fs.writeFileSync(file, html);
  added++;
}
fs.writeFileSync(path.join(pub, 'house-doors.json'), JSON.stringify(doors.sort(), null, 0));
console.log({ added, already, doors: doors.length });
