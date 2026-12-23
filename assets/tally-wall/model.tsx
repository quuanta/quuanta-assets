// A stone wall where somebody scratches one mark for every year. The marks appear one after another.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd } from '../../kit/core';
import { Many, lump } from '../../kit/shapes';

const K = 'tally-wall_';
const Model: React.FC<{ p?: V3; marks?: number; from?: number; every?: number; color?: string }> = ({ p = [0, 0, 0], marks = 12, from = 0.1, every = 0.12, color = '#D8B27A' }) => {
  const cuts = useRef<THREE.Group>(null), W = 3.6, H = 2.8;
  const stone = tm(K + color, ct(K + color, 1024, 800, (g, r) => { g.fillStyle = '#8A6238'; g.fillRect(0, 0, 1024, 800); for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { const X = x * 256 + (y % 2) * 128, c = new THREE.Color(color).offsetHSL((r() - 0.5) * 0.02, 0, (r() - 0.5) * 0.09); g.fillStyle = '#' + c.getHexString(); g.beginPath(); g.roundRect(X + 4, y * 100 + 4, 248, 92, 12); g.fill(); for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(80,46,18,${r() * 0.16})`; g.fillRect(X + 8 + r() * 210, y * 100 + 8 + r() * 78, 6 + r() * 30, 2 + r() * 5); } } g.strokeStyle = 'rgba(60,34,16,.6)'; g.lineWidth = 3; g.beginPath(); g.moveTo(820, 0); g.lineTo(790, 150); g.lineTo(840, 260); g.lineTo(800, 420); g.stroke(); }), { rough: 0.95, bump: 1.4 });
  const dark = tm(K + 'cut', null, { color: '#3A2010', rough: 1 }), pale = tm(K + 'edge', null, { color: '#F4DDB0', rough: 1 }), pebble = useMemo(() => lump(0.3, 5, 1), []), grit = tm(K + 'grit', null, { color, rough: 1 });
  const at = (i: number): [number, number, number, number] => { const five = Math.floor(i / 5), k = i % 5; return k < 4 ? [-0.92 + five * 0.72 + k * 0.125, 1.45 + (rnd(i) - 0.5) * 0.04, (rnd(i + 3) - 0.5) * 0.13, 0.44] : [-0.92 + five * 0.72 + 0.19, 1.45, -1.05, 0.66]; };
  const step = (t: number) => cuts.current?.children.forEach((o, i) => { const u = (t - from - i * every) / 0.09; o.visible = u > 0; o.scale.y = Math.min(1, Math.max(0.05, u)); });
  return <group position={p} userData={{ step }}>
    <mesh position={[0, H / 2, -0.15]} material={stone} castShadow receiveShadow><boxGeometry args={[W, H, 0.3]} /></mesh>
    <group ref={cuts}>{Array.from({ length: marks }, (_, i) => { const [x, y, a, h] = at(i); return <group key={i} position={[x, y, 0.004]} rotation-z={a}><mesh position={[0.012, 0, 0]} material={pale}><planeGeometry args={[0.05, h * 1.02]} /></mesh><mesh position={[0, 0, 0.003]} material={dark}><planeGeometry args={[0.036, h]} /></mesh></group>; })}</group>
    <Many n={70} g={pebble} m={grit} put={(i, o) => { o.position.set((rnd(i) - 0.5) * W, 0.015, 0.04 + rnd(i + 0.4) ** 2 * 0.6); o.scale.setScalar(0.012 + rnd(i + 0.7) * 0.03); }} />
  </group>;
};
export default Model;
