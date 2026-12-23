// Fence of old roofing sheets
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd, lerp } from '../../kit/core';
import { RBox, Post, Shape } from '../../kit/shapes';
import { wood, bark } from '../../kit/surfaces';
import { photo } from '../../kit/photos';

const K = 'iron-fence_';
const Model: React.FC<{ p?: V3; length?: number; seed?: number }> = ({ p = [0, 0, 0], length = 6, seed = 1 }) => {
  const C = ['#C9CDD0', '#B98A68', '#9FB4B8', '#D4C8A8', '#A86A4A', '#8FA08A'], n = Math.round(length / 0.8), g = useMemo(() => { const x = new THREE.PlaneGeometry(0.84, 1, 48, 1).translate(0, 0.5, 0), a = x.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, Math.sin(a.getX(i) * 82) * 0.014); x.computeVertexNormals(); return x; }, []);
  return <group position={p}>
    {Array.from({ length: n }, (_, i) => { const q = i + seed * 31, x = (i + 0.5) * (length / n) - length / 2, h = lerp(1.55, 2, rnd(q)); return <group key={i}><Shape g={g} m={rnd(q + 0.4) < 0.25 ? tm(K + 'rust' + (i % 2), photo('rusty_corrugated_iron'), { rough: 0.85, bump: 1, side: THREE.DoubleSide, color: i % 2 ? '#FFD8B8' : '#FFE8D0' }) : tm(K + C[Math.floor(rnd(q + 0.2) * 6)], ct(K + 'worn', 256, 512, (c, r) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 256, 512); for (let k = 0; k < 90; k++) { c.fillStyle = `rgba(110,56,24,${lerp(0.04, 0.3, r())})`; const y = r() < 0.6 ? 430 + r() * 82 : r() * 512; c.fillRect(r() * 256, y, 2 + r() * 14, 10 + r() * 60); } }), { color: C[Math.floor(rnd(q + 0.2) * 6)], rough: 0.6, metal: 0.25, side: THREE.DoubleSide, noBump: true })} p={[x, 0, rnd(q + 0.7) * 0.03]} r={[0, 0, lerp(-0.025, 0.025, rnd(q + 0.9))]} s={[1, h, 1]} />{i % 3 === 0 && <Post p={[x - 0.4, 0, -0.06]} h={h + 0.12} top={0.04} foot={0.05} m={bark('#8A7056')} />}</group>; })}
    {[0.45, 1.35].map((y) => <RBox key={y} p={[0, y, -0.05]} a={[length, 0.07, 0.045]} m={wood('#8C6A48', 0.85)} r={0.008} />)}
  </group>;
};
export default Model;
