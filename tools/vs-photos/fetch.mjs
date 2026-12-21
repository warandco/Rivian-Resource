// Fetch one freely licensed photo per vehicle from Wikipedia/Wikimedia Commons (runs in GitHub Actions).
// vehicles.json maps slug -> Wikipedia article title, or -> "File:Name.jpg" to pin a specific Commons image.
// Output: images/vs/<slug>.webp (900x560), images/vs/credits.json, images/vs/review.html (contact sheet).
// Usage: node fetch.mjs (missing only) | node fetch.mjs --force (refetch all)
import fs from 'fs';
import sharp from 'sharp';
const UA = 'RivianResourceBot/1.0 (https://www.rivianresource.com)';
const OUT = '../../images/vs';
const vehicles = JSON.parse(fs.readFileSync('vehicles.json'));
const credPath = OUT + '/credits.json';
fs.mkdirSync(OUT, { recursive: true });
const credits = fs.existsSync(credPath) ? JSON.parse(fs.readFileSync(credPath)) : {};
const force = process.argv.includes('--force');
const FREE = /^(cc0|public domain|pd|cc by(-sa)? ?[1-4]\.0|cc by(-sa)?)/i;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url) {
  for (let a = 0; a < 6; a++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) return r;
    if (r.status === 429 || r.status >= 500) { await sleep(2000 * 2 ** a); continue; }
    throw new Error(r.status + ' ' + url);
  }
  throw new Error('gave up: ' + url);
}
const j = async u => (await get(u)).json();
const strip = h => (h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
async function leadFile(title) {
  const d = await j('https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=' + encodeURIComponent(title));
  const p = Object.values(d.query.pages)[0];
  return p && p.pageimage ? 'File:' + p.pageimage : null;
}
async function searchTitle(q) {
  const d = await j('https://en.wikipedia.org/w/api.php?action=query&format=json&list=search&srlimit=1&srsearch=' + encodeURIComponent(q));
  return d.query.search[0] && d.query.search[0].title;
}
async function fileInfo(file) {
  const d = await j('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=1400&titles=' + encodeURIComponent(file));
  const p = Object.values(d.query.pages)[0]; const ii = p.imageinfo && p.imageinfo[0]; if (!ii) return null;
  const m = ii.extmetadata || {};
  return { thumb: ii.thumburl, page: ii.descriptionurl, mime: ii.mime, license: strip(m.LicenseShortName && m.LicenseShortName.value), artist: strip(m.Artist && m.Artist.value).slice(0, 80) || 'Unknown', nonfree: m.NonFree && m.NonFree.value === 'true' };
}
const skipped = [];
for (const [id, src] of Object.entries(vehicles)) {
  if (!force && credits[id] && credits[id].src === src && fs.existsSync(`${OUT}/${id}.webp`)) continue;
  try {
    let file = src.startsWith('File:') ? src : await leadFile(src);
    if (!file && !src.startsWith('File:')) { const t = await searchTitle(src); if (t) file = await leadFile(t); }
    if (!file) { skipped.push(id + ' (no lead image)'); continue; }
    const info = await fileInfo(file);
    if (!info || info.nonfree || !FREE.test(info.license) || !/jpe?g|png|webp/.test(info.mime || '')) { skipped.push(id + ' (' + (info ? info.license || info.mime : 'no info') + ')'); continue; }
    const buf = Buffer.from(await (await get(info.thumb)).arrayBuffer());
    await sharp(buf).resize({ width: 900, height: 560, fit: 'cover', position: 'attention' }).webp({ quality: 76 }).toFile(`${OUT}/${id}.webp`);
    credits[id] = { src, file, page: info.page, artist: info.artist, license: info.license };
    console.log('ok', id, '|', file, '|', info.license, '|', info.artist);
  } catch (e) { skipped.push(id + ' (' + e.message + ')'); }
  await sleep(600);
}
fs.writeFileSync(credPath, JSON.stringify(credits, null, 1));
const cards = Object.keys(vehicles).map(id => { const c = credits[id]; return '<figure>' + (c ? `<img src="${id}.webp">` : '<div class="none">no photo</div>') + `<figcaption><b>${id}</b><br>${c ? c.file + '<br>' + c.license + ', ' + c.artist : ''}</figcaption></figure>`; }).join('');
fs.writeFileSync(OUT + '/review.html', '<!doctype html><meta charset=utf-8><meta name=robots content=noindex><title>Comparison photo review</title><style>body{font:13px system-ui;margin:16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}img,.none{width:100%;aspect-ratio:900/560;object-fit:cover;border-radius:6px;background:#eee;display:grid;place-items:center}figure{margin:0}</style>' + cards);
if (skipped.length) console.log('skipped:\n  ' + skipped.join('\n  '));
