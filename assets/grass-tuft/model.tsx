// Tuft of dry grass
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, rnd, lerp, col } from '../../kit/core';
import { Many } from '../../kit/shapes';

const K = 'grass-tuft_';
const Model: React.FC<{ p?: V3; seed?: number; color?: string }> = ({ p = [0, 0, 0], seed = 1, color = '#C9AE68' }) => {
  const blade = useMemo(() => { const g = new THREE.PlaneGeometry(0.012, 1, 1, 6).translate(0, 0.5, 0), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i); a.setXYZ(i, a.getX(i) * (1.15 - y), y - y * y * 0.12, y * y * 0.42); } g.computeVertexNormals(); return g; }, []), m = tm(K + color, null, { color, rough: 0.85, side: THREE.DoubleSide });
  return <group position={p}>
    <Many n={150} g={blade} m={m} tint={(i) => ['#FFFFFF', '#E4D2A0', '#B8B478'][i % 3]} put={(i, o) => { const q = i + seed * 200, a = rnd(q) * 6.283, d = Math.sqrt(rnd(q + 0.4)) * 0.16; o.position.set(Math.sin(a) * d, 0, Math.cos(a) * d); o.rotation.set(lerp(0.02, 0.4, rnd(q + 0.6)), a, 0, 'YXZ'); o.scale.set(1.4, lerp(0.3, 0.72, rnd(q + 0.8)), 0.8); }} />
    <Many n={24} g={useMemo(() => new THREE.SphereGeometry(1, 6, 5), [])} m={col('#E6D49A', 0.9)} put={(i, o) => { const q = i + seed * 300, a = rnd(q) * 6.283; o.position.set(Math.sin(a) * 0.17, lerp(0.5, 0.66, rnd(q + 0.5)), Math.cos(a) * 0.17); o.scale.set(0.008, 0.045, 0.008); o.rotation.set(0.35, a, 0, 'YXZ'); }} />
  </group>;
};
export default Model;
