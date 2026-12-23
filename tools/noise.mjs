// Small sound effects, made here from nothing: no files to download, nobody's rights to ask for.
import fs from 'node:fs';
import path from 'node:path';

const R = 48000, seeded = (n) => () => ((n = (n * 16807) % 2147483647) / 2147483647) * 2 - 1;
const low = (f) => { let y = 0; return (x) => (y += (1 - Math.exp((-2 * Math.PI * f) / R)) * (x - y)); };
const MAKE = {
  punch: () => { const r = seeded(7), a = low(900), b = low(2600); let ph = 0; return [0.26, (t) => { ph += (2 * Math.PI * (52 + 120 * Math.exp(-t * 34))) / R; return Math.sin(ph) * Math.exp(-t * 15) * 1.1 + a(r()) * Math.exp(-t * 42) * 2.6 + b(r()) * Math.exp(-t * 130) * 1.2; }]; },
  slap: () => { const r = seeded(11), a = low(5200), b = low(700); return [0.16, (t) => { const n = r(); return (a(n) - b(n)) * (Math.exp(-t * 60) * 1.7 + Math.exp(-Math.max(0, t - 0.012) * 90) * (t > 0.012 ? 0.7 : 0)); }]; },
  thud: () => { const r = seeded(5), a = low(320); let ph = 0; return [0.42, (t) => { ph += (2 * Math.PI * (40 + 46 * Math.exp(-t * 20))) / R; const again = t > 0.17 ? Math.exp(-(t - 0.17) * 26) * 0.4 : 0; return (Math.sin(ph) * 1.1 + a(r()) * 3.4) * (Math.exp(-t * 14) + again); }]; },
  whoosh: () => { const r = seeded(3); let y = 0, z = 0; return [0.3, (t) => { const k = Math.sin((Math.PI * t) / 0.3), f = 300 + 2600 * k * k, n = r(); y += (1 - Math.exp((-2 * Math.PI * f) / R)) * (n - y); z += (1 - Math.exp((-2 * Math.PI * f * 0.35) / R)) * (y - z); return (y - z) * k * k * 2.2; }]; },
  pop: () => { let ph = 0; return [0.11, (t) => { ph += (2 * Math.PI * (330 + 5200 * t)) / R; return Math.sin(ph) * Math.exp(-t * 34) * Math.min(1, t * 900) * 0.85; }]; },
  step: () => { const r = seeded(13), a = low(1100), b = low(180); return [0.09, (t) => { const n = r(); return (a(n) - b(n)) * Math.exp(-t * 62) * 2.1; }]; },
  bang: () => { const r = seeded(17), a = low(7000), b = low(420); let ph = 0; return [0.6, (t) => { ph += (2 * Math.PI * (44 + 150 * Math.exp(-t * 40))) / R; const n = r(); return a(n) * Math.exp(-t * 55) * 2.4 + b(n) * Math.exp(-t * 9) * 2.2 + Math.sin(ph) * Math.exp(-t * 18) * 1.1; }]; },
  boom: () => { const r = seeded(19), a = low(260), b = low(2200); let ph = 0; return [1.5, (t) => { ph += (2 * Math.PI * (30 + 60 * Math.exp(-t * 9))) / R; const n = r(); return a(n) * Math.exp(-t * 3.2) * 6 + b(n) * Math.exp(-t * 16) * 1.6 + Math.sin(ph) * Math.exp(-t * 4) * 1.2; }]; },
  click: () => { const r = seeded(23), a = low(6000), b = low(1500); return [0.09, (t) => { const n = r(), k = Math.exp(-t * 240) + (t > 0.045 ? Math.exp(-(t - 0.045) * 200) * 0.8 : 0); return (a(n) - b(n)) * k * 2; }]; },
  clang: () => [0.55, (t) => [[1180, 9], [1873, 12], [2741, 16], [3989, 22]].reduce((v, [f, d], i) => v + (Math.sin(2 * Math.PI * f * t) * Math.exp(-t * d)) / (i + 1.4), 0) * Math.min(1, t * 2000)],
  sizzle: () => { const r = seeded(29), a = low(9000), b = low(3200); return [0.5, (t) => { const n = r(); return (a(n) - b(n)) * (0.5 + 0.5 * Math.sin(t * 190) * Math.sin(t * 47)) * Math.min(1, t * 30, (0.5 - t) * 12); }]; },
  buzz: () => { const r = seeded(31), a = low(2600); let ph = 0; return [0.5, (t) => { ph += (96 + 6 * Math.sin(t * 40)) / R; return (((ph % 1) * 2 - 1) * 0.6 + a(r()) * 0.7) * Math.min(1, t * 24, (0.5 - t) * 14); }]; },
  spray: () => { const r = seeded(37), a = low(5200), b = low(900); return [0.6, (t) => { const n = r(); return (a(n) - b(n)) * Math.min(1, t * 14, (0.6 - t) * 9); }]; },
  beep: () => [0.13, (t) => Math.sin(2 * Math.PI * 1960 * t) * Math.min(1, t * 400, (0.13 - t) * 200) * 0.6],
};
export const NOISES = Object.keys(MAKE);
/** Gives the path of a sound effect, and makes it the first time. */
export const noise = (name, dir) => { const f = path.join(dir, name + '.wav'); if (fs.existsSync(f)) return f; fs.mkdirSync(dir, { recursive: true }); const [len, at] = MAKE[name](), n = Math.round(len * R), v = Array.from({ length: n }, (_, i) => at(i / R)), top = Math.max(...v.map(Math.abs)) || 1, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); v.forEach((x, i) => b.writeInt16LE(Math.round((x / top) * 0.9 * 32767 * Math.min(1, (n - i) / 200)), 44 + i * 2)); fs.writeFileSync(f, b); return f; };
