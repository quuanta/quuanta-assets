import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col, rnd, lerp } from '../../kit/core';
import { Post, Bend, Shape, lump, Many } from '../../kit/shapes';

// A doe, 0.85 m at the shoulder, facing +x. pose: stand, bow (head down to the knees) or bite (neck stretched out, mouth on something).
const K = 'sika_';
const Model: React.FC<{ p?: V3; pose?: 'stand' | 'bow' | 'bite'; spots?: boolean }> = ({ p = [0, 0, 0], pose = 'stand', spots = true }) => {
  const hide = (c: string) => tm(K + c, ct(K + 'hair', 256, 256, (g, r) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1700; i++) { g.strokeStyle = r() < 0.6 ? 'rgba(70,34,10,0.17)' : 'rgba(255,240,210,0.35)'; g.beginPath(); const x = r() * 256, y = r() * 256; g.moveTo(x, y); g.lineTo(x + 8, y + 5); g.stroke(); } }), { color: c, rough: 0.95, bump: 1 });
  const red = hide('#B87840'), pale = hide('#E8D2AE'), white = hide('#FBF6EA'), leg = hide('#9A6A40'), black = col('#1A1412', 0.3), body = useMemo(() => lump(0.03, 5, 4), []);
  // neck from the shoulder to the head, and how the head sits
  const N: Record<string, [V3[], V3, number]> = { stand: [[[0.36, 0.84, 0], [0.5, 1.02, 0], [0.58, 1.2, 0], [0.62, 1.3, 0]], [0.66, 1.33, 0], -0.32], bow: [[[0.36, 0.84, 0], [0.56, 0.86, 0], [0.72, 0.72, 0], [0.76, 0.56, 0]], [0.76, 0.5, 0], -1.75], bite: [[[0.36, 0.84, 0], [0.54, 0.96, 0], [0.7, 1.06, 0], [0.82, 1.12, 0]], [0.87, 1.13, 0], -0.05] };
  const [neck, head, tip] = N[pose] ?? N.stand, tube = useMemo(() => { const c = new THREE.CatmullRomCurve3(neck.map((v) => new THREE.Vector3(...v))), g = new THREE.TubeGeometry(c, 26, 1, 18), a = g.attributes.position, q = new THREE.Vector3(); for (let i = 0; i <= 26; i++) { const m = c.getPointAt(i / 26), r = lerp(0.125, 0.068, i / 26); for (let j = 0; j <= 18; j++) { const k = i * 19 + j; q.fromBufferAttribute(a, k).sub(m).multiplyScalar(r).add(m); a.setXYZ(k, q.x, q.y, q.z); } } g.computeVertexNormals(); return g; }, [pose]);
  return <group position={p}>
    <Shape g={body} m={red} p={[-0.05, 0.76, 0]} s={[0.46, 0.2, 0.165]} /><Shape g={body} m={red} p={[0.26, 0.77, 0]} s={[0.2, 0.21, 0.155]} /><Shape g={body} m={red} p={[-0.34, 0.78, 0]} s={[0.19, 0.205, 0.165]} /><Shape g={body} m={pale} p={[-0.02, 0.645, 0]} s={[0.36, 0.1, 0.12]} /><Shape g={body} m={white} p={[-0.485, 0.8, 0]} s={[0.055, 0.12, 0.1]} /><Bend at={[[-0.51, 0.9, 0], [-0.56, 0.84, 0], [-0.565, 0.76, 0]]} r={0.024} m={white} />
    {spots && <Many n={74} g={useMemo(() => new THREE.SphereGeometry(1, 10, 6), [])} m={white} put={(i, o) => { const s = i % 2 ? 1 : -1, row = Math.floor(i / 2) % 4, u = (Math.floor(i / 8) + rnd(i) * 0.5) / 9.4, a = 0.5 + row * 0.27 + rnd(i + 0.3) * 0.1, x = lerp(-0.4, 0.34, u), fat = Math.sqrt(Math.max(0.1, 1 - ((x + 0.03) / 0.56) ** 2)); o.position.set(x, 0.765 + Math.sin(a) * 0.205 * Math.max(0.9, fat), s * Math.cos(a) * 0.168 * Math.max(0.92, fat)); o.scale.set(0.019, 0.013, 0.01); o.lookAt(x, 0.76, 0); }} />}
    <mesh geometry={tube} material={red} castShadow />
    <group position={head} rotation={[0, 0, tip]}><Shape g={body} m={red} p={[0.01, 0.01, 0]} s={[0.1, 0.078, 0.068]} /><mesh position={[0.12, -0.012, 0]} rotation-z={-Math.PI / 2} material={red} castShadow><cylinderGeometry args={[0.031, 0.056, 0.17, 18]} /></mesh><Shape g={body} m={pale} p={[0.13, -0.034, 0]} s={[0.085, 0.024, 0.034]} /><Shape g={body} m={black} p={[0.21, 0.0, 0]} s={[0.026, 0.026, 0.028]} />
      {[1, -1].map((s) => <group key={s}><group position={[-0.055, 0.06, s * 0.065]} rotation={[s * 0.75, 0, 0.5]}><Shape g={body} m={red} p={[0, 0.085, 0]} s={[0.02, 0.1, 0.05]} /><Shape g={body} m={white} p={[0.012, 0.085, 0]} s={[0.014, 0.078, 0.034]} /></group><mesh position={[0.045, 0.025, s * 0.062]} material={black}><sphereGeometry args={[0.019, 16, 12]} /></mesh><mesh position={[0.053, 0.032, s * 0.077]} material={col('#FFFFFF', 0.2)}><sphereGeometry args={[0.005, 8, 6]} /></mesh></group>)}</group>
    {[[0.29, 0.085, 0], [0.23, -0.085, 0.03], [-0.36, 0.09, 0], [-0.3, -0.09, -0.03]].map(([x, z], i) => { const back = i > 1; return <group key={i}><Bend at={back ? [[x, 0.72, z], [x + 0.03, 0.52, z], [x - 0.07, 0.38, z], [x - 0.03, 0.06, z]] : [[x, 0.72, z], [x + 0.01, 0.5, z], [x, 0.36, z], [x + 0.005, 0.06, z]]} r={0.027} m={leg} /><Shape g={body} m={red} p={[x, 0.63, z]} s={[back ? 0.1 : 0.07, 0.15, 0.06]} /><Post p={[x + (back ? -0.02 : 0.012), 0, z]} h={0.065} top={0.026} foot={0.034} m={black} sides={12} /></group>; })}
  </group>;
};
export default Model;
