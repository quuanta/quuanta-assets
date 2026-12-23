// Desert dune
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, lerp } from '../../kit/core';
import { Shape } from '../../kit/shapes';

const K = 'sand-dune_';
const Model: React.FC<{ p?: V3; w?: number; d?: number; h?: number; color?: string }> = ({ p = [0, 0, 0], w = 40, d = 26, h = 6, color = '#D99A5E' }) => {
  const g = useMemo(() => { const x = new THREE.PlaneGeometry(w, d, 90, 60).rotateX(-Math.PI / 2), a = x.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i) / (w / 2), v = a.getZ(i) / (d / 2), crest = 0.12 + 0.34 * Math.sin(u * 2.1 + 0.4), side = v < crest ? (v + 1) / (crest + 1) : (1 - v) / (1 - crest), s = Math.max(0, side), prof = v < crest ? s * s * (3 - 2 * s) * 0.4 + s * s * 0.6 : Math.min(1, s * 1.25) * s ** 0.35, ends = Math.max(0, 1 - Math.abs(u) ** 2.4); a.setY(i, h * prof * ends * (0.82 + 0.18 * Math.sin(u * 4 + 1))); } x.computeVertexNormals(); return x; }, [w, d, h]);
  const sand = tm(K + color, ct(K + 'sand', 512, 512, (c, r) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 8) { c.strokeStyle = `rgba(120,60,20,${lerp(0.05, 0.16, r())})`; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 512; i += 16) c.lineTo(i, y + Math.sin((i / 512) * 12.566 + y * 0.05) * 3); c.stroke(); } for (let i = 0; i < 9000; i++) { c.fillStyle = r() < 0.5 ? 'rgba(90,40,10,0.13)' : 'rgba(255,255,255,0.3)'; c.fillRect(r() * 512, r() * 512, 1.5, 1.5); } }), { color, rough: 1, bump: 2, rep: [w / 5, d / 5] });
  return <group position={p}>
    <Shape g={g} m={sand} />
  </group>;
};
export default Model;
