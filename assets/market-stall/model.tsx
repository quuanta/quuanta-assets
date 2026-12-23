// Open market stall
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd, lerp } from '../../kit/core';
import { RBox, Post, Shape, Many } from '../../kit/shapes';
import { wood, bark, cloth } from '../../kit/surfaces';

const K = 'market-stall_';
const roof = () => { const g = new THREE.PlaneGeometry(2.9, 2.3, 40, 24).rotateX(-Math.PI / 2), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, 2.32 - z * 0.16 - 0.09 * Math.cos(x * 2.1) ** 2 * Math.cos(z * 1.3) + 0.045 * Math.cos(x * 4.35)); } g.computeVertexNormals(); return g; };
const skirt = () => { const g = new THREE.PlaneGeometry(2.9, 0.3, 90, 6).translate(0, -0.15, 0), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setXYZ(i, x, y * (0.72 + 0.28 * Math.abs(Math.cos(x * 5.417))), Math.sin(x * 9) * 0.02 * (-y / 0.3)); } g.computeVertexNormals(); return g; };
const Model: React.FC<{ p?: V3; cloth1?: string; cloth2?: string; full?: boolean; money?: string }> = ({ p = [0, 0, 0], cloth1 = '#C8402E', cloth2 = '#F6EAD2', full = true, money = 'N$' }) => {
  const w = wood('#A8794C', 0.8), post = bark('#8A6A4A'), c = cloth(cloth1, cloth2, 8), R = useMemo(roof, []), S = useMemo(skirt, []), ball = useMemo(() => new THREE.SphereGeometry(1, 16, 12), []);
  const heaps: [string, string, number][] = [['#E8842A', '#F2A03A', 0.052], ['#C8281E', '#E24A32', 0.05], ['#8AB03A', '#A8C84A', 0.056], ['#F2C83A', '#E8B02A', 0.058], ['#7A2E4A', '#5E2440', 0.045]];
  return <group position={p}>
    {[[-1.35, 1.05, 2.18], [1.35, 1.05, 2.18], [-1.35, -1.05, 2.5], [1.35, -1.05, 2.5]].map(([x, z, h], i) => <Post key={i} p={[x, 0, z]} h={h} top={0.035} foot={0.045} m={post} />)}
    <Shape g={R} m={c} /><Shape g={S} m={c} p={[0, 2.1, 1.155]} /><mesh position={[0, 2.16, 1.05]} rotation-z={Math.PI / 2} material={post} castShadow><cylinderGeometry args={[0.03, 0.03, 2.85, 12]} /></mesh>
    {[0.24, 0.42, 0.6, 0.78].map((z, i) => <RBox key={z} p={[0, 0.78 + (3 - i) * 0.045, z - 0.1]} a={[2.6, 0.03, 0.17]} m={w} r={0.008} rot={[0.24, 0, 0]} />)}{[0.16, 0.36, 0.56].map((y) => <RBox key={y} p={[0, y, 0.78]} a={[2.6, 0.17, 0.028]} m={y === 0.36 ? wood('#8E6440', 0.85) : w} r={0.008} />)}{[-1.2, 0, 1.2].map((x) => <RBox key={x} p={[x, 0.41, 0.4]} a={[0.06, 0.82, 0.66]} m={wood('#7E5A3A', 0.85)} r={0.01} />)}
    {full && heaps.map(([a, b, r], k) => <group key={k}><RBox p={[-1.04 + k * 0.52, 0.88, 0.4]} a={[0.47, 0.05, 0.6]} m={cloth(k % 2 ? '#3E6A4A' : '#E8DCC0')} r={0.02} rot={[0.24, 0, 0]} /><Many n={62} g={ball} m={tm(K + a, null, { color: '#FFFFFF', rough: 0.38, env: 1.2 })} tint={(i) => (rnd(i + k) < 0.5 ? a : b)} put={(i, o) => { const L = i < 28 ? 0 : i < 46 ? 1 : i < 57 ? 2 : 3, at = [0, 28, 46, 57][L], cols = [4, 3, 3, 2][L], j = i - at, cx = (j % cols) - (cols - 1) / 2, cz = Math.floor(j / cols) - (Math.ceil([28, 18, 11, 5][L] / cols) - 1) / 2, z = cz * r * 1.75; o.position.set(-1.04 + k * 0.52 + cx * r * 2 + (rnd(i) - 0.5) * 0.012, 0.95 + L * r * 1.45 - z * 0.24, 0.4 + z); o.scale.setScalar(r * lerp(0.94, 1.05, rnd(i + 0.5))); o.rotation.set(rnd(i), rnd(i + 2), 0); }} />{(money ? [0] : []).map((i) => <RBox key={i} p={[-1.04 + k * 0.52 + i * 0.001, 0.98, 0.79]} a={[0.2, 0.13, 0.01]} m={tm(K + 'price' + money + k, ct(K + 'price' + money + k, 256, 160, (g) => { g.fillStyle = '#FBF6E6'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#2A1E18'; g.font = '900 104px "Marker Felt", "Comic Sans MS", sans-serif'; g.textAlign = 'center'; g.fillText(money + [5, 8, 10, 6, 12][k], 128, 118); }), { rough: 0.9, noBump: true })} r={0.003} rot={[-0.15, 0, 0]} />)}</group>)}
    {[0.7, -0.6].map((x, i) => <group key={x} position={[x, 0, -0.55]}><RBox p={[0, 0.16, 0]} a={[0.62, 0.32, 0.44]} m={wood(i ? '#B4895A' : '#9A7048', 0.85)} r={0.012} /></group>)}
  </group>;
};
export default Model;
