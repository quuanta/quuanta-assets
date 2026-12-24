// A room the desert has taken back, as at Kolmanskop: peeling blue plaster, two doorways one behind the other, a door off its hinge, and sand that pours through. The sand can rise while you watch.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct } from '../../kit/core';
import { RBox, Shape } from '../../kit/shapes';

const K = 'sand-room_', W = 5.4, H = 3.2, clamp = (x: number) => Math.max(0, Math.min(1, x));
const peeled = (paint: string, low: string) => ct(K + paint + low, 1024, 1024, (g, r) => {
  g.fillStyle = paint; g.fillRect(0, 0, 1024, 1024); g.fillStyle = low; g.fillRect(0, 600, 1024, 424); g.fillStyle = 'rgba(60,40,24,.5)'; g.fillRect(0, 594, 1024, 8);
  for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,246,224,.09)' : 'rgba(40,34,30,.07)'; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 20 + r() * 110, 14 + r() * 70, r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 26; i++) { const x = r() * 1024, y = r() * 1024, s = 7 + r() ** 2 * 74, blob = (k: number) => { g.beginPath(); for (let a = 0; a < 11; a++) { const q = (a / 11) * 6.283, d = s * k * (0.6 + 0.4 * Math.sin(a * 2.3 + i) ** 2); g.lineTo(x + Math.cos(q) * d * 1.3, y + Math.sin(q) * d); } g.closePath(); g.fill(); }; g.fillStyle = 'rgba(40,28,20,.2)'; blob(1.07); g.fillStyle = ['#D8C09A', '#C9A878', '#E2D2B2'][i % 3]; blob(1); }
  g.strokeStyle = 'rgba(50,34,24,.6)'; for (let i = 0; i < 9; i++) { g.lineWidth = 1.5 + r() * 2.5; g.beginPath(); let x = r() * 1024, y = r() * 300; g.moveTo(x, y); for (let k = 0; k < 9; k++) { x += (r() - 0.5) * 80; y += r() * 90; g.lineTo(x, y); } g.stroke(); }
});
/** from, to: how full of sand, 0 is an empty floor, 1 is today. rise: how many seconds it takes. */
const Model: React.FC<{ p?: V3; from?: number; to?: number; rise?: number; paint?: string; low?: string; inner?: string; sand?: string }> = ({ p = [0, 0, 0], from = 1, to = 1, rise = 2.5, paint = '#8FB2BC', low = '#5E8794', inner = '#C9B65E', sand = '#DFA45F' }) => {
  const dune = useRef<THREE.Mesh>(null), wood = tm(K + 'trim', ct(K + 'trim', 256, 512, (g, r) => { g.fillStyle = '#F0E6CE'; g.fillRect(0, 0, 256, 512); for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.55 ? 'rgba(150,104,60,.55)' : 'rgba(255,252,240,.6)'; g.fillRect(r() * 256, r() * 512, 2 + r() * 14, 10 + r() * 90); } }), { rough: 0.8, bump: 1.5 });
  const wallM = (a: string, b: string) => tm(K + 'w' + a + b, peeled(a, b), { rough: 0.95, bump: 1.4, rep: [1 / 4, 1 / H] });
  const wall = useMemo(() => (w: number, holes: [number, number, number, number][]) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, H); s.lineTo(-w / 2, H); for (const [x, y, a, b] of holes) { const q = new THREE.Path(); q.moveTo(x - a / 2, y); q.lineTo(x - a / 2, y + b); q.lineTo(x + a / 2, y + b); q.lineTo(x + a / 2, y); s.holes.push(q); } return new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: false }); }, []);
  const [front, back, left, right] = useMemo(() => [wall(W, [[0.35, 0.02, 1.2, 2.3]]), wall(W, [[0.1, 0.02, 1.15, 2.25], [-1.8, 1, 0.95, 1.3]]), wall(5.4, [[-1.05, 1, 1.15, 1.35]]), wall(5.4, [])], [wall]);
  const sea = useMemo(() => { const g = new THREE.PlaneGeometry(W + 0.1, 7.2, 120, 150).rotateX(-Math.PI / 2), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i) - 1.2, door = Math.exp(-(((x - 0.35) / 1.15) ** 2)), pile = 1.15 * Math.exp(-(((x + 2.5) / 1.35) ** 2) - ((z + 1.3) / 1.9) ** 2), thru = 0.98 * door * clamp((1.6 - z) / 3.1) ** 1.25, far = z < -1.9 ? 0.45 * clamp((-1.9 - z) / 1.6) * (0.6 + 0.4 * Math.sin(x * 1.2)) : 0, right2 = 0.5 * Math.exp(-(((x - 2.7) / 0.8) ** 2) - ((z - 0.2) / 1.7) ** 2); a.setXYZ(i, x, 0.03 + pile + thru + far + right2 + 0.022 * Math.sin(z * 15 + x * 3.2 + Math.sin(x * 4) * 1.4) * clamp(pile + thru + 0.25), z); } g.computeVertexNormals(); return g; }, []);
  const grain = tm(K + 's' + sand, ct(K + 'grain', 512, 512, (g, r) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { g.fillStyle = r() < 0.5 ? 'rgba(110,60,20,.13)' : 'rgba(255,255,255,.5)'; g.fillRect(r() * 512, r() * 512, 2, 2); } }), { color: sand, rough: 1, rep: [4, 5], bump: 0.6 });
  const step = (t: number) => { const u = clamp(t / rise), q = from + (to - from) * u * u * (3 - 2 * u); if (dune.current) dune.current.scale.y = Math.max(0.02, q); };
  const Frame = ({ x, z, w, h, y = 0 }: { x: number; z: number; w: number; h: number; y?: number }) => <group position={[x, y, z]}>{[-1, 1].map((s) => <RBox key={s} p={[s * (w / 2 + 0.05), h / 2 + 0.02, 0]} a={[0.15, h + 0.06, 0.32]} m={wood} r={0.012} />)}<RBox p={[0, h + 0.08, 0]} a={[w + 0.32, 0.17, 0.34]} m={wood} r={0.012} />{y > 0 && <RBox p={[0, -0.03, 0.05]} a={[w + 0.3, 0.08, 0.38]} m={wood} r={0.012} />}</group>;
  const Door = () => <group><RBox p={[0, 1.08, 0]} a={[1.04, 2.14, 0.05]} m={wood} r={0.01} />{[0.5, 1.5].map((y) => [-0.24, 0.24].map((x) => <RBox key={x + '_' + y} p={[x, y, 0.028]} a={[0.36, y > 1 ? 0.98 : 0.66, 0.02]} m={tm(K + 'panel', null, { color: '#D8C8A6', rough: 0.85 })} r={0.012} />))}<mesh position={[0.43, 1.02, 0.06]} material={tm(K + 'knob', null, { color: '#8A6A3A', rough: 0.35, metal: 0.7 })}><sphereGeometry args={[0.035, 16, 12]} /></mesh></group>;
  return <group position={p} userData={{ step }}>
    <mesh position={[0, -0.02, -1.2]} material={tm(K + 'floor', null, { color: '#8A6A4A', rough: 0.9 })} receiveShadow><boxGeometry args={[W + 0.4, 0.04, 7.4]} /></mesh>
    <Shape g={front} m={wallM(paint, low)} p={[0, 0, -1.9]} /><Shape g={back} m={wallM(inner, '#A8923E')} p={[0, 0, -4.5]} /><Shape g={left} m={wallM(paint, low)} p={[-W / 2, 0, 0.5]} r={[0, -Math.PI / 2, 0]} /><Shape g={right} m={wallM(paint, low)} p={[W / 2 + 0.22, 0, 0.5]} r={[0, -Math.PI / 2, 0]} />{[-1, 1].map((s) => <mesh key={s} position={[s * (W / 2 + 0.05), H / 2, -3.3]} material={wallM(inner, '#A8923E')} receiveShadow castShadow><boxGeometry args={[0.14, H, 2.6]} /></mesh>)}
    <Frame x={0.35} z={-1.79} w={1.2} h={2.3} /><Frame x={0.1} z={-4.39} w={1.15} h={2.25} /><Frame x={-1.8} y={1} z={-4.39} w={0.95} h={1.3} />
    <group position={[1.12, 0.3, -1.42]} rotation={[-0.08, -1.05, 0.13]}><Door /></group><group position={[0.25, 0.35, -3.4]} rotation={[-0.22, 0.35, -0.2]}><Door /></group>
    {[-2, -0.7, 0.6, 1.9].map((x, i) => <RBox key={x} p={[x, H + 0.04, -1.1]} a={[0.12, 0.16, 5.6]} m={wood} r={0.012} rot={[0, 0, i === 2 ? 0.05 : 0]} />)}
    <mesh ref={dune} geometry={sea} material={grain} scale={[1, to === from ? to || 0.02 : Math.max(0.02, from), 1]} castShadow receiveShadow />
  </group>;
};
export default Model;
