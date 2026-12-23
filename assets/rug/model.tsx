// Woven rug with a pattern
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd } from '../../kit/core';
import { Shape, Many } from '../../kit/shapes';
import { cloth } from '../../kit/surfaces';

const K = 'rug_';
const Model: React.FC<{ p?: V3; a?: string; b?: string; c?: string }> = ({ p = [0, 0, 0], a = '#B8402E', b = '#F2DDB0', c = '#22323E' }) => {
  const g = useMemo(() => { const x = new THREE.BoxGeometry(2.2, 0.014, 1.4, 60, 1, 40), p = x.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, 0.007 + Math.sin(p.getX(i) * 3 + p.getZ(i) * 2) * 0.0025); x.computeVertexNormals(); return x; }, []);
  const m = tm(K + a + b + c, ct(K + a + b + c, 1100, 700, (q, r) => { q.fillStyle = a; q.fillRect(0, 0, 1100, 700); const zig = (x: number, w: number, s: string, n = 7) => { q.strokeStyle = s; q.lineWidth = w; q.beginPath(); for (let i = 0; i <= n * 2; i++) q.lineTo(x + (i % 2 ? 34 : -34), (i * 700) / (n * 2)); q.stroke(); }; for (const x of [120, 980]) { q.fillStyle = c; q.fillRect(x - 74, 0, 148, 700); zig(x, 26, b); } for (const x of [250, 850]) zig(x, 16, b); for (let i = 0; i < 3; i++) for (const [s, k] of [[150, b], [112, c], [72, a], [34, b]] as [number, string][]) { q.fillStyle = k; q.beginPath(); const x = 370 + i * 180, y = 350; q.moveTo(x, y - s * 1.5); q.lineTo(x + s * 0.62, y); q.lineTo(x, y + s * 1.5); q.lineTo(x - s * 0.62, y); q.fill(); } for (let x = 0; x < 1100; x += 5) { q.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.1})`; q.fillRect(x, 0, 2, 700); } for (let y = 0; y < 700; y += 5) { q.fillStyle = `rgba(255,255,255,${r() * 0.09})`; q.fillRect(0, y, 1100, 2); } }), { rough: 1, bump: 1.5 });
  return <group position={p}>
    <Shape g={g} m={m} p={[0, 0.008, 0]} /><Many n={150} g={useMemo(() => new THREE.BoxGeometry(0.07, 0.004, 0.006), [])} m={cloth(b)} put={(i, o) => { const s = i % 2 ? 1 : -1; o.position.set(s * 1.13, 0.004, ((i >> 1) / 74 - 0.5) * 1.38); o.rotation.y = (rnd(i) - 0.5) * 0.35; }} />
  </group>;
};
export default Model;
