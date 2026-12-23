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
const LIMIT = { triangles: 400000, bytes: 25e6 };

// where the 3D model comes from: model.tsx (code), model.glb (a file here), or "link" (a file kept somewhere else, checked by its fingerprint)
const source = async (n, m) => {
  const d = path.join(A, n); if (fs.existsSync(path.join(d, 'model.tsx'))) return { kind: 'code' };
  if (fs.existsSync(path.join(d, 'model.glb'))) return { kind: 'file', path: path.join(d, 'model.glb') };
  if (!m.link?.url) throw new Error('needs model.tsx, model.glb, or a "link" in asset.json');
  if (!m.link.url.startsWith('https://')) throw new Error('link.url must start with https://');
  const keep = path.join(ROOT, 'dist/linked', n + '.glb'), sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
  if (fs.existsSync(keep) && sha(fs.readFileSync(keep)) === m.link.sha256) return { kind: 'link', path: keep };
  const r = await fetch(m.link.url, { signal: AbortSignal.timeout(90000) }); if (!r.ok) throw new Error(`the link answered ${r.status}`);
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
  const odd = fs.readdirSync(d).filter((f) => !['asset.json', 'model.tsx', 'model.glb', 'preview.jpg', 'sheet.jpg'].includes(f)); if (odd.length) bad.push('unexpected files: ' + odd.join(', '));
  if (fs.existsSync(code)) { const t = fs.readFileSync(code, 'utf8'); for (const [, f] of t.matchAll(/from\s+['"]([^'"]+)['"]/g)) if (!/^(react|three|three\/examples\/jsm\/[\w./-]+|\.\.\/\.\.\/kit\/(core|shapes|goods|photos))$/.test(f)) bad.push(`may not import "${f}"`);
    for (const w of ['Math.random', 'Date.now', 'eval(', 'Function(', 'fetch(', 'XMLHttpRequest', 'WebSocket', 'localStorage', 'document.', 'window.', 'window[', 'globalThis', 'import(', 'process.', 'require(', 'navigator', 'innerHTML', 'constructor']) if (t.includes(w)) bad.push(`may not use "${w}"`);
    if (t.length > 120000) bad.push('model.tsx is over 120 KB'); }
  return bad;
};
const drawAll = async (list, onOne, glb) => {
  const { build } = await import('esbuild'), { default: pup } = await import('puppeteer-core'), code = list.filter((x) => x.src.kind === 'code').map((x) => x.n);
  const js = (await build({ entryPoints: [path.join(ROOT, 'stage/page.tsx')], bundle: true, write: false, format: 'iife', jsx: 'automatic', target: 'es2022', define: { 'process.env.NODE_ENV': '"production"' }, minify: true, logLevel: 'error', plugins: [{ name: 'models', setup: (b) => { b.onResolve({ filter: /^virtual:models$/ }, () => ({ path: 'models', namespace: 'm' })); b.onLoad({ filter: /.*/, namespace: 'm' }, () => ({ resolveDir: ROOT, contents: code.map((n, i) => `import M${i} from './assets/${n}/model.tsx';`).join('\n') + `\nexport const MODELS = {${code.map((n, i) => `'${n}': M${i}`).join(',')}};` })); } }] })).outputFiles[0].text;
  const files = new Map(list.filter((x) => x.src.path).map((x) => [`/file/${x.n}.glb`, x.src.path]));
  const srv = http.createServer((q, r) => { const u = new URL(q.url, 'http://x').pathname, ph = u.match(/^\/kit\/photos\/([\w-]+\.jpg)$/); if (u === '/') r.end('<!doctype html><meta charset="utf-8"><body><script src="/page.js"></script>'); else if (u === '/page.js') { r.setHeader('content-type', 'text/javascript'); r.end(js); } else { const f = ph ? path.join(ROOT, 'kit/photos', ph[1]) : files.get(u); if (f && fs.existsSync(f)) fs.createReadStream(f).pipe(r); else { r.statusCode = 404; r.end(); } } });
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
  const chrome = process.env.CHROME || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((f) => fs.existsSync(f)); if (!chrome) stop('Google Chrome was not found. Install it, or set CHROME to its path.');
  const at = `http://127.0.0.1:${srv.address().port}/`, br = await pup.launch({ executablePath: chrome, headless: true, protocolTimeout: 240000, args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', ...(process.env.CI ? ['--no-sandbox', '--use-angle=swiftshader'] : [])] });
  const todo = [...list];
  try { await Promise.all([0, 1, 2].map(async () => { while (todo.length) { const x = todo.shift(), pg = await br.newPage(), errs = []; await pg.setRequestInterception(true); pg.on('request', (q) => (/^(data|blob):/.test(q.url()) || q.url().startsWith(at) ? q.continue() : q.abort())); pg.on('pageerror', (e) => errs.push(e.message)); 
    try { await pg.goto(at); await onOne(x, await pg.evaluate((n, p, f, g) => window.shoot(n, p, f, g), x.n, x.m.props ?? {}, x.src.path ? `/file/${x.n}.glb` : undefined, !!glb)); } catch (e) { await onOne(x, null, (errs[0] ?? e.message).split('\n')[0]); } await pg.close(); } })); } finally { await br.close(); srv.close(); }
};
const run = async ({ save, out, glb } = {}) => {
  const list = [], bad = new Map(), info = new Map(); for (const n of pick()) { let m; try { m = read(n); } catch (e) { bad.set(n, ['asset.json cannot be read: ' + e.message]); continue; } const b = lint(n, m); if (!b.length) try { list.push({ n, m, src: await source(n, m) }); } catch (e) { b.push(e.message); } if (b.length) bad.set(n, b); }
  if (list.length) await drawAll(list, async ({ n, m, src }, r, err) => {
    if (!r) return void bad.set(n, ['does not draw: ' + err]); const b = [];
    if (m.onGround !== false && Math.abs(r.lowest) > Math.max(0.02, 0.05 * r.size[1])) b.push(`does not stand on the ground: its lowest point is ${r.lowest} m, it should be 0`);
    if (r.triangles > LIMIT.triangles) b.push(`too heavy: ${r.triangles} triangles, the limit is ${LIMIT.triangles}`); if (b.length) bad.set(n, b);
    for (const d of [save && path.join(A, n), out && path.join(out, n)].filter(Boolean)) { fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'preview.jpg'), Buffer.from(r.preview, 'base64')); fs.writeFileSync(path.join(d, 'sheet.jpg'), Buffer.from(r.sheet, 'base64')); }
    let bytes = 0; if (glb) { const f = path.join(out, n, 'model.glb'); if (r.model) fs.writeFileSync(f, Buffer.from(r.model, 'base64')); else fs.copyFileSync(src.path, f); bytes = fs.statSync(f).size; }
    info.set(n, { size: r.size, triangles: r.triangles, bytes }); console.log(`${b.length ? 'FAIL' : 'ok  '} ${n.padEnd(22)} ${r.size.map((v) => v.toFixed(2)).join(' x ')} m, ${r.triangles} triangles${bytes ? ', ' + (bytes / 1e6).toFixed(1) + ' MB' : ''}`);
  }, glb);
  for (const [n, b] of bad) console.log(`FAIL ${n}\n` + b.map((x) => '     - ' + x).join('\n')); return { bad, info, count: list.length };
};
const C = {
  help: () => console.log(`list                      every asset, weakest first
find <word>               search names, titles and tags
get <name> [name] --to=<folder>    copy assets, and the kit they need, into your own project
new <name> "<title>"      start a new asset
better <name> --by=<you> --change="<what you improved>"    start the next version of an asset
preview [name]            draw the pictures (preview.jpg and sheet.jpg)
check [name]              everything that must pass before it can be merged
site                      build the gallery and all .glb files into dist/site`),
  list: () => all().map(read).sort((a, b) => (a.score ?? 0) - (b.score ?? 0)).forEach((m) => console.log(row(m))),
  find: () => all().map(read).filter((m) => [m.name, m.title, ...m.tags].join(' ').toLowerCase().includes((names[0] ?? '').toLowerCase())).forEach((m) => console.log(row(m))),
  get: () => { const to = flag('to') ?? stop('say where: --to=../my-project/src'); if (!names.length) stop('name at least one asset'); for (const n of names.map(known)) fs.cpSync(path.join(A, n), path.join(to, 'assets', n), { recursive: true }); fs.cpSync(path.join(ROOT, 'kit'), path.join(to, 'kit'), { recursive: true }); console.log(`copied ${names.join(', ')} and the kit to ${to}`); },
  new: () => { const [n, title] = names; if (!SAFE.test(n ?? '')) stop('name: small letters, numbers and dashes'); const d = path.join(A, n); if (fs.existsSync(d)) stop(n + ' exists. Use: better ' + n); if (!title) stop('add a title in quotes'); fs.mkdirSync(d); const by = flag('by') ?? 'your-github-name';
    fs.writeFileSync(path.join(d, 'asset.json'), JSON.stringify({ name: n, title, tags: ['tag-me'], marks: ['what makes the real thing recognisable'], references: [], props: {}, onGround: true, version: 1, score: null, history: [{ version: 1, by, date: new Date().toISOString().slice(0, 10), change: 'first version' }] }, null, 2) + '\n');
    fs.writeFileSync(path.join(d, 'model.tsx'), `// ${title}\nimport React from 'react';\nimport { tm, V3 } from '../../kit/core';\nimport { RBox } from '../../kit/shapes';\n\nconst K = '${n}_';\nconst Model: React.FC<{ p?: V3 }> = ({ p = [0, 0, 0] }) => {\n  const body = tm(K + 'body', null, { color: '#E2602F', rough: 0.6 });\n  return <group position={p}><RBox p={[0, 0.5, 0]} a={[1, 1, 1]} m={body} r={0.08} /></group>;\n};\nexport default Model;\n`); console.log(`started assets/${n}. Draw it in model.tsx, then: preview ${n}`); },
  better: () => { const n = known(names[0]), m = read(n), by = flag('by') ?? stop('add --by=<your GitHub name>'), change = flag('change') ?? stop('add --change="what you improved"'); m.version++; m.history.push({ version: m.version, by, date: new Date().toISOString().slice(0, 10), change }); fs.writeFileSync(path.join(A, n, 'asset.json'), JSON.stringify(m, null, 2) + '\n'); console.log(`${n} is now v${m.version}. Edit it, then: preview ${n}`); },
  preview: async () => { if ((await run({ save: true })).bad.size) process.exit(1); },
  check: async () => { const r = await run({ out: flag('out') && path.resolve(flag('out')) }), b = flag('since');
    if (b) for (const n of changed(b)) { let was; try { was = JSON.parse(git('show', `${b}:assets/${n}/asset.json`)); } catch { was = null; } const files = git('diff', '--name-only', b + '...HEAD', '--', 'assets/' + n), m = read(n), F = [];
      if (/model\.|asset\.json/.test(files)) { if (was && /model\./.test(files) && m.version !== was.version + 1) F.push(`version must go from ${was.version} to ${was.version + 1}`); if (was && JSON.stringify(m.history.slice(0, was.history.length)) !== JSON.stringify(was.history)) F.push('earlier history lines may not change'); if (!/preview\.jpg/.test(files) && /model\./.test(files)) F.push(`run "preview ${n}" so people can see the change`); }
      if (F.length) { r.bad.set(n, F); console.log(`FAIL ${n}\n` + F.map((x) => '     - ' + x).join('\n')); } }
    console.log(r.bad.size ? `\n${r.bad.size} to fix` : `\nall ${r.count} good`); if (r.bad.size) process.exit(1); },
  site: async () => { const out = path.join(ROOT, 'dist/site'); fs.rmSync(out, { recursive: true, force: true }); const r = await run({ out: path.join(out, 'assets'), glb: true }); if (r.bad.size) process.exit(1);
    const repo = process.env.GITHUB_REPOSITORY ?? 'quuanta/quuanta-assets', cat = all().map((n) => { const m = read(n); return { name: n, title: m.title, tags: m.tags, version: m.version, score: m.score, by: [...new Set(m.history.map((h) => h.by))], change: m.history.at(-1).change, code: fs.existsSync(path.join(A, n, 'model.tsx')), ...r.info.get(n), model: `assets/${n}/model.glb`, preview: `assets/${n}/preview.jpg`, sheet: `assets/${n}/sheet.jpg` }; });
    fs.writeFileSync(path.join(out, 'catalog.json'), JSON.stringify({ repo, assets: cat }, null, 1)); fs.copyFileSync(path.join(ROOT, 'stage/gallery.html'), path.join(out, 'index.html')); fs.writeFileSync(path.join(out, '.nojekyll'), '');
    const { build } = await import('esbuild'); await build({ entryPoints: [path.join(ROOT, 'stage/viewer.ts')], bundle: true, minify: true, format: 'esm', outfile: path.join(out, 'viewer.js'), logLevel: 'error' }); console.log(`dist/site is ready: ${cat.length} assets, ${(cat.reduce((a, c) => a + c.bytes, 0) / 1e6).toFixed(0)} MB`); },
};
await (C[cmd] ?? (() => stop(`no command "${cmd}". Try help`)))();
