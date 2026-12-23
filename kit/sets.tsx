// Turns a set (sets/<name>/set.json) into a scene. A set is a plain list of which asset stands where, so anyone can change it.
import React from 'react';
import * as THREE from 'three';
import { ct, lerp, rnd, tm, V3 } from './core';
import { photo } from './photos';

type Box = [x0: number, z0: number, x1: number, z1: number];
export type Item = { use: string; at?: [number, number] | V3; turn?: number; size?: number; props?: Record<string, unknown>; row?: { n: number; step: [number, number]; vary?: Record<string, unknown>[] }; scatter?: { n: number; area: Box; clear?: Box[]; size?: [number, number]; seed?: number }; touch?: boolean; keep?: boolean };
export type Ground = { kind: 'sand' | 'tar' | 'paving' | 'grass' | 'concrete' | 'water' | 'plain'; at?: [number, number]; size: [number, number]; y?: number; color?: string; soft?: boolean };
export type SetFile = { name: string; title: string; tags: string[]; inside?: boolean; sky: [string, string]; sun: { from: V3; color?: string; power?: number; soft?: number }; haze?: { color: string; near: number; far: number }; camera: { from: V3; at: V3; fov?: number }; ground: Ground[]; items: Item[] };
export type Placed = { use: string; at: V3; turn: number; size: number; props: Record<string, unknown>; touch: boolean; keep?: boolean };

/** Every single object in the set, with rows and scatters written out. */
export const expand = (set: Pick<SetFile, 'items'>): Placed[] => set.items.flatMap((it, k) => {
  const [a, b, c] = it.at ?? [0, 0], at: V3 = c === undefined ? [a, 0, b] : [a, b, c], one = { use: it.use, at, turn: it.turn ?? 0, size: it.size ?? 1, props: it.props ?? {}, touch: !!it.touch, keep: !!it.keep };
  if (it.row) return Array.from({ length: it.row.n }, (_, i) => ({ ...one, at: [at[0] + it.row!.step[0] * i, at[1], at[2] + it.row!.step[1] * i] as V3, props: { ...one.props, ...it.row!.vary?.[i % it.row!.vary.length] } }));
  if (it.scatter) { const { n, area: [x0, z0, x1, z1], clear = [], size = [0.8, 1.2], seed = k } = it.scatter, out: Placed[] = []; for (let i = 0; out.length < n && i < n * 30; i++) { const q = i * 3 + seed * 1009, x = lerp(x0, x1, rnd(q)), z = lerp(z0, z1, rnd(q + 1)); if (!clear.some(([p, r, s, t]) => x > p && x < s && z > r && z < t)) out.push({ ...one, at: [x, at[1], z], turn: rnd(q + 2) * 360, size: one.size * lerp(size[0], size[1], rnd(q + 0.5)), props: { seed: i % 5, ...one.props }, touch: true }); } return out; }
  return [one];
});

const LOOK: Record<Ground['kind'], { photo?: string; color: string; rough: number; tile: number; bump?: number }> = { sand: { color: '#D8AE78', rough: 1, tile: 6, bump: 2 }, grass: { color: '#A8A05A', rough: 1, tile: 5, bump: 2 }, tar: { photo: 'asphalt_02', color: '#A8A8A8', rough: 0.95, tile: 4, bump: 2 }, paving: { photo: 'brick_pavement_02', color: '#E8DCCE', rough: 0.9, tile: 2.4, bump: 2 }, concrete: { color: '#B9B5AC', rough: 0.92, tile: 9, bump: 1 }, water: { color: '#2A6A84', rough: 0.12, tile: 14, bump: 5 }, plain: { color: '#D8D0C0', rough: 0.9, tile: 4 } };
const drawn = (kind: string) => ct('ground_' + kind, 1024, 1024, (g, r) => {
  const wet = kind === 'water'; g.fillStyle = '#F2F2F2'; g.fillRect(0, 0, 1024, 1024);
  const spot = (x: number, y: number, a: number, b: number, t: number) => { for (const [ox, oy] of [[0, 0], [1024, 0], [-1024, 0], [0, 1024], [0, -1024]]) { g.beginPath(); g.ellipse(x + ox, y + oy, a, b, t, 0, 7); g.fill(); } };
  for (let i = 0; i < (wet ? 900 : 420); i++) { g.fillStyle = r() < 0.55 ? `rgba(70,50,30,${r() * (wet ? 0.16 : 0.055)})` : `rgba(255,255,255,${r() * 0.2})`; spot(r() * 1024, r() * 1024, lerp(20, 110, r()), lerp(wet ? 3 : 14, wet ? 9 : 60, r()), wet ? lerp(-0.12, 0.12, r()) : r() * 3); }
  if (!wet) for (let i = 0; i < 26000; i++) { g.fillStyle = r() < 0.6 ? `rgba(70,44,20,${r() * 0.24})` : 'rgba(255,255,255,0.4)'; const s = lerp(1, 3.4, r() ** 5); g.fillRect(r() * 1024, r() * 1024, s, s); }
});
const fade = () => ct('ground_fade', 256, 256, (g) => { g.fillStyle = '#000000'; g.fillRect(0, 0, 256, 256); g.filter = 'blur(16px)'; g.fillStyle = '#FFFFFF'; g.beginPath(); for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.283, d = 92 + Math.sin(a * 3) * 9 + Math.sin(a * 7 + 1) * 5; g.lineTo(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); } g.fill(); }, { srgb: false });
const Floor: React.FC<Ground & { i: number }> = ({ kind, at = [0, 0], size: [w, d], y = 0, color, soft, i }) => { const L = LOOK[kind], m = tm(`ground_${kind}${color}${w}_${d}${soft}`, L.photo ? photo(L.photo) : drawn(kind), { color: color ?? L.color, rough: L.rough, bump: L.bump, noBump: !L.bump, env: kind === 'water' ? 1.8 : 1, metal: kind === 'water' ? 0.15 : 0, rep: [w / L.tile, d / L.tile], ...(soft ? { transparent: true } : {}) }); if (soft) m.alphaMap = fade(); return <mesh position={[at[0], y + i * 0.004, at[1]]} rotation-x={-Math.PI / 2} material={m} receiveShadow userData={{ ground: true }}><planeGeometry args={[w, d]} /></mesh>; };

/** The whole scene without lights. models = { 'taxi': its component, ... } for every asset the set uses; defaults = the "props" from their asset.json. */
export const SetView: React.FC<{ set: SetFile; models: Record<string, React.FC<Record<string, unknown>>>; defaults?: Record<string, object>; t?: number }> = ({ set, models, defaults = {}, t = 0 }) => <group>
  {set.ground.map((g, i) => <Floor key={i} {...g} i={i} />)}
  {expand(set).map((o, i) => { const C = models[o.use]; if (!C) throw new Error(`the set uses "${o.use}", which is not in the library`); return <group key={i} position={o.at} rotation-y={(o.turn * Math.PI) / 180} scale={o.size} userData={{ item: o.use, touch: o.touch, keep: o.keep }}><C {...defaults[o.use]} p={[0, 0, 0]} {...o.props} t={t} cam={set.camera.from} /></group>; })}
</group>;
/** The sun, sky light, sky colour and haze that suit the set. Leave this out to light it your own way. */
export const SetLight: React.FC<{ set: SetFile; reach?: number }> = ({ set, reach = 40 }) => <>
  <hemisphereLight args={[set.sky[0], '#C8A878', set.sun.soft ?? 1.4]} /><directionalLight color={set.sun.color ?? '#FFF1D8'} intensity={set.sun.power ?? 3} position={new THREE.Vector3(...set.sun.from).normalize().multiplyScalar(reach * 2).add(new THREE.Vector3(...set.camera.at))} castShadow />
</>;
