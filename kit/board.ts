// The board a presenter stands in front of: a coloured header and up to three cards.
// A card waits as a pale number, lights up when it is said, and settles when the next one comes. Soft lines, no black.
type G = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
export const BOARD_W = 1024, BOARD_H = 1000;
export type BoardIcon = 'paper' | 'two' | 'gem' | 'coin' | 'eye' | 'people' | 'door' | 'bank' | 'clock' | 'shield' | 'phone' | 'tools';
export type Board = { title?: string; small?: string; brand?: string; color?: string; rows: { ask?: string; line: string; icon?: BoardIcon; from: number }[] };
const EDGE = '#5B3A2C', OR = '#E2602F', F = 'Arial';
type TakeIcon = BoardIcon;
const box = (g: G, x: number, y: number, w: number, h: number, r: number, c: string, lw = 4) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = c; g.fill(); if (lw) { g.strokeStyle = EDGE; g.lineWidth = lw; g.stroke(); } };
const poly = (g: G, p: number[][], c?: string, lw = 4) => { g.beginPath(); p.forEach(([a, b]) => g.lineTo(a, b)); if (c) { g.closePath(); g.fillStyle = c; g.fill(); } g.strokeStyle = EDGE; g.lineWidth = lw; g.stroke(); };
const disc = (g: G, x: number, y: number, r: number, c: string, lw = 4) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); if (lw) { g.strokeStyle = EDGE; g.lineWidth = lw; g.stroke(); } };
// every icon sits in a 130 x 130 square centred on 0,0
const ICON: Record<TakeIcon, (g: G) => void> = {
  paper: (g) => { poly(g, [[-46, -60], [22, -60], [44, -38], [44, 58], [-46, 58]], '#FFFFFF'); poly(g, [[22, -60], [22, -38], [44, -38]], '#E8DCC8', 5); g.lineWidth = 6; for (const [y, w] of [[-26, 40], [-6, 62], [14, 34]]) { g.beginPath(); g.moveTo(-30, y); g.lineTo(-30 + w, y); g.stroke(); } poly(g, [[16, 44], [10, 74], [27, 62], [44, 74], [38, 44]], OR, 5); disc(g, 27, 34, 21, OR, 6); g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.beginPath(); g.moveTo(18, 34); g.lineTo(25, 41); g.lineTo(37, 27); g.stroke(); },
  two: (g) => { box(g, -60, 2, 54, 54, 6, '#FFFFFF'); box(g, 4, -58, 56, 114, 6, OR); g.fillStyle = EDGE; g.font = `900 40px ${F}`; g.textAlign = 'center'; g.fillText('1', -33, 44); g.fillStyle = '#FFFFFF'; g.font = `900 58px ${F}`; g.fillText('2', 32, 20); },
  gem: (g) => { const T = [[-36, -44], [36, -44], [62, -10], [0, 58], [-62, -10]]; poly(g, T, '#9FE3F2'); g.fillStyle = '#E2F8FC'; g.beginPath(); g.moveTo(-36, -44); g.lineTo(-18, -10); g.lineTo(-62, -10); g.fill(); g.fillStyle = '#5FC0DA'; g.beginPath(); g.moveTo(20, -10); g.lineTo(62, -10); g.lineTo(0, 58); g.fill(); poly(g, [[-62, -10], [62, -10]], undefined, 5); poly(g, [[-36, -44], [-20, -10], [0, 58], [20, -10], [36, -44]], undefined, 5); poly(g, [[-20, -10], [0, -44], [20, -10]], undefined, 5); g.beginPath(); T.forEach(([a, b]) => g.lineTo(a, b)); g.closePath(); g.lineWidth = 7; g.stroke(); },
  coin: (g) => { for (const y of [40, 20, 0]) { g.beginPath(); g.ellipse(-8, y, 48, 18, 0, 0, 7); g.fillStyle = '#F0C04A'; g.fill(); g.lineWidth = 6; g.strokeStyle = EDGE; g.stroke(); } disc(g, 14, -28, 32, '#F6CF5E'); g.fillStyle = EDGE; g.font = `900 34px ${F}`; g.textAlign = 'center'; g.fillText('$', 14, -16); },
  eye: (g) => { g.beginPath(); g.moveTo(-64, 0); g.quadraticCurveTo(0, -66, 64, 0); g.quadraticCurveTo(0, 66, -64, 0); g.closePath(); g.fillStyle = '#FFFFFF'; g.fill(); g.lineWidth = 7; g.strokeStyle = EDGE; g.stroke(); disc(g, 0, 0, 24, OR); disc(g, 0, 0, 9, EDGE, 0); disc(g, 9, -9, 5, '#FFFFFF', 0); },
  people: (g) => { for (const [x, y, c, k] of [[-32, 4, '#9A6040', '#3E8A7A'], [32, 4, '#F0C8A4', '#4A78C8'], [0, 14, '#6E4430', OR]] as [number, number, string, string][]) { g.beginPath(); g.roundRect(x - 28, y + 4, 56, 42, [22, 22, 4, 4]); g.fillStyle = k; g.fill(); g.lineWidth = 6; g.strokeStyle = EDGE; g.stroke(); disc(g, x, y - 20, 23, c, 6); } },
  door: (g) => { box(g, -44, -60, 88, 118, 4, '#8A5A38'); poly(g, [[-32, -48], [20, -36], [20, 58], [-32, 58]], OR, 6); disc(g, 8, 10, 6, '#F6CF5E', 4); },
  bank: (g) => { box(g, -56, 42, 112, 16, 3, '#E8DCC8', 6); for (const x of [-42, -10, 22]) box(g, x, -12, 20, 54, 2, '#FFFFFF', 6); poly(g, [[-62, -14], [0, -58], [62, -14]], OR); },
  clock: (g) => { disc(g, 0, 0, 56, '#FFFFFF'); g.lineWidth = 8; g.beginPath(); g.moveTo(0, -34); g.lineTo(0, 2); g.lineTo(24, 16); g.stroke(); disc(g, 0, 2, 7, OR, 0); },
  shield: (g) => { g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(28, -42, 52, -42); g.quadraticCurveTo(54, 34, 0, 60); g.quadraticCurveTo(-54, 34, -52, -42); g.quadraticCurveTo(-28, -42, 0, -60); g.closePath(); g.fillStyle = OR; g.fill(); g.lineWidth = 7; g.strokeStyle = EDGE; g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 11; g.beginPath(); g.moveTo(-22, 0); g.lineTo(-5, 18); g.lineTo(25, -18); g.stroke(); },
  phone: (g) => { box(g, -34, -62, 68, 122, 12, EDGE); box(g, -26, -48, 52, 86, 3, '#9FE3F2', 0); disc(g, 0, 49, 5, '#FFFFFF', 0); box(g, -16, -30, 32, 32, 6, OR, 5); },
  tools: (g) => { g.save(); g.rotate(-0.7); box(g, -9, -30, 18, 88, 6, '#B87A48', 6); box(g, -34, -56, 68, 28, 6, '#A9AEB8', 6); g.restore(); },
};
/** t is seconds into the shot. logo is a picture for the right of the header; without one, brand is written there. */
export const drawBoard = (g: G, b: Board, t: number, logo?: CanvasImageSource & { width: number; height: number }) => {
  const color = b.color ?? OR, INK = '#2B1C16', rows = b.rows.slice(0, 3), stage = rows.filter((r) => t >= r.from).length;
  g.lineJoin = 'round'; g.lineCap = 'round'; g.textBaseline = 'alphabetic'; g.fillStyle = '#F3E6CF'; g.fillRect(0, 0, BOARD_W, BOARD_H); g.fillStyle = color; g.fillRect(0, 0, BOARD_W, 196); g.fillStyle = 'rgba(60,20,8,.28)'; g.fillRect(0, 196, BOARD_W, 7);
  g.textAlign = 'left'; g.fillStyle = '#FFFFFF'; g.font = `900 104px ${F}`; g.fillText(b.title ?? 'Our take', 44, b.small === '' ? 134 : 116); g.fillStyle = '#FFE3D2'; g.font = `700 44px ${F}`; g.fillText(b.small ?? 'For builders', 50, 170);
  if (logo) { const w = 330, h = Math.min(120, (w * logo.height) / logo.width), k = (h * logo.width) / logo.height; g.drawImage(logo, BOARD_W - 48 - k, 98 - h / 2, k, h); } else if (b.brand) { g.textAlign = 'right'; g.fillStyle = '#FFFFFF'; g.font = `900 52px ${F}`; g.fillText(b.brand, BOARD_W - 46, 116); }
  const H = 234, gap = 22, y0 = 230, X = 34, W = BOARD_W - 68;
  rows.forEach((r, i) => { const y = y0 + i * (H + gap), on = stage > i, now = stage === i + 1, pop = on ? Math.min(1, (t - r.from) / 0.16) : 1;
    if (!on) { g.save(); g.setLineDash([20, 20]); g.strokeStyle = 'rgba(70,40,28,0.24)'; g.lineWidth = 4; g.beginPath(); g.roundRect(X, y, W, H, 26); g.stroke(); g.restore(); g.fillStyle = 'rgba(70,40,28,0.2)'; g.font = `900 120px ${F}`; g.textAlign = 'center'; g.fillText(String(i + 1), X + 112, y + 160); return; }
    g.save(); const k = 1 + 0.07 * Math.sin(pop * Math.PI); g.translate(BOARD_W / 2, y + H / 2); g.scale(k, k); g.translate(-BOARD_W / 2, -(y + H / 2)); if (now) { g.fillStyle = 'rgba(70,35,20,.35)'; g.beginPath(); g.roundRect(X + 6, y + 10, W, H, 26); g.fill(); }
    g.beginPath(); g.roundRect(X, y, W, H, 26); g.fillStyle = now ? '#FFD9A8' : '#FBF3E4'; g.fill(); g.strokeStyle = now ? '#C98A4E' : '#D8C6A6'; g.lineWidth = 4; g.stroke();
    g.save(); g.translate(X + 112, y + H / 2); const wag = now ? 0.06 * Math.sin(Math.floor((t - r.from) * 8) * 1.7) : 0; g.rotate(wag); g.scale(1.28, 1.28); ICON[r.icon ?? 'paper'](g); g.restore();
    g.textAlign = 'left'; g.fillStyle = '#7A6A5C'; g.font = `700 50px ${F}`; g.fillText(r.ask ?? '', X + 226, y + 90, W - 250); let z = 84; g.fillStyle = INK; do { g.font = `900 ${z}px ${F}`; z -= 2; } while (g.measureText(r.line).width > W - 256 && z > 44); g.fillText(r.line, X + 224, y + (r.ask ? 176 : 148)); g.restore(); });
};
export const ICONS = Object.keys(ICON);
