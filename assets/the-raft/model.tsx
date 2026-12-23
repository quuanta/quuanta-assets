// The Raft, Walvis Bay: a restaurant of dark plank boxes on a forest of timber piles in the lagoon, reached by a jetty with a
// turquoise rail. Red canopy over a window strip, sloping green roofs, a red flag. Drawn from photos; faces +z, the jetty runs to -x.
// Pile feet are at y 0: put the water surface at about y 1.1.
import React from 'react';
import * as THREE from 'three';
import { V3, rnd } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';

const K = 'the-raft1_';
const planks = (k: string, base: string) => ct(K + 'pl' + k, 1024, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 1024, 512);
  for (let y = 0; y < 512; y += 32) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,220,180'},${0.04 + r() * 0.12})`; g.fillRect(0, y, 1024, 32); g.fillStyle = 'rgba(10,6,4,0.7)'; g.fillRect(0, y, 1024, 3);
    for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(230,210,180,${0.05 + r() * 0.12})`; g.fillRect(r() * 1024, y + 6 + r() * 20, 60 + r() * 200, 2); } g.fillStyle = 'rgba(10,6,4,0.6)'; g.fillRect(r() * 1024, y, 4, 32); }
});
const windows = () => ct(K + 'win', 1024, 192, (g, r) => { g.fillStyle = '#7A2A22'; g.fillRect(0, 0, 1024, 192); for (let i = 0; i < 8; i++) { const x = i * 128 + 9; g.fillStyle = '#16222C'; g.fillRect(x, 14, 110, 164); g.fillStyle = 'rgba(190,220,235,0.35)'; g.beginPath(); g.moveTo(x + 12 + r() * 20, 14); g.lineTo(x + 50 + r() * 20, 14); g.lineTo(x + 20, 178); g.lineTo(x, 178); g.closePath(); g.fill(); } });
const Box: React.FC<{ p: V3; a: V3; m: THREE.Material; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const Post: React.FC<{ x: number; z: number; y0?: number; h: number; m: THREE.Material; w?: number; lean?: number }> = ({ x, z, y0 = 0, h, m, w = 0.13, lean = 0 }) => <mesh position={[x, y0 + h / 2, z]} rotation={[0, 0, lean]} material={m} castShadow><cylinderGeometry args={[w * 0.85, w, h, 9]} /></mesh>;
const DECK = 3.1;
const Raft: React.FC<{ p?: V3; r?: number; s?: number; jetty?: number }> = ({ p = [0, 0, 0], r = 0, s = 1, jetty = 26 }) => {
  const pile = tm(K + 'pile', planks('pile', '#4A3A30'), { rough: 0.95, rep: [0.5, 2] }), dark = (a: number, b: number) => tm(K + 'dark' + a + b, planks('d', '#4E3A2E'), { rough: 0.9, bump: 3, rep: [a, b] }), pale = tm(K + 'pale', planks('p', '#8A7058'), { rough: 0.9, bump: 3, rep: [2, 1] });
  const red = tm(K + 'red', null, { color: '#B8322A', rough: 0.75 }), green = tm(K + 'green', planks('g', '#7E9468'), { rough: 0.8, rep: [2, 1] }), turq = tm(K + 'turq', null, { color: '#4FC4C0', rough: 0.6 }), win = tm(K + 'winm', windows(), { rough: 0.2, env: 2, noBump: true, rep: [1, 1] }), glass = tm(K + 'glass', null, { color: '#1E2E3A', rough: 0.1, metal: 0.4, env: 3 });
  const nj = Math.round(jetty / 2.4);
  return <group position={p} rotation={[0, r, 0]} scale={s}>
    {/* piles: uneven, some standing taller than the deck */}
    {Array.from({ length: 9 }, (_, i) => Array.from({ length: 5 }, (_, j) => <Post key={i + '_' + j} x={-8 + i * 2 + (rnd(i * 7 + j) - 0.5) * 0.5} z={-3.6 + j * 1.8} h={DECK} m={pile} w={0.15} lean={(rnd(i + j * 11) - 0.5) * 0.05} />))}
    {Array.from({ length: 8 }, (_, i) => <mesh key={'x' + i} position={[-7 + i * 2, 2.1, 3.7]} rotation={[0, 0, i % 2 ? 0.75 : -0.75]} material={pile} castShadow><boxGeometry args={[0.12, 2.5, 0.12]} /></mesh>)}
    <Box p={[0, DECK + 0.1, 0]} a={[17.6, 0.24, 8.6]} m={dark(5, 1)} />
    {/* the front dining room: low plank wall, window strip, red hipped canopy */}
    <Box p={[2.4, DECK + 0.7, 2]} a={[10.4, 1.0, 4]} m={dark(4, 1)} /><Box p={[2.4, DECK + 1.85, 1.98]} a={[10.2, 1.3, 3.9]} m={glass} /><mesh position={[2.4, DECK + 1.85, 4.0]} material={win}><planeGeometry args={[10.4, 1.3]} /></mesh>
    <mesh position={[7.61, DECK + 1.85, 2]} rotation={[0, Math.PI / 2, 0]} material={win}><planeGeometry args={[4, 1.3]} /></mesh>
    <Hip p={[2.4, DECK + 2.5, 2]} w={11} d={4.7} h={1.25} m={red} />
    {/* the higher boxes behind, each with its own roof slope */}
    <Box p={[4.6, DECK + 2.9, -1.9]} a={[6.4, 5.4, 4]} m={dark(3, 2)} /><Box p={[4.7, DECK + 5.72, -1.8]} a={[7.4, 0.16, 5]} m={pale} r={[0.03, 0, 0.03]} />
    <Box p={[-1.6, DECK + 2.2, -1.6]} a={[6, 4.1, 4.4]} m={dark(3, 2)} /><Box p={[-1.7, DECK + 4.55, -1.5]} a={[6.8, 0.16, 5.4]} m={green} r={[0.16, 0, 0.1]} />
    <Box p={[-6.2, DECK + 1.5, -1]} a={[3.6, 2.7, 4]} m={pale} /><Box p={[-6.2, DECK + 3.1, -0.9]} a={[4.4, 0.14, 5]} m={green} r={[0.2, 0, 0.04]} />
    {[3, 4.6, 6.2].map((x) => <Box key={x} p={[x, DECK + 4.6, 0.12]} a={[1.1, 0.9, 0.06]} m={glass} />)}{[-2.8, -0.8].map((x) => <Box key={x} p={[x, DECK + 3.3, 0.62]} a={[1.2, 0.8, 0.06]} m={glass} />)}
    <Box p={[-6.2, DECK + 1.5, 1.03]} a={[1.1, 2, 0.06]} m={glass} />
    <Box p={[8.5, DECK + 2.6, -1.9]} a={[1.5, 0.1, 3.4]} m={dark(1, 1)} />{[-3.4, -1.9, -0.4].map((z) => <Post key={z} x={9.15} z={z} y0={DECK + 2.6} h={0.9} m={pile} w={0.05} />)}<Box p={[9.15, DECK + 3.5, -1.9]} a={[0.07, 0.07, 3.4]} m={pile} />
    {[[-7.9, 3.9, 3.4], [-5.2, 4, 2.6], [-3.3, 4.1, 5.2], [-3.4, -0.2, 6.3], [0.6, 1.2, 7], [1.4, -4, 7.2], [7.9, 4, 3], [8.1, -0.2, 6.2]].map(([x, z, h], i) => <Post key={'t' + i} x={x} z={z} y0={DECK - 0.6} h={h} m={pile} w={0.12} />)}
    <Post x={0.3} z={0.9} y0={DECK + 4} h={4.4} m={pale} w={0.05} /><mesh position={[-0.35, DECK + 8.05, 0.9]} rotation={[0, 0, Math.PI / 2]} material={red} castShadow><coneGeometry args={[0.3, 1.2, 3]} /></mesh>
    {/* the jetty */}
    <Box p={[-8.8 - jetty / 2, DECK, 1.6]} a={[jetty, 0.16, 1.7]} m={dark(8, 0.5)} />
    {[0.8, 2.4].map((z) => <group key={z}><Box p={[-8.8 - jetty / 2, DECK + 0.95, z]} a={[jetty, 0.09, 0.07]} m={turq} /><Box p={[-8.8 - jetty / 2, DECK + 0.55, z]} a={[jetty, 0.06, 0.05]} m={turq} /></group>)}
    {Array.from({ length: nj + 1 }, (_, i) => [0.75, 2.45].map((z) => <Post key={i + '_' + z} x={-8.8 - i * 2.4} z={z} h={DECK + 1 + 1.7 * rnd(i * 5 + z * 3)} m={pile} w={0.11} lean={(rnd(i * 3 + z) - 0.5) * 0.06} />))}
  </group>;
};
const Hip: React.FC<{ p: V3; w: number; d: number; h: number; m: THREE.Material }> = ({ p, w, d, h, m }) => { const g = React.useMemo(() => { const W = w / 2, D = d / 2, R = W - D * 0.9, v = { a: [-W, 0, D], b: [W, 0, D], c: [W, 0, -D], e: [-W, 0, -D], r: [-R, h, 0], s: [R, h, 0] } as Record<string, number[]>, f = ['a', 'b', 's', 'a', 's', 'r', 'b', 'c', 's', 'c', 'e', 'r', 'c', 'r', 's', 'e', 'a', 'r']; const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(f.flatMap((k) => v[k]), 3)); b.computeVertexNormals(); return b; }, [w, d, h]); return <mesh geometry={g} position={p} material={m} castShadow receiveShadow />; };
export default Raft;
