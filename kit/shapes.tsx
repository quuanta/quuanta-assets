// Boxes with soft edges. r is the edge radius in metres.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
type V3 = [number, number, number];
export const RBox: React.FC<{ p: V3; a: V3; m: THREE.Material; r?: number; rot?: V3 }> = ({ p, a, m, r = 0.03, rot = [0, 0, 0] }) => {
  const g = useMemo(() => new RoundedBoxGeometry(a[0], a[1], a[2], r < 0.025 ? 2 : 4, Math.min(r, Math.min(...a) / 2.01)), [a[0], a[1], a[2], r]);
  return <mesh geometry={g} position={p} rotation={rot} material={m} castShadow receiveShadow />;
};

type M = THREE.Material;
const P: React.FC<{ g: THREE.BufferGeometry; m: M | M[]; p?: V3; r?: V3; s?: number | V3 }> = ({ g, m, p = [0, 0, 0], r = [0, 0, 0], s = 1 }) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} castShadow receiveShadow />;
/** A ready geometry at p, turned by r and scaled by s. */
export const Shape = P;
/** A tapered post, standing on p. top and foot are radii. */
export const Post: React.FC<{ p: V3; h: number; top: number; foot?: number; m: M; r?: V3; sides?: number }> = ({ p, h, top, foot = top, m, r, sides = 20 }) => { const g = useMemo(() => new THREE.CylinderGeometry(top, foot, h, sides).translate(0, h / 2, 0), [h, top, foot, sides]); return <P g={g} m={m} p={p} r={r} />; };
/** A round bar bent through points: rails, handles, cables, branches. */
export const Bend: React.FC<{ at: V3[]; r: number; m: M; closed?: boolean; tension?: number }> = ({ at, r, m, closed = false, tension = 0.5 }) => { const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(at.map((v) => new THREE.Vector3(...v)), closed, 'catmullrom', tension), Math.max(8, at.length * 6), r, 8, closed), [JSON.stringify(at), r, closed, tension]); return <P g={g} m={m} />; };
/** Turned on a lathe: pots, lamps, wheels. line = [radius, height] from the bottom up. */
export const Turned: React.FC<{ line: [number, number][]; m: M; p?: V3; r?: V3; s?: number | V3; sides?: number }> = ({ line, m, p, r, s, sides = 32 }) => { const g = useMemo(() => new THREE.LatheGeometry(line.map(([x, y]) => new THREE.Vector2(x, y)), sides), [JSON.stringify(line), sides]); return <P g={g} m={m} p={p} r={r} s={s} />; };
/** A flat picture, facing +z. */
export const Sheet: React.FC<{ p: V3; w: number; h: number; m: M; r?: V3 }> = ({ p, w, h, m, r }) => { const g = useMemo(() => new THREE.PlaneGeometry(w, h), [w, h]); return <P g={g} m={m} p={p} r={r} />; };
/** Many copies of one geometry in one go. put(i, dummy) places each. Use it for leaves, planks, bricks and grass. */
export const Many: React.FC<{ n: number; g: THREE.BufferGeometry; m: M; put: (i: number, o: THREE.Object3D) => void; tint?: (i: number) => string }> = ({ n, g, m, put, tint }) => { const mesh = useMemo(() => { const x = new THREE.InstancedMesh(g, m, n), o = new THREE.Object3D(), c = new THREE.Color(); for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); put(i, o); o.updateMatrix(); x.setMatrixAt(i, o.matrix); if (tint) x.setColorAt(i, c.set(tint(i))); } x.castShadow = x.receiveShadow = true; return x; }, []); return <primitive object={mesh} />; };
/** A lump: a ball with a rough surface, for rocks, leaves in the mass, dough and cloud. */
export const lump = (rough: number, seed = 1, detail = 3) => { const ball = new THREE.IcosahedronGeometry(1, detail); const g = mergeVertices(ball.deleteAttribute('normal').deleteAttribute('uv')), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + rough * (Math.sin(v.x * 3.1 + seed) * Math.cos(v.y * 2.7 + seed * 2) + 0.5 * Math.sin(v.z * 6.3 + v.x * 4 + seed * 3)); a.setXYZ(i, v.x * k, v.y * k, v.z * k); } const uv = new Float32Array(a.count * 2); for (let i = 0; i < a.count; i++) { uv[i * 2] = a.getX(i) * 0.5 + a.getZ(i) * 0.3; uv[i * 2 + 1] = a.getY(i) * 0.5 + a.getZ(i) * 0.2; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.computeVertexNormals(); return g; };
