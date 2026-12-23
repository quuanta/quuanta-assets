// Boxes with soft edges. r is the edge radius in metres.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
type V3 = [number, number, number];
export const RBox: React.FC<{ p: V3; a: V3; m: THREE.Material; r?: number; rot?: V3 }> = ({ p, a, m, r = 0.03, rot = [0, 0, 0] }) => {
  const g = useMemo(() => new RoundedBoxGeometry(a[0], a[1], a[2], 4, Math.min(r, Math.min(...a) / 2.01)), [a[0], a[1], a[2], r]);
  return <mesh geometry={g} position={p} rotation={rot} material={m} castShadow receiveShadow />;
};
