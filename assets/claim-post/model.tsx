// A claim post: a rough stake with a painted board that says whose ground this is. It is driven into the sand with three blows.
import React, { useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd } from '../../kit/core';
import { RBox, Post, Bend } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'claim-post_';
/** at: the second when it goes into the ground. Leave it out for a post that already stands. */
const Model: React.FC<{ p?: V3; title?: string; name?: string; small?: string; at?: number; rope?: boolean; ground?: string }> = ({ p = [0, 0, 0], title = 'CLAIM', name = 'A. STAUCH', small = 'NO. 1', at = -1, rope = false, ground = '#D9A468' }) => {
  const post = useRef<THREE.Group>(null), oak = wood('#8A623C', 0.85), key = K + title + name + small, F = (s: number) => `900 ${s}px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif`;
  const face = tm(key, ct(key, 1024, 640, (g, r) => {
    g.fillStyle = '#EFE0BC'; g.fillRect(0, 0, 1024, 640); for (let y = 0; y < 640; y += 160) { g.fillStyle = `rgba(110,70,30,${0.05 + r() * 0.08})`; g.fillRect(0, y, 1024, 160); g.fillStyle = 'rgba(70,40,18,.55)'; g.fillRect(0, y - 3, 1024, 6); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; const put = (t: string, y: number, big: number, c: string) => { let s = big; do { s -= 4; g.font = F(s); } while (g.measureText(t).width > 900); g.fillStyle = c; g.fillText(t, 512, y); };
    put(title, 125, 170, '#A8301E'); put(name, 335, 250, '#2A1C14'); put(small, 535, 120, '#6E4A2C');
    for (let i = 0; i < 130; i++) { g.fillStyle = r() < 0.5 ? 'rgba(239,224,188,.6)' : 'rgba(96,58,26,.16)'; g.fillRect(r() * 1024, r() * 640, 4 + r() * 70, 2 + r() * 5); }
  }), { rough: 0.85, bump: 0.5 }), sand = tm(K + 'sand' + ground, null, { color: ground, rough: 1 }), hemp = tm(K + 'rope', null, { color: '#C9A870', rough: 1 });
  const step = (t: number) => { const o = post.current; if (!o || at < 0) return; const q = t - at, blows = [0, 0.24, 0.48], deep = blows.filter((b) => q > b).length; o.visible = q > -0.25; o.position.y = q < 0 ? 0.75 + Math.max(0, -q) * 3 : [0.5, 0.25, 0][deep - 1]; const last = blows[deep - 1] ?? 0, s = Math.max(0, 1 - (q - last) / 0.18); o.rotation.z = q > 0 ? s * 0.06 * (deep % 2 ? 1 : -1) : 0; };
  return <group position={p} userData={{ step }}>
    <group ref={post}><Post p={[0, 0, 0]} h={1.95} top={0.06} foot={0.05} m={oak} sides={9} /><RBox p={[0, 1.94, 0]} a={[0.17, 0.05, 0.17]} m={wood('#6E4A2C', 0.8)} r={0.02} />
      <group position={[0, 1.42, 0.075]} rotation={[0, 0, -0.035]}><RBox p={[0, 0, 0]} a={[1.12, 0.72, 0.045]} m={oak} r={0.014} /><mesh position={[0, 0, 0.0235]} material={face} receiveShadow><planeGeometry args={[1.08, 0.68]} /></mesh>{[[0, 0.27], [0, -0.27]].map(([x, y]) => <mesh key={y} position={[x, y, 0.03]} material={tm(K + 'nail', null, { color: '#4A4640', rough: 0.4, metal: 0.8 })}><sphereGeometry args={[0.014, 10, 8]} /></mesh>)}</group></group>
    <mesh position={[0, 0.005, 0]} scale={[0.34, 0.07, 0.34]} material={sand} castShadow receiveShadow><sphereGeometry args={[1, 24, 10, 0, 6.3, 0, 1.57]} /></mesh>{Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[Math.cos(i * 2.1) * (0.24 + rnd(i) * 0.12), 0.02, Math.sin(i * 2.1) * (0.24 + rnd(i) * 0.12)]} scale={0.022 + rnd(i + 5) * 0.03} material={tm(K + 'stone', null, { color: '#A8744A', rough: 0.95 })} castShadow><dodecahedronGeometry args={[1, 0]} /></mesh>)}
    {rope && <Bend at={[[0.04, 0.95, 0], [1.3, 0.72, 0], [2.6, 0.95, 0]]} r={0.012} m={hemp} />}
  </group>;
};
export default Model;
