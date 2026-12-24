// A Namibian number plate, on the back of a car or on its own. Its parts light up one by one, the town changes, the plate turns over into a new colour, and a code can be scanned.
import React, { useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, gm, glowTex } from '../../kit/core';
import { RBox } from '../../kit/shapes';

const K = 'number-plate_', W = 0.52, H = 0.11, F = (s: number) => `700 ${s}px "DIN Condensed", "DIN Alternate", "Arial Narrow", "Helvetica Neue", Arial, sans-serif`;
const INK: Record<string, [string, string]> = { yellow: ['#E3A40A', '#17130F'], blue: ['#1F5FB4', '#FFFFFF'], green: ['#1E8C5E', '#F4F6F0'], white: ['#F4F3EC', '#22529A'] };
type Part = 'n' | 'num' | 'town';
const face = (n: string, num: string, town: string, color: string, code: boolean, lit: string) => { const k = K + [n, num, town, color, code, lit].join('_'); return tm(k, ct(k, 2080, 440, (g, r) => {
  const [bg, ink] = INK[color] ?? INK.yellow, q = g.createLinearGradient(0, 0, 0, 440); g.fillStyle = bg; g.fillRect(0, 0, 2080, 440); q.addColorStop(0, 'rgba(255,255,255,.2)'); q.addColorStop(0.45, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(60,20,0,.2)'); g.fillStyle = q; g.fillRect(0, 0, 2080, 440);
  g.strokeStyle = ink; g.lineWidth = 13; g.beginPath(); g.roundRect(28, 28, 2024, 384, 34); g.stroke(); g.textBaseline = 'alphabetic';
  const right = code ? 1690 : 1990, word = (t: string, x: number, w: number, part: Part, side: CanvasTextAlign) => { let s = 500; g.font = F(s); while (g.measureText(t).width > w) { s -= 6; g.font = F(s); } g.textAlign = side; const m = g.measureText(t), mw = m.width, x0 = side === 'left' ? x : side === 'right' ? x - mw : x - mw / 2, y = 220 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    if (lit === part) { g.fillStyle = '#D8301E'; g.beginPath(); g.roundRect(x0 - 26, 46, mw + 52, 348, 40); g.fill(); }
    g.globalAlpha = lit && lit !== part ? 0.28 : 1; g.fillStyle = 'rgba(255,255,255,.4)'; g.fillText(t, x - 6, y - 7); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillText(t, x + 7, y + 8); g.fillStyle = lit === part ? '#FFFFFF' : ink; g.fillText(t, x, y); g.globalAlpha = 1; };
  word(n, 80, 360, 'n', 'left'); word(num, (300 + right - 330) / 2 + 30, right - 760, 'num', 'center'); word(town, right, 420, 'town', 'right');
  if (code) { g.fillStyle = '#FFFFFF'; g.fillRect(1735, 70, 300, 300); g.fillStyle = '#111111'; for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) { const eye = (a: number, b: number) => i >= a && i < a + 4 && j >= b && j < b + 4; if (!eye(0, 0) && !eye(9, 0) && !eye(0, 9) && r() > 0.5) g.fillRect(1748 + i * 21, 83 + j * 21, 21.5, 21.5); } for (const [a, b] of [[0, 0], [9.4, 0], [0, 9.4]]) { const x = 1748 + a * 21, y = 83 + b * 21; g.fillRect(x, y, 76, 76); g.fillStyle = '#FFFFFF'; g.fillRect(x + 13, y + 13, 50, 50); g.fillStyle = '#111111'; g.fillRect(x + 24, y + 24, 28, 28); } }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(110,74,40,${r() * 0.2})`; g.beginPath(); g.arc(r() * 2080, 440 - r() ** 2.4 * 440, 1 + r() * 5, 0, 7); g.fill(); }
}), { rough: 0.42, noBump: true, emissive: '#FFFFFF', emi: 0.18, emiMap: true }); };
/** lit: part that is lit ('n', 'num', 'town'), from the second `at`. towns: [["S", 0.8], ["WB", 1.6]] changes the town letters at those seconds. to, turnAt: the plate turns over into this colour, and with code it only gets the code when it turns. scan: the second a green light starts to read the code. on: 'car' (the back of a car, in `car` colour) or 'none'. loose: hangs from one screw and swings. */
const Model: React.FC<{ p?: V3; n?: string; num?: string; town?: string; color?: string; lit?: Part | ''; at?: number; towns?: [string, number][]; to?: string; turnAt?: number; code?: boolean; scan?: number; on?: 'car' | 'none'; car?: string; loose?: boolean }> = ({ p = [0, 0, 0], n = 'N', num = '007', town = 'W', color = 'yellow', lit = '', at = 0, towns = [], to = '', turnAt = 0.6, code = false, scan = -1, on = 'car', car = '#E4573A', loose = false }) => {
  const list = useRef<THREE.Group>(null), flip = useRef<THREE.Group>(null), beam = useRef<THREE.Group>(null);
  const all: { m: THREE.Material; t: number; hop: boolean }[] = [{ m: face(n, num, town, color, code && !to, at <= 0 ? lit : ''), t: -9, hop: false }]; if (lit && at > 0) all.push({ m: face(n, num, town, color, code && !to, lit), t: at, hop: true }); for (const [w, t] of towns) all.push({ m: face(n, num, w, color, code && !to, 'town'), t, hop: true }); if (to) all.push({ m: face(n, num, town, to, code, ''), t: turnAt + 0.16, hop: false });
  const black = tm(K + 'holder', null, { color: '#1D1C22', rough: 0.6 }), steel = tm(K + 'screw', null, { color: '#C6CAD0', rough: 0.3, metal: 0.8, env: 2 }), paint = tm(K + 'paint' + car, null, { color: car, rough: 0.34, metal: 0.12, env: 1.5 }), rub = tm(K + 'rub', null, { color: '#34323A', rough: 0.85 }), y = on === 'car' ? 0.3 : H / 2 + 0.012;
  const step = (t: number) => { let k = 0; all.forEach((a, i) => { if (t >= a.t) k = i; }); list.current?.children.forEach((c, i) => { c.visible = i === k; }); const f = flip.current; if (f) { const q = t - all[k].t, u = Math.min(1, Math.max(0, (t - turnAt) / 0.32)); f.scale.setScalar(all[k].hop && q < 0.2 ? 1 + 0.07 * Math.sin((q / 0.2) * Math.PI) : 1); f.rotation.x = to ? (u < 0.5 ? u : u - 1) * Math.PI : 0; f.rotation.z = loose ? -0.32 + Math.sin(t * 4.2) * 0.07 * Math.exp(-t * 0.35) : 0; } if (beam.current) { const q = t - scan; beam.current.visible = scan >= 0 && q > 0 && q < 1.5; beam.current.position.x = -W / 2 + W * Math.abs(((q / 0.75) % 2) - 1); } };
  return <group position={p} userData={{ step }}>
    {on === 'car' ? <group>
      <RBox p={[0, 0.34, -0.1]} a={[1.1, 0.46, 0.14]} m={paint} r={0.06} /><RBox p={[0, 0.09, -0.045]} a={[1.2, 0.18, 0.2]} m={rub} r={0.06} /><RBox p={[0, 0.3, -0.026]} a={[0.62, 0.18, 0.02]} m={rub} r={0.02} /><RBox p={[0, 0.415, -0.015]} a={[0.34, 0.03, 0.05]} m={rub} r={0.012} />
      {[-1, 1].map((s) => <group key={s}><RBox p={[s * 0.44, 0.34, -0.03]} a={[0.17, 0.23, 0.04]} m={tm(K + 'tail', null, { color: '#E8241E', emissive: '#FF2A1A', emi: 0.4, rough: 0.25 })} r={0.025} /><RBox p={[s * 0.44, 0.265, -0.022]} a={[0.15, 0.06, 0.04]} m={tm(K + 'ind', null, { color: '#FF9A2A', emissive: '#FF8A1A', emi: 0.35, rough: 0.25 })} r={0.015} /></group>)}
    </group> : null}
    <group position={[loose ? -W / 2 + 0.03 : 0, y, 0]}><group ref={flip}><group position={[loose ? W / 2 - 0.03 : 0, 0, 0]}>
      <RBox p={[0, 0, -0.004]} a={[W + 0.02, H + 0.02, 0.012]} m={black} r={0.005} />
      <group ref={list}>{all.map((a, i) => <mesh key={i} visible={i === 0} position={[0, 0, 0.0035]} material={a.m} receiveShadow><planeGeometry args={[W, H]} /></mesh>)}</group>
      {[-1, 1].map((s) => <mesh key={s} position={[s * (W / 2 - 0.018), 0, 0.005]} rotation-x={Math.PI / 2} material={steel}><cylinderGeometry args={[0.005, 0.005, 0.004, 14]} /></mesh>)}
      {scan >= 0 ? <group ref={beam} visible={false}><mesh position={[0, 0, 0.012]} material={tm(K + 'beam', null, { color: '#7CFFB0', emissive: '#4CFF90', emi: 0.9 })}><planeGeometry args={[0.005, H * 1.5]} /></mesh><mesh position={[0, 0, 0.013]} material={gm(K + 'glow', glowTex(), '#5CFF9C', 0.7)}><planeGeometry args={[0.09, H * 1.9]} /></mesh></group> : null}
    </group></group></group>
  </group>;
};
export default Model;
