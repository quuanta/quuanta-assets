// Bricks stacked on a wooden pallet
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { V3, tm, ct, rnd } from '../../kit/core';
import { RBox, Many } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'brickstack_';
const Model: React.FC<{ p?: V3; color?: string; layers?: number; loose?: number }> = ({ p = [0, 0, 0], color = '#B5573A', layers = 9, loose = 6 }) => {
  const g = useMemo(() => new RoundedBoxGeometry(0.215, 0.07, 0.103, 1, 0.006), []), clay = tm(K + 'clay', ct(K + 'clay', 128, 128, (c, r) => { c.fillStyle = '#F4F0EC'; c.fillRect(0, 0, 128, 128); for (let i = 0; i < 900; i++) { c.fillStyle = r() < 0.6 ? `rgba(60,20,10,${r() * 0.3})` : `rgba(255,240,220,${r() * 0.4})`; c.fillRect(r() * 128, r() * 128, 1 + r() * 3, 1 + r() * 2); } }), { rough: 0.95, bump: 2 }), base = new THREE.Color(color), n = layers * 32, w = wood('#C2A06E', 0.9);
  const tint = (i: number) => '#' + base.clone().offsetHSL((rnd(i + 0.3) - 0.5) * 0.03, 0, (rnd(i + 0.7) - 0.5) * 0.13).getHexString();
  void THREE; return <group position={p}>
    {[-0.42, 0, 0.42].map((z) => <RBox key={z} p={[0, 0.05, z]} a={[1.02, 0.08, 0.09]} m={w} r={0.006} />)}{[-0.42, -0.21, 0, 0.21, 0.42].map((x) => <RBox key={x} p={[x, 0.1, 0]} a={[0.13, 0.022, 0.98]} m={w} r={0.004} />)}
    <Many n={n - 7} g={g} m={clay} tint={tint} put={(i, o) => { const l = Math.floor(i / 32), k = i % 32, turn = l % 2, a = (k % 4) - 1.5, b = Math.floor(k / 4) - 3.5; o.position.set((turn ? b * 0.112 : a * 0.224) + (rnd(i) - 0.5) * 0.008, 0.147 + l * 0.072, (turn ? a * 0.224 : b * 0.112) + (rnd(i + 0.5) - 0.5) * 0.008); o.rotation.y = (turn ? Math.PI / 2 : 0) + (rnd(i + 0.2) - 0.5) * 0.05; }} />
    {loose > 0 && <Many n={loose} g={g} m={clay} tint={(i) => tint(i + 900)} put={(i, o) => { o.position.set(0.72 + (i % 3) * 0.2 - (i > 4 ? 0.1 : 0), 0.036 + (i > 4 ? 0.071 : 0), 0.28 - Math.floor(i / 3) * 0.24); o.rotation.y = rnd(i + 5) * 3; }} />}
  </group>;
};
export default Model;
