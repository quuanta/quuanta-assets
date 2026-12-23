#!/usr/bin/env node
// The library's one tool. "node tools/assets.mjs help" lists the commands.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
const ROOT = path.resolve(import.meta.dirname, '..'), A = path.join(ROOT, 'assets'), [cmd = 'help', ...args] = process.argv.slice(2);
const names = args.filter((a) => !a.startsWith('--')), flag = (f) => args.find((a) => a.startsWith('--' + f + '='))?.slice(f.length + 3);
const stop = (m) => { console.error('STOP: ' + m); process.exit(1); };
const SAFE = /^[a-z0-9][a-z0-9-]*$/, read = (n) => JSON.parse(fs.readFileSync(path.join(A, n, 'asset.json'), 'utf8')), all = () => fs.readdirSync(A).filter((n) => fs.statSync(path.join(A, n)).isDirectory()).sort();
const known = (n) => (SAFE.test(n ?? '') && fs.existsSync(path.join(A, n)) ? n : stop(`no asset called "${n}". Try: node tools/assets.mjs find <word>`));
const row = (m) => `${m.name.padEnd(22)} v${m.version}  ${String(m.score ?? '-').padStart(3)}  ${m.title}  [${m.tags.join(', ')}]`;
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim();
const changed = (base) => [...new Set(git('diff', '--name-only', base + '...HEAD').split('\n').filter((f) => f.startsWith('assets/')).map((f) => f.split('/')[1]))].filter((n) => fs.existsSync(path.join(A, n)));
const pick = () => { const b = flag('since'); if (!b) return names.length ? names.map(known) : all(); if (git('diff', '--name-only', b + '...HEAD').split('\n').some((f) => /^(kit|stage|tools)\//.test(f))) return all(); return changed(b); };
const MARKS = ['likeness', 'shape', 'material', 'detail', 'size', 'phone'], PASS = 80;
const LIMIT = { triangles: 400000, bytes: 25e6 };

// where the 3D model comes from: model.tsx (code), model.glb (a file here), or "link" (a file kept somewhere else, checked by its fingerprint)
const source = async (n, m) => {
  const d = path.join(A, n); if (fs.existsSync(path.join(d, 'model.tsx'))) return { kind: 'code' };
  if (fs.existsSync(path.join(d, 'model.glb'))) return { kind: 'file', path: path.join(d, 'model.glb') };
  if (!m.link?.url) throw new Error('needs model.tsx, model.glb, or a "link" in asset.json');
  if (!m.link.url.startsWith('https://')) throw new Error('link.url must start with https://');
  const keep = path.join(ROOT, 'dist/linked', n + '.glb'), sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
  if (fs.existsSync(keep) && sha(fs.readFileSync(keep)) === m.link.sha256) return { kind: 'link', path: keep };
  const ask = () => fetch(m.link.url, { signal: AbortSignal.timeout(90000) }), r = await ask().catch(ask).catch(() => { throw new Error('the link could not be reached. Try again in a minute'); }); if (!r.ok) throw new Error(`the link answered ${r.status}`);
  if (Number(r.headers.get('content-length')) > LIMIT.bytes) throw new Error('the linked file is over 25 MB');
  const b = Buffer.from(await r.arrayBuffer()), h = sha(b); if (b.length > LIMIT.bytes) throw new Error('the linked file is over 25 MB'); if (b.toString('latin1', 0, 4) !== 'glTF') throw new Error('the link is not a .glb file');
  if (h !== m.link.sha256) throw new Error(`the linked file does not match its fingerprint. If you changed it on purpose, set "sha256" to ${h}`);
  fs.mkdirSync(path.dirname(keep), { recursive: true }); fs.writeFileSync(keep, b); return { kind: 'link', path: keep };
};
// quick checks that need no picture
const lint = (n, m) => {
  const bad = [], d = path.join(A, n), code = path.join(d, 'model.tsx'); if (!SAFE.test(n)) bad.push('folder name: small letters, numbers and dashes only'); if (m.name !== n) bad.push(`"name" must be "${n}"`);
  if (!m.title) bad.push('needs a "title"'); if (!Array.isArray(m.tags) || !m.tags.length) bad.push('needs at least one tag'); if (!Number.isInteger(m.version) || m.version < 1) bad.push('"version" must be a whole number');
  const last = m.history?.at(-1); if (last?.version !== m.version || !last.by || !last.change) bad.push(`add a line to "history" for version ${m.version}: who made it and what changed`);
  if (m.review && m.review.by === m.history?.find((h) => h.version === m.review.version)?.by) bad.push('a version may not be marked by the person who made it');
  const odd = fs.readdirSync(d).filter((f) => !['asset.json', 'model.tsx', 'model.glb', 'preview.jpg', 'sheet.jpg'].includes(f)); if (odd.length) bad.push('unexpected files: ' + odd.join(', '));
  if (fs.existsSync(code)) { const t = fs.readFileSync(code, 'utf8'); for (const [, f] of t.matchAll(/from\s+['"]([^'"]+)['"]/g)) if (!/^(react|three|three\/examples\/jsm\/[\w./-]+|\.\.\/\.\.\/kit\/(core|shapes|loft|surfaces|plants|goods|photos))$/.test(f)) bad.push(`may not import "${f}"`);
    for (const w of ['Math.random', 'Date.now', 'eval(', 'Function(', 'fetch(', 'XMLHttpRequest', 'WebSocket', 'localStorage', 'document.', 'window.', 'window[', 'globalThis', 'import(', 'process.', 'require(', 'navigator', 'innerHTML', 'constructor']) if (t.includes(w)) bad.push(`may not use "${w}"`);
    if (t.length > 120000) bad.push('model.tsx is over 120 KB'); }
  return bad;
};
const browser = () => { const f = process.env.CHROME || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((f) => fs.existsSync(f)); return f || stop('Google Chrome was not found. Install it, or set CHROME to its path.'); };
const bundle = async (code, page) => { const { build } = await import('esbuild'); return (await build({ entryPoints: [path.join(ROOT, page)], bundle: true, write: false, format: 'iife', jsx: 'automatic', target: 'es2022', define: { 'process.env.NODE_ENV': '"production"' }, minify: true, logLevel: 'error', plugins: [{ name: 'models', setup: (b) => { b.onResolve({ filter: /^virtual:models$/ }, () => ({ path: 'models', namespace: 'm' })); b.onLoad({ filter: /.*/, namespace: 'm' }, () => ({ resolveDir: ROOT, contents: code.map((n, i) => `import M${i} from './assets/${n}/model.tsx';`).join('\n') + `\nexport const MODELS = {${code.map((n, i) => `'${n}': M${i}`).join(',')}};` })); } }] })).outputFiles[0].text; };
const drawAll = async (list, onOne, glb) => {
  const { default: pup } = await import('puppeteer-core'), code = [...new Set(list.flatMap((x) => (x.set ? x.set.items.map((i) => i.use) : x.src?.kind === 'code' ? [x.n] : [])))], carries = all().filter((n) => read(n).carries), foot = Object.fromEntries(all().map((n) => [n, read(n).footprint]).filter((x) => x[1])), defaults = Object.fromEntries(all().map((n) => [n, read(n).props ?? {}]));
  const js = await bundle(code, 'stage/page.tsx');
  const files = new Map(list.filter((x) => x.src?.path).map((x) => [`/file/${x.n}.glb`, x.src.path]));
  const srv = http.createServer((q, r) => { const u = new URL(q.url, 'http://x').pathname, ph = u.match(/^\/kit\/photos\/([\w-]+\.jpg)$/); if (u === '/') r.end('<!doctype html><meta charset="utf-8"><body><script src="/page.js"></script>'); else if (u === '/page.js') { r.setHeader('content-type', 'text/javascript'); r.end(js); } else { const f = ph ? path.join(ROOT, 'kit/photos', ph[1]) : files.get(u); if (f && fs.existsSync(f)) fs.createReadStream(f).pipe(r); else { r.statusCode = 404; r.end(); } } });
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
  const chrome = browser();
  const at = `http://127.0.0.1:${srv.address().port}/`, br = await pup.launch({ executablePath: chrome, headless: true, protocolTimeout: 240000, args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows', ...(process.env.CI ? ['--no-sandbox', '--use-angle=swiftshader'] : [])] });
  const todo = [...list], CI = !!process.env.CI, late = list[0]?.set ? (CI ? 400000 : 90000) : CI ? 150000 : 45000;
  const draw = async (x) => { const pg = await br.newPage(), errs = []; let t; try { pg.on('pageerror', (e) => errs.push(e.message)); await pg.setRequestInterception(true); pg.on('request', (q) => (/^(data|blob):/.test(q.url()) || q.url().startsWith(at) ? q.continue() : q.abort()));
    const slow = new Promise((_, no) => { pg.on('pageerror', no); t = setTimeout(() => no(Object.assign(new Error(`took over ${late / 1000} seconds to draw`), { late: true })), late); });
    return await Promise.race([slow, (async () => { await pg.goto(at); if (x.set) return pg.evaluate((s, c, f, p, g, k) => window.shootSet(s, c, f, p, g, k), x.set, carries, foot, defaults, !!glb, x.cast); return pg.evaluate((n, p, f, g, s) => window.shoot(n, p, f, g, s), x.n, x.m.props ?? {}, x.src.path ? `/file/${x.n}.glb` : undefined, !!glb, x.saved); })()]);
  } catch (e) { throw Object.assign(new Error((errs[0] ?? e.message).split('\n')[0]), { late: e.late }); } finally { clearTimeout(t); await Promise.race([pg.close().catch(() => {}), new Promise((r) => setTimeout(r, 3000))]); } };
  try { await Promise.all((CI ? [0, 1] : [0, 1, 2]).map(async () => { while (todo.length) { const x = todo.shift(); let r = null, err; try { r = await draw(x).catch((e) => (e.late ? draw(x) : Promise.reject(e))); } catch (e) { err = e.message; } await onOne(x, r, err); } })); } finally { await br.close(); srv.close(); }
};
const run = async ({ save, out, glb } = {}) => {
  const list = [], bad = new Map(), info = new Map(); for (const n of pick()) { let m; try { m = read(n); } catch (e) { bad.set(n, ['asset.json cannot be read: ' + e.message]); continue; } const b = lint(n, m); if (!b.length) try { const shot = path.join(A, n, 'preview.jpg'), saved = !save && fs.existsSync(shot) ? fs.readFileSync(shot, 'base64') : undefined; if (!save && !glb && !saved) b.push(`has no picture yet. Run: preview ${n}`); list.push({ n, m, saved, src: await source(n, m) }); } catch (e) { b.push(e.message); } if (b.length) bad.set(n, b); }
  if (list.length) await drawAll(list, async ({ n, m, src }, r, err) => {
    if (!r) return void bad.set(n, ['does not draw: ' + err]); const b = [];
    if (m.onGround !== false && Math.abs(r.lowest) > Math.max(0.02, 0.05 * r.size[1])) b.push(`does not stand on the ground: its lowest point is ${r.lowest} m, it should be 0`);
    if (r.triangles > LIMIT.triangles) b.push(`too heavy: ${r.triangles} triangles, the limit is ${LIMIT.triangles}`); if (!glb && r.drift > 0.03) b.push(`preview.jpg does not match the model. Run: preview ${n}`); if (b.length) bad.set(n, [...(bad.get(n) ?? []), ...b]);
    for (const d of [save && path.join(A, n), out && path.join(out, n)].filter(Boolean)) { fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'preview.jpg'), Buffer.from(r.preview, 'base64')); fs.writeFileSync(path.join(d, 'sheet.jpg'), Buffer.from(r.sheet, 'base64')); }
    let bytes = 0; if (glb) { const f = path.join(out, n, 'model.glb'); if (r.model) fs.writeFileSync(f, Buffer.from(r.model, 'base64')); else fs.copyFileSync(src.path, f); bytes = fs.statSync(f).size; }
    info.set(n, { size: r.size, triangles: r.triangles, bytes }); console.log(`${b.length ? 'FAIL' : 'ok  '} ${n.padEnd(22)} ${r.size.map((v) => v.toFixed(2)).join(' x ')} m, ${r.triangles} triangles${bytes ? ', ' + (bytes / 1e6).toFixed(1) + ' MB' : ''}`);
  }, glb);
  for (const [n, b] of bad) console.log(`FAIL ${n}\n` + b.map((x) => '     - ' + x).join('\n')); return { bad, info, count: list.length };
};
const S = path.join(ROOT, 'sets'), sets = () => (fs.existsSync(S) ? fs.readdirSync(S).filter((n) => fs.existsSync(path.join(S, n, 'set.json'))).sort() : []), readSet = (n) => JSON.parse(fs.readFileSync(path.join(S, n, 'set.json'), 'utf8'));
const runSets = async (list, { save, out, glb } = {}) => {
  const bad = new Map(), info = new Map(), jobs = []; for (const n of list) { let s; try { s = readSet(n); } catch (e) { bad.set(n, ['set.json cannot be read: ' + e.message]); continue; } const miss = [...new Set(s.items.map((i) => i.use))].filter((u) => !fs.existsSync(path.join(A, u, 'model.tsx'))); if (s.name !== n || !s.title || !s.camera || !s.ground || !s.sky || !s.sun) bad.set(n, ['needs name (same as the folder), title, sky, sun, camera, ground and items']); else if (miss.length) bad.set(n, ['not in the library as code: ' + miss.join(', ')]); else jobs.push({ n, set: s, src: {}, m: {} }); }
  if (jobs.length) await drawAll(jobs, async ({ n }, r, err) => { if (!r) return void bad.set(n, ['does not draw: ' + err]); if (r.clash.length) bad.set(n, r.clash.map((c) => c + '. Move one, or add "touch": true if it is meant')); if (r.items < 20) bad.set(n, [...(bad.get(n) ?? []), `only ${r.items} objects: a set should feel full, use 20 or more`]);
    for (const d of [save && path.join(S, n), out && path.join(out, n)].filter(Boolean)) { fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'preview.jpg'), Buffer.from(r.preview, 'base64')); fs.writeFileSync(path.join(d, 'sheet.jpg'), Buffer.from(r.sheet, 'base64')); } let bytes = 0; if (glb && r.model) { const b = Buffer.from(r.model, 'base64'); bytes = b.length; if (bytes < 90e6) fs.writeFileSync(path.join(out, n, 'model.glb'), b); else bytes = 0; }
    info.set(n, { items: r.items, kinds: r.kinds, triangles: r.triangles, bytes }); console.log(`${bad.has(n) ? 'FAIL' : 'ok  '} set ${n.padEnd(20)} ${r.items} objects, ${r.kinds} kinds, ${(r.triangles / 1e6).toFixed(1)}M triangles${bytes ? ', ' + (bytes / 1e6).toFixed(0) + ' MB' : ''}`); }, glb);
  for (const [n, b] of bad) console.log(`FAIL set ${n}\n` + b.map((x) => '     - ' + x).join('\n')); return { bad, info };
};
// your own characters live here. Git ignores this folder, so they are never shared.
const MINE = path.resolve(flag('cast') ?? path.join(ROOT, 'my-cast')), LOOKS = { outline: { line: 5, paper: true }, paper: { line: 0, paper: true }, bold: { line: 9, paper: false } };
const STARTERS = [
  { name: 'host', role: 'you, or the face of your channel', sounds: 'man', height: 1.75, build: 1, skin: '#8E5C3C', face: { jaw: 0.95 }, hair: { style: 'fade' }, beard: 'short', top: 'hoodie', topColor: '#E2602F', bottomColor: '#2E3A4E', shoes: '#F2EEE2' },
  { name: 'founder', role: 'runs a small company', sounds: 'woman', height: 1.68, build: 0.7, skin: '#B87A50', face: { lips: 1.3 }, hair: { style: 'braids' }, earrings: true, lashes: true, top: 'jacket', topColor: '#2E7A74', second: '#F4E8D0', bottomColor: '#2A2A30', shoes: '#8A4A2E' },
  { name: 'boss', role: 'the banker or investor', sounds: 'man', height: 1.8, build: 2, skin: '#EDBE98', face: { wide: 1.08, jaw: 1.1, nose: 1.3, lines: true, brows: 1.4 }, hair: { style: 'balding', color: '#8A8680' }, glasses: 'square', top: 'suit', topColor: '#33405C', second: '#F4F2EA', bottomColor: '#33405C' },
  { name: 'trader', role: 'sells at the market', sounds: 'woman', height: 1.62, build: 1.7, skin: '#74482F', face: { wide: 1.05, lips: 1.4, noseWide: 1.3 }, hair: { style: 'scarf', color: '#D8502E' }, earrings: true, lashes: true, top: 'apron', topColor: '#E8B03A', second: '#3E8272', bottom: 'skirt', bottomColor: '#7A2E4A', shoes: '#3A2A22' },
  { name: 'worker', role: 'builds things', sounds: 'man', height: 1.74, build: 1.2, skin: '#A86E46', face: { jaw: 1.05 }, hair: { style: 'short' }, beard: 'moustache', hat: 'hardhat', top: 'vest', topColor: '#EE7A2A', bottomColor: '#3A4A5E', shoes: '#8A5A2E' },
  { name: 'student', role: 'the young customer', sounds: 'woman', height: 1.64, build: 0.2, skin: '#F4CDA8', face: { long: 0.98, freckles: true }, hair: { style: 'long', color: '#5A2E1C' }, glasses: 'round', lashes: true, top: 'tee', topColor: '#5A7AC8', bottom: 'shorts', bottomColor: '#4A5A74', shoes: '#F2EEE2' },
];
const myCast = () => { if (!fs.existsSync(path.join(MINE, 'look.json'))) stop('no characters yet. Run: node tools/assets.mjs start'); const get = (f) => { try { return JSON.parse(fs.readFileSync(path.join(MINE, f), 'utf8')); } catch (e) { stop(`${path.join(MINE, f)} cannot be read: ${e.message}`); } }, look = get('look.json'); return { look, people: fs.readdirSync(MINE).filter((f) => f.endsWith('.json') && f !== 'look.json').sort((a, b) => (b === 'host.json') - (a === 'host.json') || a.localeCompare(b)).map((f) => ({ ...get(f), name: f.slice(0, -5) })) }; };
const put = (f, o) => fs.writeFileSync(path.join(MINE, f), JSON.stringify(o, null, 2) + '\n');
const C = {
  help: () => console.log(`reel                      make a finished vertical video from a script: reel help
start --look=outline|paper|bold    your own cast of 6 paper characters, to change
person <name>             add one more character of your own
cast [name] [--in=<set>] [--drawn=outline|flat]    draw your characters, or stand them in a set, plain or with a drawn look
list                      every asset, weakest first
find <word>               search names, titles and tags
get <name> [name] --to=<folder>    copy assets or whole sets, and the kit they need, into your own project
new <name> "<title>"      start a new asset
better <name> --by=<you> --change="<what you improved>"    start the next version of an asset
sets [name]               draw the sets and check them (full scenes made of assets)
review <name> --by=<you> --marks=8,9,8,7,9,9 --why="..."    mark someone else's asset: likeness, shape, material, detail, size, phone
preview [name]            draw the pictures (preview.jpg and sheet.jpg)
check [name]              everything that must pass before it can be merged
index                     write ASSETS.md, the picture list of everything
site                      make every .glb file and the catalog in dist/site`),
  start: () => { const style = flag('look') ?? 'outline'; if (!LOOKS[style]) stop('--look is one of: ' + Object.keys(LOOKS).join(', ')); fs.mkdirSync(MINE, { recursive: true }); const f = path.join(MINE, 'look.json'), was = fs.existsSync(f); put('look.json', { ...(was ? JSON.parse(fs.readFileSync(f, 'utf8')) : { lineColor: '#1A1210', head: 1, legs: 1 }), ...LOOKS[style] }); if (!was) for (const { name, ...p } of STARTERS) put(name + '.json', p);
    console.log(`${was ? 'changed the look of' : 'made'} your cast in ${MINE}\nEdit host.json to look like you, then: node tools/assets.mjs cast\nThe questions to ask first are in ONBOARDING.md`); },
  person: () => { const n = names[0]; if (!SAFE.test(n ?? '') || n === 'look') stop('name: small letters, numbers and dashes'); const { people } = myCast(); if (people.some((p) => p.name === n)) stop(n + ' is already in your cast'); const { name, ...p } = STARTERS[people.length % STARTERS.length]; put(n + '.json', { ...p, role: 'who they are' }); console.log(`made ${path.join(MINE, n + '.json')}. Edit it, then: cast ${n}`); },
  cast: async () => { const { look, people } = myCast(), list = names.length ? people.filter((p) => names.includes(p.name)) : people; if (!list.length) stop('nobody by that name. You have: ' + people.map((p) => p.name).join(', ')); const scene = flag('in');
    if (scene) { if (!sets().includes(scene)) stop('--in is one of: ' + sets().join(', ')); let bad; await drawAll([{ n: scene, set: readSet(scene), src: {}, m: {}, cast: { people: list, style: look, drawn: ['outline', 'flat'].includes(flag('drawn')) ? flag('drawn') : undefined } }], async (_, r, err) => { if (r) fs.writeFileSync(path.join(MINE, `in-${scene}${flag('drawn') ? '-' + flag('drawn') : ''}.jpg`), Buffer.from(r.preview, 'base64')); bad = err; }); if (bad) stop('does not draw: ' + bad); return console.log(`drew ${path.join(MINE, `in-${scene}.jpg`)}`); }
    const { drawPerson, MOUTHS } = await import('../kit/paper.ts'), { default: pup } = await import('puppeteer-core'), br = await pup.launch({ executablePath: browser(), headless: true, args: process.env.CI ? ['--no-sandbox'] : [] });
    // every drawing is its own picture, so ids inside one can never clash with another
    const im = (c, a, st = '') => `<img style="${st}" src="data:image/svg+xml;base64,${Buffer.from(drawPerson(c, a, look)).toString('base64')}">`, page = (b) => `<!doctype html><style>*{margin:0}body{background:#F3E6CF;width:1600px;height:900px;overflow:hidden;position:relative}.r{display:flex;justify-content:center;align-items:flex-end}</style>${b}`;
    try { const pg = await br.newPage(); await pg.setViewport({ width: 1600, height: 900 }); const snap = async (f, b) => { await pg.setContent(page(b), { waitUntil: 'load' }); await pg.screenshot({ path: path.join(MINE, f), type: 'jpeg', quality: 90 }); };
      const acts = [{ pose: 'talk', mouth: 'a' }, { pose: 'hips', mouth: 'smile', brow: 'angry' }, { pose: 'wave', mouth: 'grin' }, { pose: 'shrug', mouth: 'o', brow: 'up' }, { pose: 'point', mouth: 'e' }, { pose: 'cheer', mouth: 'shout' }], w = Math.min(520, 1540 / list.length);
      if (!names.length) await snap('cast.jpg', `<div class="r" style="height:860px">${list.map((c, i) => im(c, acts[i % acts.length], `width:${(w * 1.6 * (c.height ?? 1.75)) / 1.75}px;margin:0 ${-w * 0.3}px`)).join('')}</div>`);
      for (const c of list) await snap(c.name + '.jpg', `<div class="r" style="height:500px">${[{ mouth: 'smile' }, { turn: 'right', pose: 'talk', mouth: 'a' }, { turn: 'left', pose: 'point', mouth: 'e' }, { turn: 'back' }, { pose: 'think', mouth: 'rest', brow: 'worried' }].map((a) => im(c, a, 'height:560px;margin:0 -62px')).join('')}</div><div class="r" style="flex-wrap:wrap;margin-top:10px">${MOUTHS.map((m, i) => `<div style="width:260px;height:192px;overflow:hidden;position:relative">${im(c, { mouth: m, blink: i === 3, brow: ['calm', 'calm', 'up', 'worried', 'calm', 'calm', 'calm', 'up', 'calm', 'calm', 'calm', 'angry'][i] }, 'width:400px;position:absolute;left:-70px;top:-150px')}</div>`).join('')}</div>`);
    } finally { await br.close(); } console.log(`drew ${list.map((p) => p.name).join(', ')} in ${MINE}`); },
  reel: async () => (await import('./reel.mjs')).reel({ ROOT, names, flag, args, stop, SAFE, browser, bundle, readSet, sets, all, read, myCast }),
  list: () => all().map(read).sort((a, b) => (a.score ?? 0) - (b.score ?? 0)).forEach((m) => console.log(row(m))),
  find: () => all().map(read).filter((m) => [m.name, m.title, ...m.tags].join(' ').toLowerCase().includes((names[0] ?? '').toLowerCase())).forEach((m) => console.log(row(m))),
  get: () => { const to = flag('to') ?? stop('say where: --to=../my-project/src'); if (!names.length) stop('name at least one asset'); const whole = names.filter((n) => sets().includes(n)), want = [...new Set([...names.filter((n) => !whole.includes(n)).map(known), ...whole.flatMap((n) => readSet(n).items.map((i) => i.use))])]; for (const n of whole) fs.cpSync(path.join(S, n), path.join(to, 'sets', n), { recursive: true }); for (const n of want) fs.cpSync(path.join(A, n), path.join(to, 'assets', n), { recursive: true }); fs.cpSync(path.join(ROOT, 'kit'), path.join(to, 'kit'), { recursive: true }); console.log(`copied ${[...whole.map((n) => 'the set ' + n), ...want].join(', ')} and the kit to ${to}`); },
  new: () => { const [n, title] = names; if (!SAFE.test(n ?? '')) stop('name: small letters, numbers and dashes'); const d = path.join(A, n); if (fs.existsSync(d)) stop(n + ' exists. Use: better ' + n); if (!title) stop('add a title in quotes'); fs.mkdirSync(d); const by = flag('by') ?? 'your-github-name';
    fs.writeFileSync(path.join(d, 'asset.json'), JSON.stringify({ name: n, title, tags: ['tag-me'], marks: ['what makes the real thing recognisable'], references: [], props: {}, onGround: true, version: 1, score: null, history: [{ version: 1, by, date: new Date().toISOString().slice(0, 10), change: 'first version' }] }, null, 2) + '\n');
    fs.writeFileSync(path.join(d, 'model.tsx'), `// ${title}\nimport React from 'react';\nimport { tm, V3 } from '../../kit/core';\nimport { RBox } from '../../kit/shapes';\n\nconst K = '${n}_';\nconst Model: React.FC<{ p?: V3 }> = ({ p = [0, 0, 0] }) => {\n  const body = tm(K + 'body', null, { color: '#E2602F', rough: 0.6 });\n  return <group position={p}><RBox p={[0, 0.5, 0]} a={[1, 1, 1]} m={body} r={0.08} /></group>;\n};\nexport default Model;\n`); console.log(`started assets/${n}. Draw it in model.tsx, then: preview ${n}`); },
  better: () => { const n = known(names[0]), m = read(n), by = flag('by') ?? stop('add --by=<your GitHub name>'), change = flag('change') ?? stop('add --change="what you improved"'); m.version++; m.history.push({ version: m.version, by, date: new Date().toISOString().slice(0, 10), change }); fs.writeFileSync(path.join(A, n, 'asset.json'), JSON.stringify(m, null, 2) + '\n'); console.log(`${n} is now v${m.version}. Edit it, then: preview ${n}`); },
  review: () => { const n = known(names[0]), m = read(n), by = flag('by') ?? stop('add --by=<your GitHub name>'), why = flag('why') ?? stop('add --why="what is good, and the one thing to fix next"'), marks = (flag('marks') ?? '').split(',').map(Number); if (marks.length !== 6 || marks.some((v) => !(v >= 0 && v <= 10))) stop('--marks needs six numbers from 0 to 10: ' + MARKS.join(', ')); if (m.history.at(-1).by === by) stop('you made this version, so someone else has to mark it');
    m.score = Math.round((marks.reduce((a, b) => a + b) / 60) * 100); m.review = { version: m.version, by, marks: Object.fromEntries(MARKS.map((k, i) => [k, marks[i]])), why }; fs.writeFileSync(path.join(A, n, 'asset.json'), JSON.stringify(m, null, 2) + '\n'); console.log(`${n} has ${m.score} of 100. ${m.score < PASS ? `It needs ${PASS} to go in` : 'Good enough to go in'}`); },
  preview: async () => { if ((await run({ save: true })).bad.size) process.exit(1); },
  check: async () => { const r = await run({ out: flag('out') && path.resolve(flag('out')) }), b = flag('since');
    if (b) for (const n of changed(b)) { let was; try { was = JSON.parse(git('show', `${b}:assets/${n}/asset.json`)); } catch { was = null; } const files = git('diff', '--name-only', b + '...HEAD', '--', 'assets/' + n), m = read(n), F = [];
      if (/model\.|asset\.json/.test(files)) { if (was && /model\./.test(files) && m.version !== was.version + 1) F.push(`version must go from ${was.version} to ${was.version + 1}`); if (was && JSON.stringify(m.history.slice(0, was.history.length)) !== JSON.stringify(was.history)) F.push('earlier history lines may not change'); if (/model\./.test(files) && m.score !== (was?.score ?? null)) F.push('do not change the score of your own work: leave it for the reviewer'); }
      if (F.length) { r.bad.set(n, [...(r.bad.get(n) ?? []), ...F]); console.log(`FAIL ${n}\n` + F.map((x) => '     - ' + x).join('\n')); } }
    if (b) { const hit = git('diff', '--name-only', b + '...HEAD').split('\n'), kit = hit.some((f) => /^(kit|stage|tools)\//.test(f)), ch = changed(b), L = sets().filter((n) => kit || hit.some((f) => f.startsWith(`sets/${n}/`)) || readSet(n).items.some((i) => ch.includes(i.use))); if (L.length) for (const [n, x] of (await runSets(L, { out: flag('out') && path.resolve(flag('out'), 'sets') })).bad) r.bad.set('set ' + n, x); }
    console.log(r.bad.size ? `\n${r.bad.size} to fix` : `\nall ${r.count} good`); if (r.bad.size) process.exit(1); },
  sets: async () => { const l = names.length ? names : sets(); for (const n of l) if (!sets().includes(n)) stop(`no set called "${n}". Sets: ${sets().join(', ')}`); if ((await runSets(l, { save: !args.includes('--check') })).bad.size) process.exit(1); },
  index: () => { const cell = (d, n, t) => `[<img src="${d}/${n}/preview.jpg" width="200" alt="${t}"><br>${t}](${d}/${n})`, table = (L, c) => `|${' |'.repeat(c)}\n|${' --- |'.repeat(c)}\n` + Array.from({ length: Math.ceil(L.length / c) }, (_, i) => `| ${L.slice(i * c, i * c + c).join(' | ')} |`).join('\n'); fs.writeFileSync(path.join(ROOT, 'ASSETS.md'), `# Every scene and asset\n\nMade by \`node tools/assets.mjs index\`. Do not edit by hand.\n\n## Scenes\n\n${table(sets().map((n) => cell('sets', n, readSet(n).title)), 3)}\n\n## Assets\n\n${table(all().map((n) => cell('assets', n, read(n).title)), 4)}\n`); console.log('wrote ASSETS.md'); },
  site: async () => { const out = path.join(ROOT, 'dist/site'); fs.rmSync(out, { recursive: true, force: true }); const r = await run({ out: path.join(out, 'assets'), glb: true }); if (r.bad.size) process.exit(1);
    const repo = process.env.GITHUB_REPOSITORY ?? 'quuanta/quuanta-assets', cat = all().map((n) => { const m = read(n); return { name: n, title: m.title, tags: m.tags, version: m.version, score: m.score, by: [...new Set(m.history.map((h) => h.by))], change: m.history.at(-1).change, code: fs.existsSync(path.join(A, n, 'model.tsx')), ...r.info.get(n), model: `assets/${n}/model.glb`, preview: `assets/${n}/preview.jpg`, sheet: `assets/${n}/sheet.jpg` }; });
    fs.writeFileSync(path.join(out, 'catalog.json'), JSON.stringify({ repo, assets: cat, sets: sets().map((n) => { const s = readSet(n); for (const f of ['preview.jpg', 'sheet.jpg', 'set.json']) { fs.mkdirSync(path.join(out, 'sets', n), { recursive: true }); fs.copyFileSync(path.join(S, n, f), path.join(out, 'sets', n, f)); } return { name: n, title: s.title, tags: s.tags, uses: [...new Set(s.items.map((i) => i.use))].sort(), file: `sets/${n}/set.json`, preview: `sets/${n}/preview.jpg`, sheet: `sets/${n}/sheet.jpg` }; }) }, null, 1)); fs.writeFileSync(path.join(out, '.nojekyll'), '');
    console.log(`dist/site is ready: ${cat.length} assets, ${(cat.reduce((a, c) => a + c.bytes, 0) / 1e6).toFixed(0)} MB`); },
};
await (C[cmd] ?? (() => stop(`no command "${cmd}". Try help`)))();
