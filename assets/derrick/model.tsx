import React from 'react';
import * as THREE from 'three';
import { V3, lerp } from '../../kit/core';
import { tm } from '../../kit/core';

const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
type M = THREE.Material;
const Box: React.FC<{ p: V3; a: V3; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const Derrick: React.FC<{ p: V3; h: number; w: number }> = ({ p, h, w }) => {
  const m = col('#7A8492', 0.5, 0.4), n = Math.round(h / (w * 0.9)), pr = (y: number) => lerp(w / 2, w / 5, y / h);
  return <group position={p}>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => { const d = w / 2 - w / 5; return <Box key={i} p={[a * (w / 2 - d / 2), h / 2, b * (w / 2 - d / 2)]} a={[w * 0.07, h * 1.01, w * 0.07]} m={m} r={[-b * Math.atan(d / h), 0, a * Math.atan(d / h)]} />; })}
    {Array.from({ length: n }, (_, i) => { const y = (i * h) / n, r = pr(y + h / n / 2), hh = h / n; return [-1, 1].map((k) => <group key={i + '_' + k}><Box p={[0, y, k * pr(y)]} a={[pr(y) * 2, w * 0.05, w * 0.05]} m={m} /><Box p={[k * pr(y), y, 0]} a={[w * 0.05, w * 0.05, pr(y) * 2]} m={m} />
      <Box p={[0, y + hh / 2, k * r]} a={[w * 0.04, Math.hypot(hh, r * 2), w * 0.04]} m={m} r={[0, 0, (i % 2 ? 1 : -1) * Math.atan((r * 2) / hh)]} /><Box p={[k * r, y + hh / 2, 0]} a={[w * 0.04, Math.hypot(hh, r * 2), w * 0.04]} m={m} r={[(i % 2 ? 1 : -1) * Math.atan((r * 2) / hh), 0, 0]} /></group>); })}
    <Box p={[0, h + w * 0.12, 0]} a={[w * 0.6, w * 0.25, w * 0.6]} m={col('#D8402E', 0.5)} />
    <Box p={[0, h * 0.45, 0]} a={[w * 0.34, w * 0.5, w * 0.3]} m={col('#F2C24A', 0.5, 0.2)} />
  </group>;
};

export default Derrick;
