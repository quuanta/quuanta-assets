// A double bed seen from its foot. People sit or lie at z 0, between the pillows and the blanket.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { Post, RBox, Shape } from '../../kit/shapes';
import { cloth, patchwork, wood } from '../../kit/surfaces';

const W = 1.12;
// the blanket: up over two pairs of legs, then down at the sides and the foot
const cover = (from: number, to: number, lift: number, legs: number) => { const nx = 80, nz = 60, g = new THREE.PlaneGeometry(1, 1, nx, nz), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i) * 2, v = 0.5 - a.getY(i), out = Math.max(0, Math.abs(u) - 0.82) / 0.18, end = to > 1 ? Math.max(0, v - 0.8) / 0.2 : 0, x = Math.sign(u) * (Math.min(1, Math.abs(u) / 0.82) * W + out * 0.05), z = from + (to - from) * Math.min(1, v / (to > 1 ? 0.8 : 1)) + end * 0.05, leg = Math.exp(-(((Math.abs(x) - 0.47) / 0.21) ** 2)) * (0.1 + 0.07 * Math.exp(-(((z - 0.75) / 0.25) ** 2))) * legs * Math.max(0, 1 - Math.max(0, z - 1.2) / 0.5), fold = Math.sin(x * 9 + z * 4) * 0.008 + Math.sin(z * 11 - x * 3) * 0.006, y = 0.47 + lift + leg + fold; a.setXYZ(i, x + out * Math.sin(z * 14) * 0.02, Math.max(0.012, y - out * 0.34 - end * (y - 0.12) * (1 - out * 0.4) + end * Math.sin(x * 13) * 0.004), z + end * Math.sin(x * 15) * 0.02); } g.computeVertexNormals(); return g; };
const Model: React.FC<{ p?: V3; color?: string; sheet?: string; frame?: string }> = ({ p = [0, 0, 0], color = '', sheet = '#F6F0E4', frame = '#8A5630' }) => {
  const w = wood(frame), S = cloth(sheet), C = useMemo(() => { const m = (color ? cloth(color) : patchwork()).clone(); m.side = THREE.DoubleSide; return m; }, [color]), F = useMemo(() => { const m = cloth(sheet).clone(); m.side = THREE.DoubleSide; return m; }, [sheet]), top = useMemo(() => cover(0.16, 1.75, 0.02, 1), []), hem = useMemo(() => cover(0.09, 0.32, 0.035, 0.9), []);
  return <group position={p}>
    <RBox p={[0, 0.78, -0.36]} a={[2.2, 0.86, 0.09]} m={w} r={0.04} /><RBox p={[0, 1.22, -0.36]} a={[2.34, 0.1, 0.14]} m={w} r={0.045} />{[-0.55, 0.55].map((x) => <RBox key={x} p={[x, 0.84, -0.305]} a={[0.94, 0.56, 0.03]} m={wood('#' + new THREE.Color(frame).multiplyScalar(1.16).getHexString())} r={0.015} />)}{[-1.13, 1.13].map((x) => <group key={x}><Post p={[x, 0, -0.36]} h={1.3} top={0.06} m={w} /><Post p={[x * 0.94, 0, 1.68]} h={0.2} top={0.045} m={w} /></group>)}
    <RBox p={[0, 0.22, 0.68]} a={[2.14, 0.14, 2.0]} m={w} r={0.04} /><RBox p={[0, 0.37, 0.68]} a={[2.1, 0.2, 1.98]} m={S} r={0.08} />
    {[-0.5, 0.5].map((x) => <RBox key={x} p={[x, 0.76, -0.2]} a={[0.86, 0.52, 0.17]} m={cloth('#FFFFFF')} r={0.083} rot={[-0.14, 0, x * 0.05]} />)}
    <Shape g={top} m={C} /><Shape g={hem} m={F} />
  </group>;
};
export default Model;
