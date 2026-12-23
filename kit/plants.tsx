// Crowns of leaves for trees, bushes and pot plants.
import React from 'react';
import * as THREE from 'three';
import { lerp, rnd } from './core';
import { lump, Many, Shape } from './shapes';

type Blob = [x: number, y: number, z: number, wide: number, high: number, deep: number];
const card = new THREE.PlaneGeometry(1, 1).translate(0, 0.35, 0), core = lump(0.16, 3, 2);
/** Leaf cards over the outside of each blob, with a darker core so the crown is never see-through. */
export const Crown: React.FC<{ blobs: Blob[]; n: number; size: number; leaf: THREE.Material; inside: THREE.Material; seed?: number; tints?: string[] }> = ({ blobs, n, size, leaf, inside, seed = 0, tints = ['#FFFFFF', '#D8E8C0', '#B8CCA0'] }) => <group>
  {blobs.map(([x, y, z, w, h, d], i) => <Shape key={i} g={core} m={inside} p={[x, y, z]} s={[w * 0.76, h * 0.72, d * 0.76]} />)}
  <Many n={n} g={card} m={leaf} tint={(i) => tints[i % tints.length]} put={(i, o) => { const b = blobs[i % blobs.length], q = i + seed * 1000, turn = rnd(q) * 6.283, up = lerp(-0.75, 1, rnd(q + 0.31)), ring = Math.sqrt(1 - up * up), out = lerp(0.78, 1.04, rnd(q + 0.57)); o.position.set(b[0] + Math.cos(turn) * ring * b[3] * out, b[1] + up * b[4] * out, b[2] + Math.sin(turn) * ring * b[5] * out); o.rotation.set(lerp(-1.1, 0.4, rnd(q + 0.7)), -turn + Math.PI / 2 + lerp(-0.7, 0.7, rnd(q + 0.83)), lerp(-0.6, 0.6, rnd(q + 0.91)), 'YXZ'); o.scale.setScalar(size * lerp(0.7, 1.25, rnd(q + 0.13))); }} />
</group>;
