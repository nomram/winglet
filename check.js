// Runs before every deploy: every page must decode, its scripts must be valid, and it may hold no pictures or private data.
const fs = require('fs'), dec = s => s.replace(/[A-Za-z]/g, c => { const b = c < 'a' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + 23) % 26 + b); });
let bad = 0, n = 0; const err = m => { bad++; console.log('FAIL ' + m); };
const links = [...fs.readFileSync('index.html', 'utf8').matchAll(/href="([\w-]+\.html)"/g)].map(m => m[1]);
for (const p of links) {
  if (!fs.existsSync(p)) { err(p + ' is missing'); continue; }
  const d = (fs.readFileSync(p, 'utf8').match(/data-app="([^"]+)"/) || [])[1]; if (!d || !fs.existsSync(d)) { err(p + ' has no data file'); continue; }
  const h = dec(fs.readFileSync(d, 'utf8')); n++;
  if (!/^\s*<!doctype html/i.test(h)) err(d + ' does not decode to a page');
  if (/<img\b[^>]*src|data:image\//i.test(h)) err(d + ' holds a picture'); if (/[\w.+-]+@(gmail|hotmail|outlook|icloud|yahoo)\.|[A-Z]:[\\/]+Users[\\/]/i.test(h)) err(d + ' holds private data');
  for (const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) try { new Function(m[1]); } catch (e) { err(d + ': ' + e.message); }
}
for (const f of fs.readdirSync('data')) if (f !== 'notes.dat' && !links.includes(f.replace('.dat', '.html'))) err('data/' + f + ' is not linked');
console.log(n + ' pages checked, ' + bad + ' problems'); process.exit(bad || !n ? 1 : 0);
