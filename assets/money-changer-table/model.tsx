// A money changer's table: gold coins and bars, folded cloth to trade, and a hand balance on a stand.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, col, rnd } from '../../kit/core';
import { wood, cloth } from '../../kit/surfaces';
import { RBox, Bend, Many, Shape, Post, lump } from '../../kit/shapes';

const K = 'money-changer-table_';
/** full: how much gold lies on it, from 0 to 1. bolts: folded cloth on the left. tilt: which way the balance leans, -1 to 1. tip: lean to this instead, at the second given in at. */
const Model: React.FC<{ p?: V3; full?: number; bolts?: number; tilt?: number; tip?: number; at?: number; cover?: string; stripe?: string }> = ({ p = [0, 0, 0], full = 1, bolts = 2, tilt = 0.6, tip, at = 0.5, cover = '#7E2A34', stripe = '#E3B85A' }) => {
  const w = wood('#7A4E2C', 0.75), dark = wood('#4E3019', 0.8), rug = cloth(cover, stripe, 8), brass = tm(K + 'brass', null, { color: '#C8963A', rough: 0.34, metal: 0.8, env: 2.4 }), gold = tm(K + 'gold', null, { color: '#F0B52C', rough: 0.24, metal: 0.82, env: 3 }), old = tm(K + 'old', null, { color: '#D99A22', rough: 0.34, metal: 0.8, env: 2.6 });
  const coin = useMemo(() => new THREE.CylinderGeometry(0.034, 0.034, 0.01, 18), []), heap = useMemo(() => lump(0.1, 9, 4), []), pan = useMemo(() => new THREE.SphereGeometry(0.13, 24, 10, 0, Math.PI * 2, Math.PI * 0.68, Math.PI * 0.32).translate(0, 0.07, 0), []);
  const bar = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-0.05, 0); s.lineTo(0.05, 0); s.lineTo(0.034, 0.05); s.lineTo(-0.034, 0.05); return new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2 }).translate(0, 0, -0.11); }, []);
  const top = 0.74, lean = tilt * 0.22, h = 0.17 * full, r = 0.12 + 0.18 * full, X = 0.36, arm = 0.23;
  const beam = useRef<THREE.Group>(null), pans = useRef<THREE.Group>(null);
  const step = (t: number) => { if (tip === undefined || !beam.current || !pans.current) return; const u = Math.max(0, t - at), q = u <= 0 ? 0 : 1 - Math.exp(-u * 4.5) * Math.cos(u * 9), l = (tilt + (tip - tilt) * q) * 0.22; beam.current.rotation.z = l; pans.current.children.forEach((o, i) => { const k = i ? 1 : -1; o.position.set(Math.cos(l) * arm * k, 0.57 + Math.sin(l) * arm * k, 0.02); }); };
  return <group position={p} userData={{ step }}>
    {[-0.6, 0.6].flatMap((x) => [-0.27, 0.27].map((z) => <RBox key={x + '_' + z} p={[x, 0.34, z]} a={[0.075, 0.68, 0.075]} r={0.012} m={dark} />))}
    {[-0.27, 0.27].map((z) => <RBox key={z} p={[0, 0.2, z]} a={[1.2, 0.05, 0.04]} r={0.01} m={dark} />)}<RBox p={[0, 0.695, 0]} a={[1.4, 0.05, 0.72]} r={0.012} m={w} />
    <RBox p={[0, 0.726, 0]} a={[1.06, 0.016, 0.75]} r={0.006} m={rug} /><RBox p={[0, 0.6, 0.374]} a={[1.06, 0.26, 0.012]} r={0.005} m={rug} />
    {Array.from({ length: 21 }, (_, i) => <Post key={i} p={[-0.5 + i * 0.05, 0.415, 0.374]} h={0.07} top={0.005} foot={0.013} m={col(stripe, 0.9)} sides={7} />)}
    {full > 0 ? <group position={[X, top, 0.08]}><Shape g={heap} m={old} p={[0, 0, 0]} s={[r, h, r * 0.72]} />
      <Many n={Math.round(20 + 260 * full)} g={coin} m={gold} tint={(i) => ['#FFFFFF', '#FFE9B0', '#F2D088'][i % 3]} put={(i, o) => { const u = rnd(i) * Math.PI * 2, q = Math.sqrt(rnd(i + 0.2)); o.position.set(Math.cos(u) * q * r, h * Math.sqrt(Math.max(0, 1 - q * q)) + 0.006 + rnd(i + 0.5) * 0.01, Math.sin(u) * q * r * 0.72); o.rotation.set((rnd(i + 0.3) - 0.5) * 1.1 * full, rnd(i + 0.7) * 6, (rnd(i + 0.9) - 0.5) * 1.1 * full); }} /></group> : null}
    <Many n={Math.round(6 + 12 * full)} g={coin} m={gold} put={(i, o) => { o.position.set(-0.1 + rnd(i) * 0.75, top + 0.002, 0.2 + rnd(i + 0.4) * 0.13); o.rotation.set(0, rnd(i) * 6, 0); }} />
    {full > 0.5 ? <Many n={6} g={bar} m={gold} put={(i, o) => { o.position.set(-0.02 + (i % 3 === 2 && i < 3 ? 0.06 : (i % 3) * 0.12) * (i < 3 ? 1 : 0.9), top + (i < 3 ? 0 : 0.055), 0.03 + (i < 3 ? 0 : 0.01)); o.rotation.set(0, (rnd(i) - 0.5) * 0.25, 0); }} /> : null}
    {Array.from({ length: bolts }, (_, i) => <group key={i} position={[-0.47, top + 0.045 + i * 0.085, 0.06]} rotation-y={(rnd(i + 2) - 0.5) * 0.3}><RBox p={[0, 0, 0]} a={[0.36, 0.08, 0.42]} r={0.035} m={cloth(['#5B3A86', '#2E6C78', '#B5562E', '#3E6A46'][i % 4], '#E8CF94', 5)} /></group>)}
    <group position={[-0.08, top, -0.17]}><mesh position={[0, 0.02, 0]} material={brass} castShadow><cylinderGeometry args={[0.07, 0.1, 0.04, 24]} /></mesh><Post p={[0, 0.02, 0]} h={0.58} top={0.011} foot={0.017} m={brass} sides={14} /><mesh position={[0, 0.62, 0]} material={brass} castShadow><sphereGeometry args={[0.026, 16, 12]} /></mesh>
      <group ref={beam} position={[0, 0.57, 0]} rotation-z={lean}><RBox p={[0, 0, 0.02]} a={[arm * 2, 0.02, 0.016]} r={0.006} m={brass} /></group>
      <group ref={pans}>{[-1, 1].map((s) => { const x = Math.cos(lean) * arm * s, y = 0.57 + Math.sin(lean) * arm * s; return <group key={s} position={[x, y, 0.02]}>{[0, 1, 2].map((k) => { const a = (k / 3) * Math.PI * 2 + 0.5; return <Bend key={k} at={[[0, 0, 0], [Math.cos(a) * 0.055, -0.14, Math.sin(a) * 0.055], [Math.cos(a) * 0.105, -0.28, Math.sin(a) * 0.105]]} r={0.004} m={brass} />; })}<mesh geometry={pan} position={[0, -0.32, 0]} material={brass} castShadow />{s < 0 ? <Many n={14} g={coin} m={gold} put={(i, o) => { o.position.set((rnd(i) - 0.5) * 0.11, -0.34 + i * 0.004, (rnd(i + 0.4) - 0.5) * 0.11); o.rotation.set((rnd(i + 0.1) - 0.5) * 0.5, 0, (rnd(i + 0.2) - 0.5) * 0.5); }} /> : <mesh position={[0, -0.335, 0]} material={dark} castShadow><cylinderGeometry args={[0.035, 0.045, 0.06, 18]} /></mesh>}</group>; })}</group></group>
  </group>;
};
export default Model;
