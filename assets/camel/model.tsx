// Dromedary carrying a caravan load. It looks towards +x.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col, rnd, lerp } from '../../kit/core';
import { loft } from '../../kit/loft';
import { cloth } from '../../kit/surfaces';
import { Post, Bend, Shape, RBox, lump, Many } from '../../kit/shapes';

const K = 'camel_';
const ring = (at: V3, tall: number, wide: number, tilt = 0): V3[] => Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * Math.PI * 2, y = Math.cos(a) * tall; return [at[0] - Math.sin(tilt) * y, at[1] + Math.cos(tilt) * y, at[2] + Math.sin(a) * wide]; });
const Model: React.FC<{ p?: V3; color?: string; rug?: string; stripe?: string; load?: boolean; gold?: boolean }> = ({ p = [0, 0, 0], color = '#C99B62', rug = '#9E2F2B', stripe = '#E8C05A', load = true, gold = false }) => {
  const fur = (c: string) => tm(K + c, ct(K + 'fur', 256, 256, (g, r) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1700; i++) { g.strokeStyle = r() < 0.6 ? 'rgba(70,44,20,.17)' : 'rgba(255,255,255,.4)'; g.beginPath(); const x = r() * 256, y = r() * 256; g.moveTo(x, y); g.lineTo(x + 4, y + 11); g.stroke(); } }), { color: c, rough: 0.96, bump: 1.3 }), deep = '#' + new THREE.Color(color).multiplyScalar(0.8).getHexString(), a = fur(color), wool = fur(deep), pad = col('#5B4430', 0.8), eye = col('#1C120C', 0.15);
  const ball = useMemo(() => lump(0.05, 4, 4), []), tuft = useMemo(() => new THREE.ConeGeometry(0.017, 0.085, 6).translate(0, -0.022, 0), []);
  const body = useMemo(() => loft([ring([-0.98, 1.4, 0], 0.05, 0.04), ring([-0.94, 1.38, 0], 0.22, 0.17), ring([-0.78, 1.37, 0], 0.34, 0.26), ring([-0.45, 1.38, 0], 0.4, 0.33), ring([0, 1.36, 0], 0.43, 0.37), ring([0.4, 1.33, 0], 0.43, 0.35), ring([0.7, 1.32, 0], 0.4, 0.29), ring([0.88, 1.34, 0], 0.3, 0.2), ring([0.98, 1.36, 0], 0.1, 0.08)]), []);
  const neck = useMemo(() => loft([ring([0.72, 1.36, 0], 0.32, 0.19, -0.35), ring([0.98, 1.27, 0], 0.245, 0.155, -0.15), ring([1.2, 1.29, 0], 0.2, 0.13, 0.45), ring([1.36, 1.44, 0], 0.17, 0.115, 0.95), ring([1.44, 1.66, 0], 0.145, 0.1, 1.3), ring([1.49, 1.9, 0], 0.13, 0.095, 1.35), ring([1.53, 2.08, 0], 0.12, 0.09, 1.25)]), []);
  const face = useMemo(() => loft([ring([1.42, 2.12, 0], 0.05, 0.05), ring([1.47, 2.13, 0], 0.13, 0.105), ring([1.6, 2.13, 0], 0.145, 0.115), ring([1.74, 2.11, 0], 0.115, 0.09), ring([1.88, 2.09, 0], 0.088, 0.072), ring([1.99, 2.075, 0], 0.092, 0.08), ring([2.06, 2.06, 0], 0.07, 0.062), ring([2.09, 2.05, 0], 0.02, 0.02)]), []);
  const leg = (x: number, z: number, back: boolean, step: number) => <group key={x + '_' + z} position={[x, 0, z]}>
    <Bend at={[[0, 1.32, 0], [back ? -0.08 : 0.02, 0.98, 0], [(back ? -0.1 : 0.03) + step * 0.4, 0.68, 0]]} r={back ? 0.115 : 0.1} m={a} /><Shape g={ball} m={a} p={[(back ? -0.1 : 0.03) + step * 0.4, 0.66, 0]} s={[0.095, 0.115, 0.09]} />
    <Bend at={[[(back ? -0.1 : 0.03) + step * 0.4, 0.68, 0], [step * 0.7, 0.36, 0], [step, 0.09, 0]]} r={0.052} m={a} /><Shape g={ball} m={a} p={[step, 0.13, 0]} s={[0.066, 0.075, 0.062]} /><mesh position={[step + 0.035, 0.035, 0]} scale={[1.25, 1, 1]} material={pad} castShadow><cylinderGeometry args={[0.085, 0.115, 0.07, 20]} /></mesh></group>;
  const bag = cloth(rug, stripe, 7), under = cloth('#3C5A78', '#E9DCC0', 9), rope = col('#8C6A40', 0.9), brass = col('#D9A33A', 0.35, 0.6);
  // Open saddle bags heaped with coins and bars, for a caravan that carries gold.
  const shine = tm(K + 'gold', null, { color: '#F0B52C', rough: 0.24, metal: 0.82, env: 3 }), dull = tm(K + 'old', null, { color: '#D99A22', rough: 0.34, metal: 0.8, env: 2.6 });
  const coin = useMemo(() => new THREE.CylinderGeometry(0.036, 0.036, 0.011, 18), []), bar = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-0.055, 0); s.lineTo(0.055, 0); s.lineTo(0.037, 0.055); s.lineTo(-0.037, 0.055); return new THREE.ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2 }).translate(0, 0, -0.12); }, []);
  return <group position={p}>
    <mesh geometry={body} material={a} castShadow receiveShadow /><mesh geometry={neck} material={a} castShadow receiveShadow /><group rotation-z={0.1} position={[0.21, -0.16, 0]}><mesh geometry={face} material={a} castShadow receiveShadow /></group>
    <Shape g={ball} m={wool} p={[-0.12, 1.79, 0]} s={[0.4, 0.4, 0.24]} /><Shape g={ball} m={wool} p={[-0.14, 2.08, 0]} s={[0.2, 0.17, 0.13]} /><Shape g={ball} m={wool} p={[0.62, 1.55, 0]} s={[0.26, 0.25, 0.25]} />
    <Many n={260} g={tuft} m={wool} tint={(i) => ['#FFFFFF', '#D8C09A'][i % 2]} put={(i, o) => { const u = i / 260; o.position.set(lerp(1.02, 1.5, u ** 0.8), lerp(1.06, 1.86, u * u) - 0.02, (rnd(i) - 0.5) * 0.12); o.rotation.set(0, rnd(i) * 6, 0.2); o.scale.set(0.9, lerp(0.6, 1.1, rnd(i + 0.4)), 0.9); }} />
    {[1, -1].map((s) => <group key={s}><mesh position={[1.62, 2.18, s * 0.1]} material={eye} castShadow><sphereGeometry args={[0.03, 14, 10]} /></mesh><Bend at={[[1.57, 2.215, s * 0.1], [1.62, 2.232, s * 0.118], [1.68, 2.2, s * 0.1]]} r={0.013} m={wool} /><Shape g={ball} m={a} p={[1.46, 2.25, s * 0.1]} r={[s * 0.5, 0, 0.35]} s={[0.035, 0.075, 0.025]} />
      <mesh position={[2.045, 2.1, s * 0.045]} rotation-z={0.5} material={eye}><capsuleGeometry args={[0.007, 0.03, 4, 8]} /></mesh><Bend at={[[2.08, 2.035, s * 0.02], [2.0, 2.03, s * 0.072], [1.9, 2.045, s * 0.07]]} r={0.007} m={pad} /></group>)}
    <Bend at={[[2.0, 2.16, 0], [1.94, 2.09, 0.09], [1.93, 2.0, 0], [1.94, 2.09, -0.09]]} closed r={0.013} m={col(rug, 0.8)} /><Bend at={[[1.94, 2.1, 0.09], [1.62, 2.12, 0.125], [1.46, 2.24, 0.05], [1.46, 2.24, -0.05], [1.62, 2.12, -0.125], [1.94, 2.1, -0.09]]} r={0.012} m={col(rug, 0.8)} />
    {Array.from({ length: 6 }, (_, i) => <group key={i} position={[1.93 - i * 0.075, 2.03 - i * 0.004, 0.1]}><Post p={[0, -0.1, 0]} h={0.09} top={0.006} foot={0.022} m={col(['#D94A38', '#F2C24A', '#2E7A8C'][i % 3], 0.9)} sides={8} /></group>)}
    {leg(0.62, 0.17, false, 0.16)}{leg(0.56, -0.17, false, -0.13)}{leg(-0.68, 0.17, true, -0.14)}{leg(-0.72, -0.17, true, 0.14)}
    <Bend at={[[-0.97, 1.48, 0], [-1.05, 1.3, 0.01], [-1.04, 1.02, 0.02]]} r={0.024} m={a} /><Shape g={ball} m={wool} p={[-1.04, 0.96, 0.02]} s={[0.04, 0.12, 0.04]} />
    {load ? <group><mesh position={[-0.1, 1.37, 0]} rotation-z={Math.PI / 2} scale={[1.02, 1, 0.86]} material={under} castShadow receiveShadow><cylinderGeometry args={[0.452, 0.452, 1.04, 36, 1, true, Math.PI / 2 - 1.75, 3.5]} /></mesh>
      {[1, -1].map((s) => <group key={s} position={[-0.1, 1.3, s * 0.5]} rotation-x={s * 0.1}><RBox p={[0, 0, 0]} a={[0.92, 0.6, 0.24]} r={0.11} m={bag} />{gold ? <group><Bend at={[[-0.45, 0.29, s * 0.14], [0.45, 0.29, s * 0.14], [0.47, 0.29, s * -0.1], [-0.47, 0.29, s * -0.1]]} closed r={0.035} m={col(stripe, 0.9)} />
          <Shape g={ball} m={dull} p={[0, 0.27, s * 0.02]} s={[0.43, 0.2, 0.112]} />
          <Many n={230} g={coin} m={shine} tint={(i) => ['#FFFFFF', '#FFE9B0', '#F2D088'][i % 3]} put={(i, o) => { const u = rnd(i) * Math.PI * 2, r = Math.sqrt(rnd(i + 0.2)); o.position.set(Math.cos(u) * r * 0.42, 0.275 + 0.2 * Math.sqrt(Math.max(0, 1 - r * r)) + rnd(i + 0.5) * 0.014, s * 0.02 + Math.sin(u) * r * 0.115); o.rotation.set((rnd(i + 0.3) - 0.5) * 1.5 + Math.sin(u) * r * 0.7, rnd(i + 0.7) * 6, (rnd(i + 0.9) - 0.5) * 1.5 - Math.cos(u) * r * 0.5); }} />
          <Many n={7} g={bar} m={shine} put={(i, o) => { o.position.set(-0.3 + i * 0.1, 0.4 + [0, 0.05, 0.08, 0.06, 0.08, 0.04, 0][i], s * (0.02 + (rnd(i) - 0.5) * 0.08)); o.rotation.set((rnd(i + 0.4) - 0.5) * 0.7, rnd(i + 0.3) * 3, (rnd(i + 0.6) - 0.5) * 0.7); }} /></group> : <RBox p={[0, 0.25, 0]} a={[0.95, 0.16, 0.27]} r={0.06} m={col(stripe, 0.9)} />}{[-0.3, 0, 0.3].map((x) => <group key={x}><Bend at={[[x, 0.32, s * -0.12], [x, 0.3, s * (gold ? 0.16 : 0.13)], [x, 0, s * 0.137], [x, -0.29, s * 0.09]]} r={0.013} m={rope} /><mesh position={[x, 0.17, s * 0.145]} material={brass} castShadow><sphereGeometry args={[0.028, 12, 8]} /></mesh></group>)}
        {Array.from({ length: 13 }, (_, i) => <Post key={i} p={[-0.42 + i * 0.07, -0.41, s * 0.03]} h={0.13} top={0.008} foot={0.021} m={col(['#D94A38', '#F2C24A', '#2E7A8C'][i % 3], 0.9)} sides={8} />)}</group>)}
      <Bend at={[[0.36, 1.7, 0.3], [0.38, 1.78, 0], [0.36, 1.7, -0.3]]} r={0.03} m={rope} /><Bend at={[[-0.56, 1.7, 0.3], [-0.58, 1.8, 0], [-0.56, 1.7, -0.3]]} r={0.03} m={rope} /></group> : null}
  </group>;
};
export default Model;
