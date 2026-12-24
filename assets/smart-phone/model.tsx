// A smartphone standing upright, screen to the front. Its screen is a tank of data that drains, or the phone opens up and shows there is nothing inside.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, gm, glowTex, rnd } from '../../kit/core';
import { RBox, Post, Bend, Turned } from '../../kit/shapes';
const F = (s: number) => `900 ${s}px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif`;
const fit = (g: CanvasRenderingContext2D, t: string, x: number, y: number, big: number, w: number, c: string) => { let s = big; g.font = F(s); while (g.measureText(t).width > w && s > 10) { s -= 4; g.font = F(s); } g.fillStyle = c; g.fillText(t, x, y); };

const K = 'smart-phone_', W = 0.0725, H = 0.155, SW = 0.066, SH = 0.146;
const round = (w: number, h: number, r: number) => { const s = new THREE.Shape(), x = -w / 2; s.moveTo(x + r, 0); s.lineTo(-x - r, 0); s.quadraticCurveTo(-x, 0, -x, r); s.lineTo(-x, h - r); s.quadraticCurveTo(-x, h, -x - r, h); s.lineTo(x + r, h); s.quadraticCurveTo(x, h, x, h - r); s.lineTo(x, r); s.quadraticCurveTo(x, 0, x + r, 0); return s; };
const flat = (w: number, h: number, r: number) => { const g = new THREE.ShapeGeometry(round(w, h, r), 10), a = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < a.count; i++) uv.setXY(i, a.getX(i) / w + 0.5, a.getY(i) / h); return g; };
/** kind: 'data' is the tank, 'hollow' is a phone with its front off and nothing in it. from, to: how full, 0 to 1. at, secs: when it drains and how long that takes. end: the stamp when it is empty, '' for none. */
const Model: React.FC<{ p?: V3; kind?: 'data' | 'hollow'; from?: number; to?: number; at?: number; secs?: number; days?: string; end?: string; color?: string }> = ({ p = [0, 0, 0], kind = 'data', from = 1, to = 1, at = 0, secs = 1.4, days = '7 DAYS', end = 'EXPIRED', color = '#23303F' }) => {
  const fill = useRef<THREE.Mesh>(null), foam = useRef<THREE.Mesh>(null), dead = useRef<THREE.Group>(null), nums = useRef<THREE.Group>(null), moth = useRef<THREE.Group>(null);
  const shell = tm(K + 'shell' + color, null, { color, rough: 0.35, metal: 0.45, env: 1.6 }), rim = tm(K + 'rim', null, { color: '#9AA6B4', rough: 0.28, metal: 0.7, env: 2 });
  const G = useMemo(() => ({ body: new THREE.ExtrudeGeometry(round(W - 0.003, H - 0.003, 0.0095), { depth: 0.005, bevelEnabled: true, bevelSize: 0.0015, bevelThickness: 0.0014, bevelSegments: 5, curveSegments: 14 }).translate(0, 0.0015, -0.004), screen: flat(SW, SH, 0.007) }), []);
  const back = tm(K + 'back' + days, ct(K + 'back' + days, 900, 1990, (g) => {
    const q = g.createLinearGradient(0, 0, 0, 1990); q.addColorStop(0, '#17456B'); q.addColorStop(1, '#0B2238'); g.fillStyle = q; g.fillRect(0, 0, 900, 1990); g.textAlign = 'center'; g.textBaseline = 'middle';
    fit(g, 'DATA LEFT', 450, 235, 120, 760, '#FFFFFF'); g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.roundRect(150, 1690, 600, 170, 85); g.fill(); fit(g, days, 450, 1780, 100, 520, '#FFD23E');
    g.fillStyle = '#071827'; g.beginPath(); g.roundRect(120, 350, 660, 1260, 90); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 20; g.stroke(); g.lineWidth = 9; g.strokeStyle = 'rgba(255,255,255,.5)'; for (let i = 1; i < 10; i++) { g.beginPath(); g.moveTo(145, 350 + i * 126); g.lineTo(i % 5 ? 205 : 260, 350 + i * 126); g.stroke(); }
  }), { rough: 0.3, noBump: true, emissive: '#FFFFFF', emi: 0.55, emiMap: true });
  const water = tm(K + 'water', ct(K + 'water', 256, 512, (g, r) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#5CF0C8'); q.addColorStop(1, '#17A884'); g.fillStyle = q; g.fillRect(0, 0, 256, 512); for (let i = 0; i < 34; i++) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.beginPath(); g.arc(r() * 256, r() * 512, 3 + r() * 9, 0, 7); g.stroke(); } }), { rough: 0.25, noBump: true, emissive: '#FFFFFF', emi: 0.6, emiMap: true }), top = tm(K + 'foam', null, { color: '#D6FFF2', emissive: '#D6FFF2', emi: 0.6 });
  const levels = useMemo(() => { const a = Math.round(from * 20), b = Math.round(to * 20), out: number[] = []; for (let i = a; ; i += b < a ? -1 : 1) { out.push(i * 5); if (i === b) break; } return out; }, [from, to]);
  const num = (n: number) => tm(K + 'n' + n, ct(K + 'n' + n, 640, 280, (g) => { g.clearRect(0, 0, 640, 280); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = F(230); g.lineWidth = 34; g.strokeStyle = '#071827'; g.strokeText(n + '%', 320, 150); g.fillStyle = '#FFFFFF'; g.fillText(n + '%', 320, 150); }), { alpha: 0.35, noBump: true, emissive: '#FFFFFF', emi: 0.6, emiMap: true });
  const stamp = tm(K + 'end' + end, ct(K + 'end' + end, 900, 420, (g) => { g.clearRect(0, 0, 900, 420); g.fillStyle = '#D8301E'; g.beginPath(); g.roundRect(20, 40, 860, 340, 60); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 18; g.beginPath(); g.roundRect(48, 68, 804, 284, 42); g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, end, 450, 218, 200, 720, '#FFFFFF'); }), { alpha: 0.4, noBump: true, emissive: '#FFFFFF', emi: 0.45, emiMap: true });
  const inside = tm(K + 'inside', ct(K + 'inside', 900, 1990, (g, r) => {
    g.fillStyle = '#23506F'; g.fillRect(0, 0, 900, 1990); const q = g.createRadialGradient(450, 900, 100, 450, 1000, 1100); q.addColorStop(0, 'rgba(80,140,180,.5)'); q.addColorStop(1, 'rgba(8,24,44,.6)'); g.fillStyle = q; g.fillRect(0, 0, 900, 1990);
    g.strokeStyle = 'rgba(240,246,250,.75)'; g.lineWidth = 5; for (const [cx, cy, sx, sy, R] of [[0, 1990, 1, -1, 640], [900, 0, -1, 1, 520]] as number[][]) { for (let i = 0; i <= 5; i++) { const a = (i / 5) * 1.57; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sx * Math.cos(a) * R, cy + sy * Math.sin(a) * R); g.stroke(); } for (let k = 1; k < 6; k++) { g.beginPath(); for (let i = 0; i <= 5; i++) { const a = (i / 5) * 1.57, d = (R * k) / 6, x = cx + sx * Math.cos(a) * d, y = cy + sy * Math.sin(a) * d; if (!i) g.moveTo(x, y); else { const m = a - 0.157; g.quadraticCurveTo(cx + sx * Math.cos(m) * d * 0.9, cy + sy * Math.sin(m) * d * 0.9, x, y); } } g.stroke(); } }
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(220,226,232,${r() * 0.3})`; g.beginPath(); g.arc(r() * 900, r() * 1990, 1 + r() * 5, 0, 7); g.fill(); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.setLineDash([34, 24]); g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.beginPath(); g.roundRect(120, 560, 660, 400, 70); g.stroke(); fit(g, 'YOUR DATA', 450, 700, 120, 540, '#FFFFFF'); fit(g, 'NOT HERE', 450, 840, 120, 540, '#FFD23E');
  }), { rough: 0.9, noBump: true, emissive: '#FFFFFF', emi: 0.12, emiMap: true }), wing = tm(K + 'wing', null, { color: '#E8D8B4', rough: 0.9, side: THREE.DoubleSide }), fur = tm(K + 'fur', null, { color: '#7A5E3E', rough: 1 });
  const TH = (1220 / 1990) * SH, TY = ((1990 - 1590) / 1990) * SH, TW = (620 / 900) * SW;
  const step = (t: number) => {
    const u = Math.min(1, Math.max(0, (t - at) / secs)), e = u * u * (3 - 2 * u), v = Math.max(0.0001, from + (to - from) * e);
    if (fill.current) { fill.current.scale.y = v; fill.current.position.y = TY + (TH * v) / 2; fill.current.visible = v > 0.004; } if (foam.current) { foam.current.position.y = TY + TH * v; foam.current.rotation.z = Math.sin(t * 5) * 0.03; foam.current.visible = v > 0.01; }
    const n = Math.min(levels.length - 1, Math.round(e * (levels.length - 1))); nums.current?.children.forEach((c, i) => { c.visible = i === n; });
    if (dead.current) { const q = t - at - secs, on = to === 0 && !!end && q > 0; dead.current.visible = on; dead.current.scale.setScalar(on ? 1 + Math.max(0, 0.18 - q) * 3 : 1); }
    if (moth.current) { moth.current.position.set(Math.sin(t * 1.7) * 0.02, 0.05 + Math.sin(t * 2.6) * 0.014, 0.008); moth.current.children.forEach((c, i) => { if (i < 2) c.rotation.y = (i ? 1 : -1) * (0.35 + 0.75 * Math.abs(Math.sin(t * 15))); }); }
  };
  const S: React.FC<{ y: number; w: number; h: number; m: THREE.Material; z?: number }> = ({ y, w, h, m, z = 0.0036 }) => <mesh position={[0, y, z]} material={m}><planeGeometry args={[w, h]} /></mesh>;
  return <group position={p} userData={{ step }}>
    <mesh geometry={G.body} material={shell} castShadow receiveShadow />
    {[[0.105, 0.02], [0.082, 0.011]].map(([y, h]) => <RBox key={y} p={[W / 2 + 0.0004, y, -0.0015]} a={[0.0014, h, 0.0026]} m={rim} r={0.0005} />)}
    {kind === 'hollow' ? <>
      <mesh geometry={G.screen} position={[0, 0.0045, 0.0027]} material={inside} receiveShadow /><RBox p={[0, H - 0.003, 0.0055]} a={[W, 0.0055, 0.008]} m={shell} r={0.002} /><RBox p={[0, 0.003, 0.0055]} a={[W, 0.0055, 0.008]} m={shell} r={0.002} />{[-1, 1].map((s) => <RBox key={s} p={[s * (W / 2 - 0.002), H / 2, 0.0055]} a={[0.004, H - 0.004, 0.008]} m={shell} r={0.0016} />)}
      <group ref={moth} position={[0, 0.05, 0.008]} scale={1.8}>{[-1, 1].map((s) => <group key={s}><mesh position={[s * 0.0045, 0.001, 0]} rotation-z={s * -0.4} scale={[0.0052, 0.0038, 1]} material={wing}><circleGeometry args={[1, 20]} /></mesh></group>)}<mesh scale={[0.0011, 0.0036, 0.0011]} material={fur}><sphereGeometry args={[1, 12, 10]} /></mesh></group>
      <mesh position={[0, H - 0.0095, 0.0098]} material={tm(K + 'eye', null, { color: '#05080C', rough: 0.1, env: 2 })}><circleGeometry args={[0.0014, 20]} /></mesh>
    </> : <>
      <mesh geometry={G.screen} position={[0, 0.0045, 0.0027]} material={back} />
      <group position={[0, 0.0045, 0]}><mesh ref={fill} position={[0, TY + (TH * from) / 2, 0.0031]} scale={[1, from, 1]} material={water}><planeGeometry args={[TW, TH]} /></mesh><mesh ref={foam} position={[0, TY + TH * from, 0.0033]} material={top}><planeGeometry args={[TW, 0.0018]} /></mesh>
        <group ref={nums}>{levels.map((n, i) => <mesh key={i} visible={i === 0} position={[0, TY + TH * 0.55, 0.0038]} material={num(n)}><planeGeometry args={[0.041, 0.018]} /></mesh>)}</group>
        <group ref={dead} visible={false} position={[0, TY + TH * 0.3, 0.0045]} rotation={[0, 0, 0.12]}><mesh material={stamp}><planeGeometry args={[0.0625, 0.029]} /></mesh></group></group>
      <mesh position={[0, H - 0.0095, 0.0034]} material={tm(K + 'eye', null, { color: '#05080C', rough: 0.1, env: 2 })}><circleGeometry args={[0.0017, 20]} /></mesh>
    </>}
  </group>;
};
export default Model;
