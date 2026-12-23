// A southern African service station: cantilever canopy with a coloured band, two pump islands, brick forecourt, shop and price tower.
// Change `brand` and `prices` for another company or country. Faces +z; about 20 m wide.
import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { photo } from '../../kit/photos';
import { RBox } from '../../kit/shapes';

// Made-up companies. Pass your own Brand object for another one.
type Brand = { name: string; logo: string; bg: string; shop: string; main: string; accent: string };
export const BRANDS: Record<string, Brand> = {
  dune: { name: 'DUNE FUEL', logo: 'DUNE', bg: '#FFF4DC', shop: 'DUNE SHOP', main: '#C8501E', accent: '#1E5A6A' },
  coast: { name: 'COAST OIL', logo: 'COAST', bg: '#FFFFFF', shop: 'COAST CAFE', main: '#0E4A8A', accent: '#E2A02F' },
};
type Price = [string, string];
// Walvis Bay pump prices from 2 Dec 2026 (New Era, 2 Dec 2026)
export const COAST: Price[] = [['UNLEADED 95', '26.08'], ['DIESEL 50', '29.46']];
const K = 'petrol-station2_', FONT = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const paint = (c: string, rough = 0.45, metal = 0) => tm(K + 'p' + c, null, { color: c, rough, metal, env: 1.4 });
const glow = (c: string, emi: number) => tm(K + 'g' + c, null, { color: c, emissive: c, emi, rough: 0.6 });
const Box: React.FC<{ p: V3; a: V3; m: THREE.Material; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const Pic: React.FC<{ p: V3; w: number; h: number; m: THREE.Material; r?: V3 }> = ({ p, w, h, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} receiveShadow><planeGeometry args={[w, h]} /></mesh>;
const text = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, c: string, max: number, align: CanvasTextAlign = 'center') => { g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = c; g.font = `900 ${size}px ${FONT}`; while (g.measureText(s).width > max && size > 10) { size -= 3; g.font = `900 ${size}px ${FONT}`; } g.fillText(s, x, y); };
const drawLogo = (g: CanvasRenderingContext2D, name: string, x: number, y: number, w: number, h: number) => text(g, name, x + w / 2, y + h / 2, h * 0.8, '#C8501E', w * 0.9);
const sign = (k: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, emi = 0.25) => tm(K + k, ct(K + k, w, h, (g) => draw(g)), { rough: 0.5, noBump: true, emissive: '#ffffff', emi, emiMap: true } as never);

export const Pump: React.FC<{ p: V3; b: Brand; grade: string }> = ({ p, b, grade }) => {
  const face = sign('pump' + b.name + grade, 512, 900, (g) => {
    g.fillStyle = '#F4F2EC'; g.fillRect(0, 0, 512, 900); g.fillStyle = b.main; g.fillRect(0, 0, 512, 150); g.fillStyle = b.bg; g.fillRect(0, 0, 512, 150); drawLogo(g, b.logo, 40, 8, 432, 134);
    g.fillStyle = '#10181A'; g.beginPath(); g.roundRect(46, 186, 420, 250, 18); g.fill(); text(g, '0.00', 440, 252, 92, '#9CFFA8', 380, 'right'); text(g, '0.00 L', 440, 366, 80, '#FFE27A', 380, 'right');
    g.fillStyle = b.accent; g.fillRect(46, 480, 420, 110); text(g, grade, 256, 537, 72, '#fff', 390); g.fillStyle = b.main; g.fillRect(0, 830, 512, 70);
  }, 0.12), dark = paint('#1B1D22', 0.5), hose = paint('#141416', 0.8);
  return <group position={p}>
    <RBox p={[0, 1.02, 0]} a={[0.82, 1.72, 0.52]} m={paint('#F4F2EC')} r={0.05} /><RBox p={[0, 1.97, 0]} a={[0.9, 0.22, 0.6]} m={paint(b.main)} r={0.05} />
    {[1, -1].map((s) => <group key={s} rotation={[0, s > 0 ? 0 : Math.PI, 0]}><Pic p={[0, 1.02, 0.264]} w={0.76} h={1.6} m={face} />
      {[-0.47, 0.47].map((x) => <group key={x} position={[x, 1.05, 0.08]}><RBox p={[0, 0, 0]} a={[0.1, 0.34, 0.16]} m={dark} r={0.03} /><mesh position={[0, -0.02, 0.1]} rotation={[0.5, 0, 0]} material={dark} castShadow><cylinderGeometry args={[0.022, 0.03, 0.26, 12]} /></mesh>
        <mesh position={[0, 0.27, 0.02]} rotation={[0, Math.PI / 2, 0]} material={hose} castShadow><torusGeometry args={[0.42, 0.018, 8, 28, Math.PI * 1.02]} /></mesh></group>)}</group>)}
  </group>;
};
// a shelf of goods, drawn once and reused: rows of packets, bottles and tins
const goods = (k: string) => ct(K + 'goods' + k, 1024, 768, (g, r) => { g.fillStyle = '#E8E4DA'; g.fillRect(0, 0, 1024, 768); const C = ['#D8382E', '#2E7AC8', '#F2B63A', '#2E9A5A', '#8A4AA8', '#F4F0E6', '#E8742A', '#1E2A4A'];
  for (let y = 0; y < 4; y++) { let x = 8; const base = y * 192 + 176; while (x < 1010) { const w = 34 + r() * 46, h = 90 + r() * 66, n = 1 + Math.floor(r() * 3), c = C[Math.floor(r() * 8)], c2 = C[Math.floor(r() * 8)]; for (let q = 0; q < n && x < 1010; q++) { g.fillStyle = c; g.beginPath(); g.roundRect(x, base - h, w - 4, h, 8); g.fill(); g.fillStyle = c2; g.fillRect(x, base - h * 0.62, w - 4, h * 0.26); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(x + 4, base - h + 6, 5, h - 12); x += w; } } g.fillStyle = '#8A8E94'; g.fillRect(0, base, 1024, 16); g.fillStyle = '#FFE14A'; for (let q = 0; q < 1024; q += 90) g.fillRect(q + 20, base + 2, 44, 12); } });
export const Shelf: React.FC<{ p: V3; w?: number; h?: number; r?: number; k?: string }> = ({ p, w = 2, h = 1.7, r = 0, k = 'a' }) => { const fr = paint('#9AA0A6', 0.4, 0.4), f = tm(K + 'goodsm' + k, goods(k), { rough: 0.6, noBump: true, emissive: '#ffffff', emi: 0.18, emiMap: true } as never);
  return <group position={p} rotation={[0, r, 0]}><Box p={[0, h / 2, 0]} a={[w, h, 0.42]} m={fr} /><Pic p={[0, h / 2 + 0.02, 0.216]} w={w - 0.08} h={h - 0.12} m={f} /><Pic p={[0, h / 2 + 0.02, -0.216]} w={w - 0.08} h={h - 0.12} m={f} r={[0, Math.PI, 0]} /></group>; };
export const Tower: React.FC<{ p?: V3; r?: number; brand?: string | Brand; prices?: Price[] }> = ({ p = [0, 0, 0], r = 0, brand = 'dune', prices = COAST }) => { const b = typeof brand === 'string' ? BRANDS[brand] : brand, main = paint(b.main, 0.35), kerb = tm(K + 'kerb', photo('concrete_pavement'), { rough: 0.9, rep: [4, 0.6], color: '#F0EEE8' });
  const tower = sign('tower' + b.name + prices.join(), 512, 1536, (g) => {
    g.fillStyle = b.main; g.fillRect(0, 0, 512, 1536); g.fillStyle = b.bg; g.fillRect(0, 0, 512, 530); drawLogo(g, b.logo, 6, 60, 500, 410);
    prices.forEach(([k, v], i) => { const y = 560 + i * 270; g.fillStyle = '#F6F4EE'; g.fillRect(36, y, 440, 230); text(g, k, 256, y + 52, 58, b.main, 410); g.fillStyle = '#12161C'; g.fillRect(56, y + 92, 400, 118); text(g, v, 256, y + 153, 104, '#FFD84A', 370); });
    g.fillStyle = b.accent; g.fillRect(36, 1130, 440, 130); text(g, b.shop, 256, 1197, 76, '#fff', 400); text(g, 'OPEN 24 HOURS', 256, 1350, 58, '#fff', 430);
  }, 0.4);
  return <group position={p} rotation={[0, r, 0]}><RBox p={[0, 0.2, 0]} a={[2.3, 0.4, 0.9]} m={kerb} r={0.06} /><RBox p={[0, 3.6, 0]} a={[2.1, 6.4, 0.42]} m={main} r={0.1} /><Pic p={[0, 3.65, 0.216]} w={2} h={6} m={tower} /><Pic p={[0, 3.65, -0.216]} w={2} h={6} m={tower} r={[0, Math.PI, 0]} /></group>; };
const PetrolStation: React.FC<{ p?: V3; brand?: string | Brand; prices?: Price[]; shop?: boolean; tower?: boolean }> = ({ p = [0, 0, 0], shop = true, tower = true, brand = 'dune', prices = COAST }) => {
  const b = typeof brand === 'string' ? BRANDS[brand] : brand;
  const white = paint('#F3F1EB'), grey = paint('#C9C9C6', 0.55), main = paint(b.main, 0.35), acc = paint(b.accent, 0.35);
  const brick = tm(K + 'brick', photo('concrete_pavement'), { rough: 0.9, rep: [10, 7], bump: 1.5, color: '#FFF4E8' }), kerb = tm(K + 'kerb', photo('concrete_pavement'), { rough: 0.9, rep: [4, 0.6], color: '#F0EEE8' }), wall = tm(K + 'wall', photo('painted_plaster_wall'), { rough: 0.9, rep: [3, 1], color: '#FFFFFF' });
  const pane = tm(K + 'pane', null, { color: '#BFE0EA', rough: 0.05, metal: 0.1, env: 3, transparent: true, opacity: 0.22 }), W = 11, D = 7.4, H = 4.5;
  const band = sign('band' + b.name, 2048, 160, (g) => { g.fillStyle = b.main; g.fillRect(0, 0, 2048, 160); g.fillStyle = b.accent; g.fillRect(0, 138, 2048, 22); g.fillStyle = b.bg; g.fillRect(60, 0, 470, 138); drawLogo(g, b.logo, 80, 6, 430, 126); }, 0.35);
  const plain = sign('side' + b.name, 512, 160, (g) => { g.fillStyle = b.main; g.fillRect(0, 0, 512, 160); g.fillStyle = b.accent; g.fillRect(0, 138, 512, 22); }, 0.35);
  const front = sign('shop' + b.shop, 2048, 220, (g) => { g.fillStyle = b.main; g.fillRect(0, 0, 2048, 220); text(g, b.shop, 1024, 114, 150, '#fff', 1500); }, 0.4);
  return <group position={p}>
    <Box p={[0, 0.03, 0]} a={[21, 0.06, 15]} m={brick} />
    <group position={[-0.5, 0, 2.4]}>
      <RBox p={[0, H + 0.36, 0]} a={[W, 0.72, D]} m={white} r={0.05} /><Box p={[0, H - 0.02, 0]} a={[W - 0.5, 0.05, D - 0.5]} m={grey} />
      <Pic p={[0, H + 0.36, D / 2 + 0.012]} w={W} h={0.74} m={band} /><Pic p={[0, H + 0.36, -D / 2 - 0.012]} w={W} h={0.74} m={band} r={[0, Math.PI, 0]} />
      {[1, -1].map((s) => <Pic key={s} p={[(s * W) / 2 + s * 0.012, H + 0.36, 0]} w={D} h={0.74} m={plain} r={[0, (s * Math.PI) / 2, 0]} />)}
      {[-3.6, -1.2, 1.2, 3.6].flatMap((x) => [-1.9, 1.9].map((z) => <Box key={x + '_' + z} p={[x, H - 0.06, z]} a={[0.9, 0.04, 0.5]} m={glow('#FFF6E0', 1.4)} />))}
      {[-3, 3].map((x) => <group key={x} position={[x, 0, 0]}>
        <Box p={[0, 0.14, 0]} a={[1.25, 0.17, 5]} m={kerb} /><RBox p={[0, H / 2 + 0.1, 0]} a={[0.42, H, 0.42]} m={white} r={0.06} /><RBox p={[0, 0.85, 0]} a={[0.46, 1.1, 0.46]} m={main} r={0.05} />
        <group position={[0, 0.2, 0]}>{[-1.35, 1.35].map((z, i) => <group key={z} position={[0, 0, z]} rotation={[0, Math.PI / 2, 0]}><Pump p={[0, 0, 0]} b={b} grade={i ? 'DIESEL' : 'PETROL 95'} /></group>)}</group>
        {[-2.75, 2.75].map((z) => <group key={z} position={[0, 0.06, z]}>{[0, 1, 2, 3].map((k) => <mesh key={k} position={[0, 0.12 + k * 0.22, 0]} material={paint(k % 2 ? '#1B1D22' : '#F2C21E', 0.6)} castShadow><cylinderGeometry args={[0.1, 0.1, 0.22, 20]} /></mesh>)}</group>)}
        <RBox p={[0.36, 0.52, 0.25]} a={[0.32, 0.6, 0.32]} m={acc} r={0.05} />
      </group>)}
    </group>
    {shop && <group position={[0, 0.06, -5.3]}>
      <Box p={[0, 1.75, -2.1]} a={[13, 3.5, 0.2]} m={wall} />{[-6.4, 6.4].map((x) => <Box key={'w' + x} p={[x, 1.75, -0.4]} a={[0.2, 3.5, 3.6]} m={wall} />)}<Box p={[0, 0.03, -0.4]} a={[12.8, 0.06, 3.5]} m={paint('#D8D4CC', 0.25)} /><Box p={[0, 2.62, -0.4]} a={[12.6, 0.05, 3.4]} m={glow('#FFF4DC', 0.9)} />
      {[-4.8, -2.5, -0.2].map((x, i) => <Shelf key={x} p={[x, 0.06, -0.7]} w={2} k={'ab'[i % 2]} />)}<Shelf p={[-2, 0.06, -1.85]} w={8.4} h={2.2} k="c" /><RBox p={[4, 0.56, -0.5]} a={[2.8, 1, 0.7]} m={main} r={0.05} /><RBox p={[4.8, 1.3, -0.5]} a={[0.7, 0.5, 0.5]} m={glow('#FFC870', 0.8)} r={0.04} /><Box p={[0, 3.62, -0.4]} a={[13.3, 0.26, 3.9]} m={grey} /><Box p={[0, 3.05, 1.72]} a={[13.05, 0.9, 0.66]} m={main} /><Pic p={[0, 3.05, 2.06]} w={8.3} h={0.89} m={front} />
      {[-5, -3, -1, 1, 3, 5].map((x) => <group key={x}><Box p={[x, 1.25, 1.41]} a={[1.84, 2.4, 0.03]} m={pane} /><Box p={[x + 1, 1.25, 1.43]} a={[0.1, 2.5, 0.1]} m={white} /></group>)}<Box p={[-6, 1.25, 1.43]} a={[0.1, 2.5, 0.1]} m={white} /><Box p={[0, 0.06, 1.9]} a={[12.4, 0.12, 0.9]} m={kerb} />
      {[[-4.6, '#E03A2E'], [-3.9, '#2A7A3A'], [4.2, '#E8A020']].map(([x, c]) => <RBox key={x} p={[x as number, 0.72, 1.85]} a={[0.6, 1.2, 0.5]} m={paint(c as string)} r={0.05} />)}
    </group>}
    {tower && <Tower p={[8.4, 0.06, 5.2]} brand={b} prices={prices} />}
  </group>;
};
export default PetrolStation;
