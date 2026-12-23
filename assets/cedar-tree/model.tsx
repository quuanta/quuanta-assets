import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, col, rnd, lerp, tm } from '../../kit/core';
import { Post, Many } from '../../kit/shapes';
import { bark } from '../../kit/surfaces';

// A tall Japanese cedar: a straight red-brown trunk, bare below, with drooping sprays in a narrow cone. About 11 m.
const K = 'cedar_';
const Model: React.FC<{ p?: V3; seed?: number }> = ({ p = [0, 0, 0], seed = 0 }) => {
  const spray = useMemo(() => { const g = new THREE.ConeGeometry(0.5, 1.5, 7, 3); g.translate(0, 0.75, 0); const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i); a.setXYZ(i, a.getX(i) * (0.8 + rnd(i) * 0.5), y, a.getZ(i) * 0.55 - y * y * 0.16); } g.computeVertexNormals(); return g; }, []), leaf = tm(K + 'leaf', null, { color: '#FFFFFF', rough: 1 });
  return <group position={p}><Post p={[0, 0, 0]} h={10} top={0.06} foot={0.3} m={bark('#7A5038')} sides={14} />
    <Many n={150} g={spray} m={leaf} tint={(i) => ['#3E6A3A', '#4A7A42', '#345C36', '#58864A'][Math.floor(rnd(i + seed * 31) * 4)]} put={(i, o) => { const u = i / 150, y = lerp(3.4, 10.4, u), a = i * 2.39996 + seed, r = lerp(0.95, 0.05, u ** 1.3); o.position.set(Math.cos(a) * r * 0.45, y, Math.sin(a) * r * 0.45); o.rotation.set(0, 0, 0); o.rotateY(-a + Math.PI / 2); o.rotateX(lerp(1.75, 0.35, u) + (rnd(i + seed) - 0.5) * 0.3); const s = lerp(1.15, 0.5, u) * lerp(0.85, 1.2, rnd(i + 0.5)); o.scale.set(s, s, s); }} /></group>;
};
export default Model;
void col;
