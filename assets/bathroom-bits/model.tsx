// Small things that lie around in a bathroom. kind picks one: basket, slippers, rolls, bottles, duck, brushes, towels, bucket.
import React from 'react';
import * as THREE from 'three';
import { col, V3 } from '../../kit/core';
import { Bend, Post, RBox, Turned } from '../../kit/shapes';
import { cloth, wood } from '../../kit/surfaces';

type Kind = 'basket' | 'slippers' | 'rolls' | 'bottles' | 'duck' | 'brushes' | 'towels' | 'bucket';
const Ball: React.FC<{ p: V3; r: number; m: THREE.Material; s?: V3 }> = ({ p, r, m, s = [1, 1, 1] }) => <mesh position={p} scale={s} material={m} castShadow receiveShadow><sphereGeometry args={[r, 28, 20]} /></mesh>;
const Model: React.FC<{ p?: V3; kind?: Kind; color?: string }> = ({ p = [0, 0, 0], kind = 'basket', color = '' }) => {
  const white = col('#FBFAF5', 0.9), c = (d: string, r = 0.5) => col(color || d, r);
  return <group position={p}>
    {kind === 'basket' && <><Turned p={[0, 0, 0]} line={[[0, 0], [0.2, 0], [0.215, 0.12], [0.235, 0.5], [0.25, 0.52], [0.22, 0.52], [0.2, 0.46], [0, 0.44]]} m={wood(color || '#C79A5E', 0.9)} />{Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[0, 0.06 + i * 0.065, 0]} rotation-x={Math.PI / 2} material={wood('#A87C44', 0.9)} castShadow><torusGeometry args={[0.206 + i * 0.0045, 0.011, 8, 40]} /></mesh>)}<Ball p={[-0.06, 0.5, 0.02]} r={0.14} s={[1, 0.55, 1]} m={cloth('#D9574A', '#F6EEDC', 12)} /><Ball p={[0.09, 0.5, -0.04]} r={0.12} s={[1, 0.6, 1]} m={cloth('#3E7FB0')} /><RBox p={[0.16, 0.42, 0.15]} a={[0.13, 0.26, 0.02]} m={cloth('#F0C04A')} r={0.009} rot={[0.12, 0.7, 0.1]} /></>}
    {kind === 'slippers' && [-0.075, 0.09].map((x, i) => <group key={x} position={[x, 0, i * 0.05]} rotation-y={i ? -0.35 : 0.12}><RBox p={[0, 0.014, 0]} a={[0.1, 0.028, 0.27]} m={col('#E9DCC4', 0.9)} r={0.013} /><Ball p={[0, 0.03, 0.06]} r={0.056} s={[1, 0.75, 1.25]} m={cloth(color || '#C8506A')} /></group>)}
    {kind === 'rolls' && [[-0.065, 0], [0.065, 0], [0, 1]].map(([x, l]) => <group key={x + '_' + l} position={[x, 0.06 + l * 0.108, 0]} rotation-x={Math.PI / 2}><mesh material={white} castShadow receiveShadow><cylinderGeometry args={[0.06, 0.06, 0.1, 28]} /></mesh><mesh material={col('#B89468', 0.95)}><cylinderGeometry args={[0.021, 0.021, 0.102, 20]} /></mesh></group>)}
    {kind === 'bottles' && [['#3E8A6A', 0.19, -0.1, 0.02], ['#E8A03A', 0.14, 0, -0.03], ['#7A5AA8', 0.22, 0.09, 0.02]].map(([k, h, x, z]) => <group key={String(k)}><Turned p={[x as number, 0, z as number]} line={[[0, 0], [0.036, 0], [0.038, 0.01], [0.038, (h as number) * 0.8], [0.016, (h as number) * 0.9], [0, (h as number) * 0.9]]} m={col(k as string, 0.35)} /><Post p={[x as number, (h as number) * 0.9, z as number]} h={0.035} top={0.017} m={white} /><RBox p={[x as number, (h as number) * 0.42, (z as number) + 0.037]} a={[0.045, 0.06, 0.004]} m={white} r={0.002} /></group>)}
    {kind === 'duck' && <><Ball p={[0, 0.045, 0]} r={0.06} s={[1.25, 0.75, 1]} m={c('#FFCE2E', 0.4)} /><Ball p={[0.035, 0.115, 0]} r={0.04} m={c('#FFCE2E', 0.4)} /><Ball p={[-0.07, 0.07, 0]} r={0.02} s={[1.3, 1, 1]} m={c('#FFCE2E', 0.4)} /><Ball p={[0.077, 0.108, 0]} r={0.016} s={[1.3, 0.5, 1.2]} m={col('#F0782A', 0.4)} />{[-1, 1].map((s) => <Ball key={s} p={[0.062, 0.127, s * 0.022]} r={0.0065} m={col('#1A1210', 0.2)} />)}</>}
    {kind === 'brushes' && <><Turned p={[0, 0, 0]} line={[[0, 0], [0.036, 0], [0.041, 0.095], [0.035, 0.095], [0.031, 0.012], [0, 0.012]]} m={c('#8FC4D8', 0.3)} />{[['#E8402A', -0.2], ['#2E8A5A', 0.22]].map(([k, a]) => <group key={String(k)} position={[(a as number) * 0.05, 0.012, 0]} rotation-z={-(a as number)}><RBox p={[0, 0.09, 0]} a={[0.011, 0.17, 0.008]} m={col(k as string, 0.4)} r={0.003} /><RBox p={[0, 0.162, 0.009]} a={[0.013, 0.03, 0.013]} m={white} r={0.003} /></group>)}</>}
    {kind === 'towels' && ['#D9574A', '#F2EAD6', '#2E7A8C', '#F0B84A'].map((k, i) => <RBox key={k} p={[(i % 2) * 0.012, 0.035 + i * 0.068, 0]} a={[0.36 - i * 0.012, 0.066, 0.26]} m={cloth(k, i % 2 ? undefined : '#F6EEDC', 14)} r={0.03} rot={[0, i * 0.05 - 0.08, 0]} />)}
    {kind === 'bucket' && <><Turned p={[0, 0, 0]} line={[[0, 0], [0.11, 0], [0.15, 0.25], [0.16, 0.26], [0.14, 0.26], [0.11, 0.04], [0, 0.04]]} m={c('#3E8AC0', 0.45)} /><Bend at={[[-0.15, 0.24, 0], [-0.13, 0.36, 0.05], [0, 0.42, 0.07], [0.13, 0.36, 0.05], [0.15, 0.24, 0]]} r={0.006} m={col('#C9CDD2', 0.3, 0.6)} /><RBox p={[0.05, 0.27, 0.1]} a={[0.16, 0.02, 0.12]} m={cloth('#E8C24A')} r={0.009} rot={[0.9, 0.2, 0]} /></>}
  </group>;
};
export default Model;
