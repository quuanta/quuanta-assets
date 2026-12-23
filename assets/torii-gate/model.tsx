import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col, rnd, lerp } from '../../kit/core';
import { Post, RBox } from '../../kit/shapes';

// 2.7 m high, you walk through it along z. The writing says "offered with respect", as on the real ones, with no names.
const K = 'torii_';
const Model: React.FC<{ p?: V3; n?: number; step?: number }> = ({ p = [0, 0, 0], n = 1, step = 0.62 }) => {
  const red = tm(K + 'red', ct(K + 'paint', 128, 512, (g, r) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 128, 512); for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.5 ? 'rgba(120,20,0,0.07)' : 'rgba(255,220,160,0.10)'; g.fillRect(r() * 128, r() * 512, 1 + r() * 2, 40 + r() * 160); } }), { color: '#E2481C', rough: 0.55 }), black = col('#1E1A1C', 0.7);
  const words = tm(K + 'words', ct(K + 'words', 128, 1024, (g) => { g.fillStyle = '#E2481C'; g.fillRect(0, 0, 128, 1024); g.fillStyle = '#17120F'; g.textAlign = 'center'; g.font = '900 104px "Hiragino Mincho ProN", "Yu Mincho", "Noto Serif CJK JP", serif'; [...'奉納感謝平和'].forEach((c, i) => g.fillText(c, 64, 150 + i * 150)); }), { rough: 0.55 });
  const beam = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-1.5, 0.1); s.quadraticCurveTo(0, -0.06, 1.5, 0.1); s.lineTo(1.56, 0.27); s.quadraticCurveTo(0, 0.1, -1.56, 0.27); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 20 }).translate(0, 0, -0.1); }, []), cap = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-1.62, 0.28); s.quadraticCurveTo(0, 0.1, 1.62, 0.28); s.lineTo(1.68, 0.38); s.quadraticCurveTo(0, 0.19, -1.68, 0.38); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -0.15); }, []);
  return <group position={p}>{Array.from({ length: n }, (_, i) => <group key={i} position={[0, 0, ((n - 1) / 2 - i) * step]}>
    {[-1, 1].map((q) => <group key={q} position={[q * 0.98, 0, 0]} rotation={[0, 0, q * 0.022]}><Post p={[0, 0, 0]} h={2.35} top={0.105} foot={0.118} m={red} sides={28} /><Post p={[0, 0, 0]} h={0.42} top={0.124} foot={0.135} m={black} sides={28} /><mesh position={[0, 1.38, 0]} material={words}><cylinderGeometry args={[0.114, 0.118, 1.62, 16, 1, true, -0.42, 0.84]} /></mesh></group>)}
    <RBox p={[0, 1.98, 0]} a={[2.56, 0.17, 0.11]} m={red} r={0.015} /><RBox p={[0, 2.16, 0]} a={[0.17, 0.24, 0.09]} m={red} r={0.012} /><group position={[0, 2.31, 0]}><mesh geometry={beam} material={red} castShadow receiveShadow /><mesh geometry={cap} material={black} castShadow /></group></group>)}</group>;
};
export default Model;
void rnd; void lerp;
