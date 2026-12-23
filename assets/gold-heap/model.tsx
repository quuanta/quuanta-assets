// Loose gold coins heaped on the ground, with strays round the edge. rain: coins keep falling on it.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, rnd } from '../../kit/core';
import { Many, Shape } from '../../kit/shapes';

const Model: React.FC<{ p?: V3; wide?: number; tall?: number; rain?: number; seed?: number }> = ({ p = [0, 0, 0], wide = 0.7, tall = 0.32, rain = 0, seed = 0 }) => {
  const gold = tm('gold-heap_gold', null, { color: '#F0B52C', rough: 0.24, metal: 0.82, env: 3 }), old = tm('gold-heap_old', null, { color: '#D99A22', rough: 0.36, metal: 0.8, env: 2.6 }), falling = useRef<THREE.Group>(null);
  const coin = useMemo(() => new THREE.LatheGeometry([[0, -0.005], [0.034, -0.005], [0.038, -0.002], [0.038, 0.006], [0.032, 0.007], [0.03, 0.004], [0, 0.004]].map(([x, y]) => new THREE.Vector2(x, y)), 12), []), heap = useMemo(() => new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), []), n = Math.round(1500 * wide * (0.4 + tall));
  const step = (t: number) => falling.current?.children.forEach((o, i) => { const life = 0.75, q = (t + rnd(i + seed) * life) / life, k = Math.floor(q), u = q - k, a = rnd(i * 3 + k * 7) * 6.28, r = Math.sqrt(rnd(i * 5 + k)) * wide * 0.62; o.position.set(Math.cos(a) * r, Math.max(tall * 0.7, 2.7 - 2.6 * u * u * 1.05), Math.sin(a) * r * 0.8); o.rotation.set(t * 9 + i, i, t * 7); });
  return <group position={p} userData={{ step }}>
    <Shape g={heap} m={old} p={[0, 0, 0]} s={[wide * 0.92, tall * 0.93, wide * 0.72]} />
    <Many n={n} g={coin} m={gold} tint={(i) => ['#FFFFFF', '#FFE9B0', '#F2D088'][i % 3]} put={(i, o) => { const s = i + seed * 100, u = rnd(s) * Math.PI * 2, q = Math.sqrt(rnd(s + 0.2)); o.position.set(Math.cos(u) * q * wide, tall * Math.sqrt(Math.max(0, 1 - q * q)) + 0.008 + rnd(s + 0.5) * 0.014, Math.sin(u) * q * wide * 0.78); o.rotation.set((rnd(s + 0.3) - 0.5) * 1.2, rnd(s + 0.7) * 6, (rnd(s + 0.9) - 0.5) * 1.2); }} />
    <Many n={46} g={coin} m={gold} put={(i, o) => { const s = i + seed * 100 + 0.5, a = rnd(s) * 6.28, r = wide * (1 + rnd(s + 0.4) ** 2 * 0.9); o.position.set(Math.cos(a) * r, 0.008, Math.sin(a) * r * 0.8); o.rotation.set((rnd(s) - 0.5) * 0.15, rnd(s) * 6, 0); }} />
    <group ref={falling}>{Array.from({ length: rain }, (_, i) => <mesh key={i} geometry={coin} material={gold} castShadow position={[0, 2.4, 0]} />)}</group>
  </group>;
};
export default Model;
