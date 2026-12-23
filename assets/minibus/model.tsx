// Minibus taxi
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, ct, tm, col } from '../../kit/core';
import { RBox, Post, Bend, Turned, Shape } from '../../kit/shapes';

const K = 'minibus_';
const side = (h: number) => { const s = new THREE.Shape(); s.moveTo(-2.32, 0.42); s.lineTo(2.18, 0.42); s.quadraticCurveTo(2.36, 0.44, 2.36, 0.62); s.lineTo(2.33, 0.86); s.quadraticCurveTo(2.29, 1.0, 2.12, 1.06); s.lineTo(1.86, 1.16); s.quadraticCurveTo(1.55, 1.62, 1.33, h - 0.1); s.quadraticCurveTo(1.24, h, 1.05, h); s.lineTo(-2.15, h); s.quadraticCurveTo(-2.32, h - 0.02, -2.34, h - 0.2); s.lineTo(-2.4, 1.05); s.lineTo(-2.4, 0.52); s.quadraticCurveTo(-2.4, 0.42, -2.32, 0.42); return s; };
const glassSide = [[1.72, 1.17], [1.24, 1.82], [-2.2, 1.82], [-2.26, 1.17]];
const Model: React.FC<{ p?: V3; color?: string; stripe?: string; rack?: boolean; sign?: string }> = ({ p = [0, 0, 0], color = '#F4F2EC', stripe = '#E8A81E', rack = true, sign }) => {
  const body = tm(K + color, null, { color, rough: 0.3, metal: 0.05, env: 1.5 }), glass = col('#16232A', 0.08, 0.35, 2.4), black = col('#1B1D1F', 0.7), chrome = col('#D4D8DC', 0.25, 0.8, 2), seam = col('#6E6A62', 0.8);
  const shell = useMemo(() => { const g = new THREE.ExtrudeGeometry(side(1.98), { depth: 1.52, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.07, bevelSegments: 5, curveSegments: 14 }); return g.translate(0, 0, -0.76); }, []);
  const pane = (pts: number[][]) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.03, bevelSegments: 2 }); };
  const G = useMemo(() => pane(glassSide), []), tyre: [number, number][] = [[0.19, -0.1], [0.29, -0.11], [0.325, -0.08], [0.33, 0], [0.325, 0.08], [0.29, 0.11], [0.19, 0.1]];
  return <group position={p}>
    <Shape g={shell} m={body} />
    {[1, -1].map((s) => <group key={s}><group position={[0, 0, s > 0 ? 0.858 : -0.87]}><Shape g={G} m={glass} />{[0.98, 0.02, -1.08].map((x) => <RBox key={x} p={[x, 1.5, 0.008]} a={[0.055, 0.7, 0.03]} m={body} r={0.008} />)}</group>
      <RBox p={[-0.03, 0.98, s * 0.862]} a={[4.55, 0.1, 0.012]} m={col(stripe, 0.4)} r={0.004} /><RBox p={[-0.03, 0.88, s * 0.862]} a={[4.55, 0.03, 0.012]} m={col('#2A5A8A', 0.4)} r={0.004} />
      {[1.04, 0.02, -1.08].map((x) => <RBox key={x} p={[x, 0.8, s * 0.861]} a={[0.012, 0.7, 0.008]} m={seam} r={0.003} />)}{[0.9, -0.1].map((x) => <RBox key={x} p={[x, 1.08, s * 0.875]} a={[0.16, 0.035, 0.03]} m={black} r={0.012} />)}{s > 0 && <RBox p={[-1.1, 1.1, 0.872]} a={[2.0, 0.025, 0.018]} m={black} r={0.006} />}
      <RBox p={[1.55, 1.27, s * 1.0]} a={[0.1, 0.22, 0.16]} m={black} r={0.035} /><RBox p={[-0.1, 0.42, s * 0.84]} a={[2.2, 0.1, 0.06]} m={black} r={0.02} />
      {[1.45, -1.45].map((x) => <group key={x}><mesh position={[x, 0.46, s * 0.845]} rotation-x={Math.PI / 2} material={col('#0C0D0E', 1)}><cylinderGeometry args={[0.4, 0.4, 0.05, 36]} /></mesh><mesh position={[x, 0.46, s * 0.868]} material={body}><torusGeometry args={[0.41, 0.022, 8, 40, Math.PI]} /></mesh><group position={[x, 0.33, s * 0.8]} rotation-x={Math.PI / 2}><Turned line={tyre} m={col('#19191B', 0.92)} sides={44} /><mesh material={chrome} castShadow><cylinderGeometry args={[0.2, 0.2, 0.17, 36]} /></mesh>{[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[Math.sin(i * 1.047) * 0.13, 0, Math.cos(i * 1.047) * 0.13]} material={col('#2A2C2E', 0.8)}><cylinderGeometry args={[0.026, 0.026, 0.176, 12]} /></mesh>)}<mesh material={col('#8A8E92', 0.4, 0.7)}><cylinderGeometry args={[0.055, 0.06, 0.2, 18]} /></mesh></group></group>)}
      <RBox p={[2.36, 0.78, s * 0.61]} a={[0.1, 0.18, 0.3]} m={tm(K + 'lamp', null, { color: '#FFFFFF', rough: 0.08, metal: 0.2, env: 2.4, emissive: '#FFF6E0', emi: 0.25 })} r={0.04} /><RBox p={[2.35, 0.76, s * 0.81]} a={[0.1, 0.13, 0.09]} m={col('#F08A1E', 0.25)} r={0.03} /><RBox p={[-2.44, 0.95, s * 0.72]} a={[0.06, 0.4, 0.13]} m={col('#C81E1E', 0.2)} r={0.02} /></group>)}
    <group position={[1.635, 1.49, 0]} rotation-z={0.578}><RBox p={[0, 0, 0]} a={[0.05, 0.74, 1.46]} m={glass} r={0.02} />{[0.2, -0.45].map((z) => <RBox key={z} p={[0.035, -0.22, z]} a={[0.014, 0.018, 0.56]} m={black} r={0.005} rot={[0.35, 0, 0]} />)}</group>
    <RBox p={[-2.41, 1.5, 0]} a={[0.04, 0.6, 1.34]} m={glass} r={0.018} /><RBox p={[-2.46, 0.5, 0]} a={[0.16, 0.2, 1.72]} m={black} r={0.05} /><RBox p={[2.4, 0.5, 0]} a={[0.18, 0.22, 1.74]} m={black} r={0.06} />
    <RBox p={[2.395, 0.79, 0]} a={[0.04, 0.15, 0.82]} m={black} r={0.015} />{[0.75, 0.79, 0.83].map((y) => <RBox key={y} p={[2.42, y, 0]} a={[0.014, 0.012, 0.8]} m={chrome} r={0.004} />)}<RBox p={[2.5, 0.5, 0]} a={[0.012, 0.11, 0.5]} m={col('#F2D24A', 0.5)} r={0.005} /><RBox p={[-2.45, 0.76, 0]} a={[0.012, 0.11, 0.5]} m={col('#F2D24A', 0.5)} r={0.005} />
    {sign && [1, -1].map((s) => <mesh key={s} position={[0.35, 0.7, s * 0.885]} rotation-y={s > 0 ? 0 : Math.PI} material={tm(K + 'sign' + sign, ct(K + 'sign' + sign, 1024, 160, (g) => { g.fillStyle = '#FFE14A'; g.fillRect(0, 0, 1024, 160); g.fillStyle = '#17181A'; g.textAlign = 'center'; g.textBaseline = 'middle'; let z = 130; do { z -= 4; g.font = `900 ${z}px "Helvetica Neue", Arial, sans-serif`; } while (g.measureText(sign).width > 960); g.fillText(sign, 512, 86); }), { rough: 0.6 })}><planeGeometry args={[2.1, 0.33]} /></mesh>)}
    {rack && <group>{[-0.62, 0.62].map((z) => <Bend key={z} at={[[-1.9, 2.17, z], [-0.5, 2.17, z], [0.9, 2.17, z]]} r={0.018} m={black} />)}{[-1.9, -1.2, -0.5, 0.2, 0.9].map((x) => <group key={x}><Bend at={[[x, 2.17, -0.62], [x, 2.17, 0], [x, 2.17, 0.62]]} r={0.015} m={black} />{[-0.62, 0.62].map((z) => <Post key={z} p={[x, 1.98, z]} h={0.19} top={0.013} m={black} />)}</group>)}</group>}
  </group>;
};
export default Model;
