// Airliner, A320 size
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, ct, tm, col, lerp } from '../../kit/core';
import { RBox, Post, Turned, Shape } from '../../kit/shapes';
import { loft, wing } from '../../kit/loft';

const K = 'airliner_';
// x, half height, half width, height of the middle
const BODY = [[18.85, 0.03, 0.03, 3.5], [18.7, 0.36, 0.38, 3.53], [18.3, 0.76, 0.8, 3.6], [17.6, 1.17, 1.22, 3.72], [16.6, 1.6, 1.6, 3.88], [15.2, 1.92, 1.88, 3.98], [13.5, 2.05, 1.97, 4], [10, 2.05, 1.97, 4], [0, 2.05, 1.97, 4], [-7, 2.05, 1.97, 4], [-10, 1.9, 1.86, 4.14], [-13, 1.45, 1.48, 4.5], [-16, 0.86, 0.92, 4.94], [-18.2, 0.34, 0.4, 5.26], [-18.85, 0.12, 0.14, 5.36]];
const at = (x: number) => { let i = 0; while (i < BODY.length - 2 && BODY[i + 1][0] > x) i++; const [a, b] = [BODY[i], BODY[i + 1]], u = (a[0] - x) / (a[0] - b[0]), p = BODY[Math.max(0, i - 1)], q = BODY[Math.min(BODY.length - 1, i + 2)]; return [1, 2, 3].map((k) => { const m = ((b[k] - p[k]) / (b[0] - p[0])) * (b[0] - a[0]), n = ((q[k] - a[k]) / (q[0] - a[0])) * (b[0] - a[0]); return (2 * u ** 3 - 3 * u * u + 1) * a[k] + (u ** 3 - 2 * u * u + u) * m + (3 * u * u - 2 * u ** 3) * b[k] + (u ** 3 - u * u) * n; }); };
const L = 37.7, X0 = -18.85, W = 4096, H = 1024;
const Wheel: React.FC<{ p: V3; r: number }> = ({ p, r }) => <group position={p} rotation-x={Math.PI / 2}><Turned line={[[r * 0.55, -0.17], [r * 0.9, -0.19], [r, -0.12], [r, 0.12], [r * 0.9, 0.19], [r * 0.55, 0.17]]} m={col('#17181A', 0.9)} sides={36} /><mesh material={col('#C6CACE', 0.35, 0.7)} castShadow><cylinderGeometry args={[r * 0.56, r * 0.56, 0.3, 28]} /></mesh></group>;
const Model: React.FC<{ p?: V3; color?: string; name?: string; open?: boolean; wheels?: boolean }> = ({ p = [0, 0, 0], color = '#1F4E9A', name = 'SAVANNA', open = false, wheels = true }) => {
  const hull = useMemo(() => loft(Array.from({ length: 91 }, (_, i) => { const e = i / 90, x = X0 + L * (e < 0.82 ? e * 1.02 : lerp(0.8364, 1, Math.sin(((e - 0.82) / 0.18) * 1.5708))), [h, w, y] = at(x); return Array.from({ length: 56 }, (_, k) => { const a = (k / 56) * Math.PI * 2; return [x, y + Math.cos(a) * h, Math.sin(a) * w] as V3; }); })), []);
  // the picture is laid on by real length, not by ring number
  useMemo(() => { const q = hull.attributes.position, uv = hull.attributes.uv; for (let i = 0; i < q.count; i++) uv.setX(i, (q.getX(i) - X0) / L); }, [hull]);
  const paint = tm(K + color + name + open, ct(K + color + name + open, W, H, (g) => {
    const X = (x: number) => ((x - X0) / L) * W, Y = (deg: number) => (deg / 360) * H, both = (draw: () => void) => { draw(); g.save(); g.translate(0, H); g.scale(1, -1); draw(); g.restore(); };
    g.fillStyle = '#F7F8F8'; g.fillRect(0, 0, W, H); g.fillStyle = '#C9CED2'; g.fillRect(0, Y(131), W, Y(98));
    both(() => {
      g.fillStyle = color; g.beginPath(); g.moveTo(X(-9), 0); g.bezierCurveTo(X(-11), Y(40), X(-12), Y(80), X(-17), Y(180)); g.lineTo(0, Y(180)); g.lineTo(0, 0); g.fill();
      g.strokeStyle = 'rgba(70,80,90,0.28)'; g.lineWidth = 1.5; for (let x = -15; x < 17; x += 2.65) { g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), Y(180)); g.stroke(); } g.beginPath(); g.moveTo(X(-16), Y(100)); g.lineTo(X(17), Y(100)); g.stroke();
      for (let i = 0; i < 46; i++) { const x = 12.3 - i * 0.533; if (Math.abs(x + 0.4) < 0.7) continue; g.fillStyle = x < -9.6 ? '#D8DEE6' : '#D4D8DC'; g.beginPath(); g.roundRect(X(x) - 15, Y(73), 30, Y(13), 10); g.fill(); g.fillStyle = '#1B2730'; g.beginPath(); g.roundRect(X(x) - 11, Y(74.2), 22, Y(10.6), 8); g.fill(); }
      for (const [x, w] of [[13.55, 0.84], [-12.2, 0.8]]) { g.strokeStyle = '#6A747C'; g.lineWidth = 5; g.fillStyle = open && x > 0 ? '#15191D' : 'rgba(255,255,255,0.12)'; g.beginPath(); g.roundRect(X(x - w / 2), Y(55), (w / L) * W, Y(52), 12); g.fill(); g.stroke(); }
      g.strokeStyle = '#6A747C'; g.lineWidth = 4; for (const x of [-0.9, 0.1]) { g.beginPath(); g.roundRect(X(x) - 26, Y(67), 52, Y(27), 8); g.stroke(); }
      // the cockpit: three panes a side
      g.fillStyle = '#10181E'; for (const q of [[[17.5, 3], [17.95, 3], [17.72, 33], [17.2, 29]], [[17.13, 31], [17.66, 36], [17.4, 62], [16.85, 58]], [[16.78, 33], [17.02, 32], [16.76, 58], [16.3, 57]]]) { g.beginPath(); q.forEach(([x, d], i) => (i ? g.lineTo(X(x), Y(d)) : g.moveTo(X(x), Y(d)))); g.closePath(); g.fill(); }
      g.strokeStyle = '#8A9298'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(18.35), 0); g.lineTo(X(18.35), Y(180)); g.stroke();
    });
    g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 104px "Helvetica Neue", Arial, sans-serif';
    for (const [y, turn] of [[Y(48), 0], [Y(312), Math.PI]]) { g.save(); g.translate(X(8), y); g.rotate(turn); g.scale(1.05, 1); g.fillText(name, 0, 0); g.restore(); }
  }), { rough: 0.28, metal: 0.05, env: 1.5, noBump: true });
  const metal = tm(K + 'wing', ct(K + 'wing', 512, 512, (g) => { g.fillStyle = '#C3C9CE'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(60,70,78,0.4)'; g.lineWidth = 2; for (const y of [60, 120, 392, 452]) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); } for (let x = 40; x < 512; x += 58) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } }), { rough: 0.35, metal: 0.35, env: 1.4, noBump: true }), tail = tm(K + 'tail' + color, null, { color, rough: 0.28, env: 1.5 }), chrome = col('#DDE1E4', 0.16, 0.9, 2), grey = col('#8E959B', 0.5, 0.5);
  const parts = useMemo(() => [1, -1].map((s) => ({
    s, main: wing([{ at: [6.2, 2.75, s * 0.6], long: 7.6, thick: 0.95 }, { at: [4.4, 2.95, s * 2.2], long: 6.2, thick: 0.8 }, { at: [1.45, 3.4, s * 6.6], long: 3.9, thick: 0.46 }, { at: [-3.9, 4.2, s * 16.2], long: 1.75, thick: 0.2 }]),
    tip: wing([{ at: [-3.9, 4.2, s * 16.2], long: 1.75, thick: 0.2 }, { at: [-4.35, 4.4, s * 16.85], long: 1.5, thick: 0.15, up: [0, 0.75, -0.65 * s] }, { at: [-5, 5.2, s * 17.25], long: 1.05, thick: 0.1, up: [0, 0.2, -0.98 * s] }, { at: [-5.7, 6.5, s * 17.4], long: 0.55, thick: 0.05, up: [0, 0, -s] }]),
    flat: wing([{ at: [-13.6, 5.15, s * 0.3], long: 3.6, thick: 0.4 }, { at: [-16.6, 5.75, s * 6.2], long: 1.4, thick: 0.13 }]),
  })), []), fin = useMemo(() => wing([{ at: [-9.4, 5.6, 0], long: 8.1, thick: 0.62, up: [0, 0, 1] }, { at: [-11.6, 6.7, 0], long: 5.7, thick: 0.55, up: [0, 0, 1] }, { at: [-16.35, 11.75, 0], long: 2.2, thick: 0.2, up: [0, 0, 1] }]), []);
  return <group position={p}>
    <Shape g={hull} m={paint} /><Shape g={fin} m={tail} /><mesh position={[1.6, 2.35, 0]} scale={[5.2, 0.72, 1.85]} material={col('#C9CED2', 0.4, 0.1)} castShadow><sphereGeometry args={[1, 40, 24]} /></mesh>
    {[1, -1].map((s) => <group key={s} position={[-14.6, 9.1, s * 0.2]} rotation={[s * 0.02, s > 0 ? 0 : Math.PI, 0]}><mesh material={col('#FFFFFF', 0.4)}><circleGeometry args={[0.95, 40]} /></mesh><mesh position={[0.18, 0.1, 0.01]} material={tail}><circleGeometry args={[0.72, 40]} /></mesh></group>)}
    {parts.map(({ s, main, tip, flat }) => <group key={s}><Shape g={main} m={metal} /><Shape g={tip} m={tail} /><Shape g={flat} m={metal} />
      {[4.2, 8.2, 11.2].map((z) => <mesh key={z} position={[lerp(-1.9, -4.4, (z - 4.2) / 7), lerp(2.85, 3.5, (z - 4.2) / 7), s * z]} scale={[1.25, 0.2, 0.15]} material={metal} castShadow><sphereGeometry args={[1, 20, 12]} /></mesh>)}
      <group position={[5.9, 1.72, s * 5.75]}><group rotation-z={-Math.PI / 2}><Turned line={[[0.62, -3.3], [0.86, -2.2], [1.1, -0.8], [1.18, 0.3], [1.16, 0.9]]} m={paint === metal ? metal : col('#EEF0F1', 0.28, 0.05, 1.5)} sides={48} /><Turned line={[[1.16, 0.9], [1.12, 1.12], [1.02, 1.2], [0.93, 1.1], [0.9, 0.7]]} m={chrome} sides={48} /><Turned line={[[0.9, 0.7], [0.88, 0.15], [0.02, 0.15]]} m={tm(K + 'duct', null, { color: '#2A2F34', rough: 0.6, side: THREE.DoubleSide })} sides={40} /><Turned line={[[0.28, 0.16], [0.2, 0.42], [0.02, 0.62]]} m={col('#3A4046', 0.35, 0.6)} /><Turned line={[[0.02, -4.1], [0.2, -3.7], [0.36, -3], [0.42, -2.6]]} m={col('#7A7470', 0.4, 0.8)} /></group>
        {Array.from({ length: 24 }, (_, i) => <group key={i} position={[0.24, 0, 0]} rotation-x={(i / 24) * Math.PI * 2}><mesh position={[0, 0.58, 0]} rotation-y={0.6} material={col('#9AA2A8', 0.3, 0.8, 1.6)}><boxGeometry args={[0.03, 0.62, 0.11]} /></mesh></group>)}
        <RBox p={[-0.9, 1.22, 0]} a={[3.3, 0.7, 0.2]} m={metal} r={0.09} rot={[0, 0, 0.1]} /></group>
      {wheels && <group><Post p={[-0.9, 0.6, s * 3.75]} h={2.3} top={0.13} m={grey} />{[-0.45, 0.45].map((z) => <Wheel key={z} p={[-0.9, 0.58, s * 3.75 + z]} r={0.58} />)}<RBox p={[-0.9, 1.65, s * 4]} a={[0.9, 1.3, 0.05]} m={metal} r={0.02} /></group>}</group>)}
    {wheels && <group><Post p={[11.7, 0.4, 0]} h={1.9} top={0.09} m={grey} />{[-0.26, 0.26].map((z) => <Wheel key={z} p={[11.7, 0.38, z]} r={0.38} />)}{[-0.42, 0.42].map((z) => <RBox key={z} p={[12, 1.75, z]} a={[1.5, 0.6, 0.04]} m={metal} r={0.015} />)}<RBox p={[11.86, 1.2, 0]} a={[0.1, 0.2, 0.3]} m={tm(K + 'lamp', null, { color: '#FFFFFF', emissive: '#FFF6E0', emi: 0.8 })} r={0.04} /></group>}
  </group>;
};
export default Model;
