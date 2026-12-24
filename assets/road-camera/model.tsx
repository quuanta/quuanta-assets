// A camera on a pole over the road that reads number plates: hooded lens, small lamps round it, and a flash.
import React, { useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, gm, glowTex, col } from '../../kit/core';
import { RBox, Post, Bend } from '../../kit/shapes';
import { concrete } from '../../kit/surfaces';

const K = 'road-camera_';
/** h: height of the pole. flash: the second it takes its picture. look: how far the camera swings from side to side. */
const Model: React.FC<{ p?: V3; h?: number; flash?: number; look?: number }> = ({ p = [0, 0, 0], h = 4.2, flash = -1, look = 0.25 }) => {
  const head = useRef<THREE.Group>(null), pop = useRef<THREE.Group>(null), red = useRef<THREE.Group>(null), pole = col('#7C858C', 0.45, 0.5), shell = tm(K + 'shell', null, { color: '#EDEFF0', rough: 0.35, env: 1.4 }), dark = tm(K + 'dark', null, { color: '#23262C', rough: 0.4, env: 1.6 }), lens = tm(K + 'lens', null, { color: '#101C30', rough: 0.06, metal: 0.4, env: 2.6 });
  const step = (t: number) => { const q = t - flash; if (head.current) head.current.rotation.y = flash >= 0 && q > -0.35 ? 0 : Math.round(Math.sin(t * 1.3) * 3) / 3 * look; if (pop.current) { pop.current.visible = flash >= 0 && q >= 0 && q < 0.22; pop.current.scale.setScalar(1 + q * 3); } if (red.current) red.current.visible = Math.floor(t * 2.4) % 2 === 0; };
  return <group position={p} userData={{ step }}>
    <RBox p={[0, 0.07, 0]} a={[0.5, 0.14, 0.5]} m={concrete()} r={0.03} /><Post p={[0, 0.12, 0]} h={h - 0.12} top={0.05} foot={0.085} m={pole} /><RBox p={[0, 1.15, 0.12]} a={[0.3, 0.46, 0.16]} m={shell} r={0.03} /><RBox p={[0, 1.3, 0.205]} a={[0.16, 0.05, 0.012]} m={dark} r={0.004} />
    <Bend at={[[0, h - 0.06, 0], [0, h + 0.1, 0.06], [0, h + 0.14, 0.3]]} r={0.032} m={pole} /><Bend at={[[0.03, 1.4, 0.1], [0.075, 2.0, 0.05], [0.055, h - 0.3, 0.03]]} r={0.009} m={dark} />
    <group position={[0, h + 0.14, 0.34]}><group ref={head}><group rotation-x={0.2}>
      <RBox p={[0, 0, 0.12]} a={[0.25, 0.23, 0.5]} m={shell} r={0.05} /><RBox p={[0, 0.135, 0.17]} a={[0.32, 0.025, 0.66]} m={shell} r={0.012} /><RBox p={[0, 0, 0.372]} a={[0.21, 0.19, 0.02]} m={dark} r={0.03} />
      <mesh position={[0, 0.012, 0.386]} rotation-x={Math.PI / 2} material={dark}><cylinderGeometry args={[0.062, 0.062, 0.03, 32]} /></mesh><mesh position={[0, 0.012, 0.394]} material={lens}><sphereGeometry args={[0.05, 28, 20, 0, 6.3, 0, 1.57]} /></mesh><mesh position={[-0.017, 0.03, 0.443]} material={tm(K + 'glint', null, { color: '#FFFFFF', emissive: '#FFFFFF', emi: 0.9 })}><circleGeometry args={[0.009, 16]} /></mesh>
      {Array.from({ length: 10 }, (_, i) => i / 10 * 6.283).map((a) => <mesh key={a} position={[Math.cos(a) * 0.082, 0.012 + Math.sin(a) * 0.076, 0.386]} material={tm(K + 'ir', null, { color: '#7A1E2A', emissive: '#FF3A3A', emi: 0.5 })}><circleGeometry args={[0.008, 14]} /></mesh>)}
      <group ref={red}><mesh position={[0.08, -0.07, 0.387]} material={tm(K + 'red', null, { color: '#FF3A2A', emissive: '#FF2A1A', emi: 1.8 })}><circleGeometry args={[0.012, 16]} /></mesh></group>
      <group ref={pop} visible={false}><mesh position={[0, 0.012, 0.47]} material={gm(K + 'flash', glowTex(), '#FFFFFF', 1)}><planeGeometry args={[1.5, 1.5]} /></mesh></group>
    </group></group></group>
  </group>;
};
export default Model;
