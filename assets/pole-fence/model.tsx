// Homestead fence of poles
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, rnd, lerp } from '../../kit/core';
import { Bend, Many } from '../../kit/shapes';
import { bark } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3; length?: number; seed?: number }> = ({ p = [0, 0, 0], length = 6, seed = 1 }) => {
  const g = useMemo(() => new THREE.CylinderGeometry(0.034, 0.05, 1, 9).translate(0, 0.5, 0), []), n = Math.round(length * 9);
  return <group position={p}>
    <Many n={n} g={g} m={bark('#96785A')} tint={(i) => ['#FFFFFF', '#D8C4A8', '#B49C80', '#ECD8BC'][i % 4]} put={(i, o) => { const q = i + seed * 777; o.position.set((i + 0.5) * (length / n) - length / 2, 0, lerp(-0.05, 0.05, rnd(q))); o.rotation.set(lerp(-0.05, 0.05, rnd(q + 0.2)), rnd(q) * 6, lerp(-0.06, 0.06, rnd(q + 0.4))); o.scale.set(lerp(0.75, 1.3, rnd(q + 0.6)), lerp(1.15, 1.75, rnd(q + 0.8)), 1); }} />
    {[0.5, 1.02].map((y) => <Bend key={y} at={[-0.5, -0.17, 0.17, 0.5].map((u, i) => [u * length, y + (i % 2) * 0.05, 0.1] as V3)} r={0.032} m={bark('#7A6048')} />)}
  </group>;
};
export default Model;
