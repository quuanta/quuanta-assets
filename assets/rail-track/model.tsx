// Railway track
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, rnd, lerp, col } from '../../kit/core';
import { Shape, Many, lump } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'rail-track_';
const rail = (l: number) => { const s = new THREE.Shape(); [[-0.06, 0], [0.06, 0], [0.06, 0.012], [0.012, 0.03], [0.012, 0.09], [0.033, 0.105], [0.033, 0.135], [-0.033, 0.135], [-0.033, 0.105], [-0.012, 0.09], [-0.012, 0.03], [-0.06, 0.012]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return new THREE.ExtrudeGeometry(s, { depth: l, bevelEnabled: false }).translate(0, 0, -l / 2).rotateY(Math.PI / 2); };
const Model: React.FC<{ p?: V3; length?: number; sand?: boolean }> = ({ p = [0, 0, 0], length = 12, sand = false }) => {
  const R = useMemo(() => rail(length), [length]), S = useMemo(() => new THREE.BoxGeometry(0.22, 0.13, 1.9), []), n = Math.round(length / 0.62), stone = useMemo(() => lump(0.25, 2, 1), []), steel = tm(K + 'rail', null, { color: '#9A7E68', rough: 0.42, metal: 0.7, env: 1.4 });
  return <group position={p}>
    <Many n={n} g={S} m={wood('#6E4E38', 0.95)} tint={(i) => ['#FFFFFF', '#D8C8B8', '#B8A898'][i % 3]} put={(i, o) => { o.position.set((i + 0.5) * (length / n) - length / 2, 0.075, (rnd(i) - 0.5) * 0.05); o.rotation.y = (rnd(i + 0.5) - 0.5) * 0.05; }} />
    {[-0.535, 0.535].map((z) => <group key={z}><Shape g={R} m={steel} p={[0, 0.138, z]} /><mesh position={[0, 0.2745, z]} material={col('#D8DCE0', 0.2, 0.9, 1.8)}><boxGeometry args={[length, 0.003, 0.04]} /></mesh></group>)}
    <Many n={n * 4} g={useMemo(() => new THREE.BoxGeometry(0.06, 0.03, 0.05), [])} m={col('#5A4A40', 0.6, 0.5)} put={(i, o) => { const k = Math.floor(i / 4), z = i % 2 ? 0.535 : -0.535; o.position.set((k + 0.5) * (length / n) - length / 2, 0.152, z + (i % 4 < 2 ? 0.075 : -0.075)); }} />
    <Many n={Math.round(length * (sand ? 14 : 70))} g={stone} m={col(sand ? '#C89A68' : '#A89C90', 0.95)} tint={(i) => ['#FFFFFF', '#CFC8C0', '#A8A098', '#E8E0D4'][i % 4]} put={(i, o) => { o.position.set((rnd(i) - 0.5) * length, 0.05, (rnd(i + 0.3) - 0.5) * 2.3); o.rotation.set(i, i * 3, 0); o.scale.setScalar(lerp(0.03, 0.045, rnd(i + 0.8))); }} />
  </group>;
};
export default Model;
