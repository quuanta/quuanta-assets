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

/** The tone that covers a swear word. */
export const bleep = (long, dir) => { const f = path.join(dir, `bleep-${Math.round(long * 100)}.wav`); if (!fs.existsSync(f)) wav(f, Math.round(long * R), (t) => Math.sin(2 * Math.PI * 1000 * t) * Math.min(1, t * 300, (long - t) * 300) * 0.5); return f; };
const wav = (f, n, at) => { fs.mkdirSync(path.dirname(f), { recursive: true }); const b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, at(i / R, i))) * 32767), 44 + i * 2); fs.writeFileSync(f, b); };
// Soft music for under a voice: long warm chords, a round bass and a slow plucked line. No drums and nothing that ticks.
const MUSIC = {
  curious: { beat: 0.66, chords: [[48, 60, 64, 67, 71], [45, 57, 60, 64, 67], [41, 57, 60, 65, 69], [43, 59, 62, 65, 69]], line: [2, 3, 4, 3, 1, 3, 2, 4] },
  warm: { beat: 0.76, chords: [[41, 57, 60, 64, 67], [48, 60, 64, 67, 71], [38, 57, 60, 65, 69], [46, 58, 62, 65, 69]], line: [4, 2, 3, 1, 2, 3, 1, 2] },
  tense: { beat: 0.8, chords: [[45, 57, 60, 64, 69], [41, 57, 60, 65, 69], [38, 57, 62, 65, 69], [40, 56, 59, 64, 68]], line: [1, 4, 1, 3, 1, 4, 2, 3] },
  sad: { beat: 0.92, chords: [[45, 57, 60, 64, 71], [41, 57, 60, 64, 67], [48, 55, 60, 64, 67], [43, 55, 59, 62, 67]], line: [4, 3, 2, 1, 3, 2, 1, 2] },
};
export const MOODS = Object.keys(MUSIC);
export const song = (mood, dir) => { const f = path.join(dir, `music-${mood}.wav`); if (fs.existsSync(f)) return f; const { beat, chords, line } = MUSIC[mood], bar = beat * 4, long = bar * 8, n = Math.round(long * R), v = new Float32Array(n), hz = (m) => 440 * 2 ** ((m - 69) / 12), add = (at, len, fn) => { const a = Math.round(at * R), k = Math.round(len * R); for (let i = 0; i < k; i++) v[(a + i) % n] += fn(i / R); };
  for (let b = 0; b < 8; b++) { const c = chords[b % 4]; c.slice(1).forEach((m, i) => { for (const d of [-0.07, 0.07]) { const w = 2 * Math.PI * hz(m + d); add(b * bar, bar * 1.35, (t) => (Math.sin(w * t) + 0.28 * Math.sin(2 * w * t) + 0.08 * Math.sin(3 * w * t)) * Math.min(1, t / 0.7, (bar * 1.35 - t) / 1.1) * (0.85 + 0.15 * Math.sin(t * 1.7 + i)) * 0.032); } });
    for (const [q, g] of [[0, 1], [2.5, 0.7]]) { const w = 2 * Math.PI * hz(c[0]); add((b * 4 + q) * beat, 1.5, (t) => Math.sin(w * t) * Math.min(1, t * 40) * Math.exp(-t * 2.1) * 0.17 * g); }
    line.forEach((k, i) => { if ((b + i) % 5 === 4) return; const w = 2 * Math.PI * hz(c[k] + (b > 3 && i % 4 === 2 ? 12 : 0)); add((b * 4 + i / 2) * beat, 1.6, (t) => (Math.sin(w * t) + 0.35 * Math.sin(2 * w * t) * Math.exp(-t * 5)) * Math.min(1, t * 70) * Math.exp(-t * 3.4) * 0.05); }); }
  let y = 0; for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { y += 0.22 * (v[i] - y); if (k) v[i] = y; } let top = 0; for (const x of v) top = Math.max(top, Math.abs(x)); wav(f, n, (_, i) => (v[i] / top) * 0.7); return f; };

// What a place sounds like when nobody speaks. Twelve seconds that loop without a seam.
const AIR = {
  wind: (r, v, n) => { const a = low(260), b = low(700), c = low(90); for (let i = 0; i < n; i++) { const t = i / R, gust = 0.45 + 0.35 * Math.sin(t * 0.52) + 0.2 * Math.sin(t * 1.57 + 1), x = r(); v[i] = (a(x) * 3.2 + (b(x) - c(x)) * 1.1 * gust) * gust; } },
  street: (r, v, n) => { const a = low(120), b = low(420), c = low(1500), d = low(300); for (let i = 0; i < n; i++) { const t = i / R, car = Math.exp(-(((t % 12) - 3.4) ** 2) / 1.3) + 0.7 * Math.exp(-(((t % 12) - 8.8) ** 2) / 2.2), x = r(); v[i] = a(x) * 4 + b(x) * 0.8 + (c(x) - d(x)) * 0.9 * car; } },
  room: (r, v, n) => { const a = low(140), b = low(900); let q = 0; for (let i = 0; i < n; i++) { const x = r(); q += (2 * Math.PI * 100) / R; v[i] = a(x) * 2.6 + b(x) * 0.16 + Math.sin(q) * 0.018; } },
  night: (r, v, n) => { const a = low(200); for (let i = 0; i < n; i++) { const t = i / R, x = r(); let c = 0; for (const [f, gap, off, g] of [[4150, 1.0, 0, 0.05], [3720, 1.5, 0.4, 0.035], [4480, 0.75, 0.2, 0.022]]) { const u = (t + off) % gap; if (u < 0.34) c += Math.sin(2 * Math.PI * f * t) * g * Math.max(0, Math.sin(u * 2 * Math.PI * 27)) * Math.sin((u / 0.34) * Math.PI); } v[i] = a(x) * 1.9 + c; } },
  sea: (r, v, n) => { const a = low(500), b = low(2600), c = low(400); for (let i = 0; i < n; i++) { const t = i / R, w = Math.max(0, Math.sin((t * 2 * Math.PI) / 6)) ** 1.6, x = r(); v[i] = a(x) * (0.8 + 1.2 * w) + (b(x) - c(x)) * w * 0.8; } },
};
// birds over a breeze, and people talking somewhere near: murmuring with no words in it
AIR.park = (r, v, n) => { AIR.wind(r, v, n); const q = seeded(77); for (let i = 0; i < n; i++) v[i] *= 0.4; for (let k = 0; k < 26; k++) { const at = Math.floor(((q() + 1) / 2) * (n - R)), f = 2300 + 900 * q(), notes = 2 + Math.floor((q() + 1) * 2), g = 0.1 + 0.07 * q(); for (let m = 0; m < notes; m++) for (let i = 0; i < R * 0.085; i++) { const t = i / R; v[at + Math.floor(m * R * 0.13) + i] += Math.sin(2 * Math.PI * (f + 900 * Math.sin(t * 70 + m)) * t) * Math.sin((t / 0.085) * Math.PI) * g; } } };
AIR.crowd = (r, v, n) => { const a = low(150), q = seeded(91), T = Array.from({ length: 9 }, () => ({ f: 105 + 60 * (q() + 1), s: 3.2 + q() * 1.2, o: q() * 9, y1: 0, y2: 0, ph: 0, w: 420 + 260 * (q() + 1) })); for (let i = 0; i < n; i++) { const t = i / R; let x = a(r()) * 1.2; for (const p of T) { const talk = Math.max(0, Math.sin(t * p.s * 2 + p.o) * 0.6 + Math.sin(t * p.s * 0.31 + p.o * 2) * 0.7), F = p.w * (1 + 0.35 * Math.sin(t * p.s * 1.7 + p.o)); p.ph += (p.f * (1 + 0.08 * Math.sin(t * p.s + p.o))) / R; const saw = (p.ph % 1) * 2 - 1, c = 2 * Math.exp((-Math.PI * 130) / R) * Math.cos((2 * Math.PI * F) / R), y = saw * 0.02 + c * p.y1 - Math.exp((-2 * Math.PI * 130) / R) * p.y2; p.y2 = p.y1; p.y1 = y; x += y * talk * 0.35; } v[i] = x; } };
export const PLACES = Object.keys(AIR);
export const place = (kind, dir) => { const f = path.join(dir, `place-${kind}.wav`); if (fs.existsSync(f)) return f; const long = 12, over = 1, n = long * R, k = over * R, v = new Float32Array(n + k); AIR[kind](seeded(41), v, n + k); for (let i = 0; i < k; i++) { const u = i / k; v[i] = v[i] * Math.sin((u * Math.PI) / 2) + v[n + i] * Math.cos((u * Math.PI) / 2); } let top = 0; for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(v[i])); wav(f, n, (_, i) => (v[i] / top) * 0.7); return f; };
