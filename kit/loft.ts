// Skins stretched over a row of outlines: aircraft bodies, wings, boat hulls, bottles that are not round.
import * as THREE from 'three';
import { V3 } from './core';

/** Joins rings of points into one smooth skin. Every ring needs the same number of points. u runs along the rings, v around them. */
export const loft = (rings: V3[][], caps = true) => {
  const n = rings[0].length, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  rings.forEach((ring, i) => { for (let k = 0; k <= n; k++) { pos.push(...ring[k % n]); uv.push(i / (rings.length - 1), 1 - k / n); } });
  for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < n; k++) { const a = i * (n + 1) + k, b = a + n + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  if (caps) for (const i of [0, rings.length - 1]) { const c = pos.length / 3, mid = rings[i].reduce((s, q) => [s[0] + q[0] / n, s[1] + q[1] / n, s[2] + q[2] / n] as V3, [0, 0, 0] as V3); pos.push(...mid); uv.push(i ? 1 : 0, 0.5); for (let k = 0; k < n; k++) { const a = i * (n + 1) + k; if (i) idx.push(c, a + 1, a); else idx.push(c, a, a + 1); } }
  // turn the skin the right way out
  let vol = 0; const P = (i: number) => new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]), o = P(0);
  for (let i = 0; i < idx.length; i += 3) vol += P(idx[i]).sub(o).dot(P(idx[i + 1]).sub(o).cross(P(idx[i + 2]).sub(o)));
  if (vol < 0) for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  // the seam where the ring closes must not show as a line
  const a = g.attributes.normal; for (let i = 0; i < rings.length; i++) { const s = i * (n + 1), e = s + n, v = new THREE.Vector3(a.getX(s) + a.getX(e), a.getY(s) + a.getY(e), a.getZ(s) + a.getZ(e)).normalize(); a.setXYZ(s, v.x, v.y, v.z); a.setXYZ(e, v.x, v.y, v.z); }
  return g;
};
/** A wing or a tail. Each station: front edge [x, y, z], length front to back (towards -x), thickness, and up = the way the thickness goes. */
export const wing = (stations: { at: V3; long: number; thick: number; up?: V3 }[]) => loft(stations.map(({ at, long, thick, up = [0, 1, 0] }) => Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2, u = (1 - Math.cos(a)) / 2, h = Math.sign(Math.sin(a)) * thick * 1.45 * (Math.sqrt(u) * 0.95 - 0.35 * u - 0.6 * u * u) * (Math.sin(a) > 0 ? 1 : 0.7); return [at[0] - u * long + up[0] * h, at[1] + up[1] * h, at[2] + up[2] * h] as V3; })));
