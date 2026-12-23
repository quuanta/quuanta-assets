// A car seen through its windscreen: put people at z 0 (front seats) and z -0.62 (back seat). The bonnet hides their legs.
import React from 'react';
import * as THREE from 'three';
import { col, V3 } from '../../kit/core';
import { Bend, Post, RBox } from '../../kit/shapes';
import { cloth, paintwork } from '../../kit/surfaces';

const glass = new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.13, depthWrite: false, toneMapped: false });
const streak = (x: number, w: number) => { const s = new THREE.Shape(); s.moveTo(x, 0.68); s.lineTo(x + w, 0.68); s.lineTo(x + w + 0.42, 1.88); s.lineTo(x + 0.42, 1.88); s.closePath(); return new THREE.ShapeGeometry(s); };
const A = streak(0.2, 0.2), B = streak(0.48, 0.07);
const Model: React.FC<{ p?: V3; color?: string; seat?: string; taxi?: boolean; plate?: boolean }> = ({ p = [0, 0, 0], color = '#3E78B8', seat = '#6E6A78', taxi = false, plate = true }) => {
  const c = paintwork(color), d = paintwork('#' + new THREE.Color(color).multiplyScalar(0.72).getHexString()), black = col('#22222A', 0.8), dash = col('#3A3844', 0.8), s = cloth(seat, '#' + new THREE.Color(seat).multiplyScalar(1.12).getHexString(), 12), s2 = col('#' + new THREE.Color(seat).multiplyScalar(0.82).getHexString(), 0.9), chrome = col('#D8DCE0', 0.3, 0.3), lamp = col('#FFF4CC', 0.25), amber = col('#F08A28', 0.4);
  return <group position={p}>
    {/* floor, sills and doors */}
    <RBox p={[0, 0.27, -0.45]} a={[2.02, 0.1, 1.9]} m={black} r={0.03} />{[-1, 1].map((x) => <group key={x}><RBox p={[x * 1.04, 0.5, -0.45]} a={[0.12, 0.5, 1.9]} m={c} r={0.05} /><RBox p={[x * 1.3, 0.86, 0.3]} a={[0.22, 0.17, 0.12]} m={c} r={0.05} /><RBox p={[x * 1.13, 0.8, 0.3]} a={[0.2, 0.04, 0.05]} m={black} r={0.02} /></group>)}
    {/* seats */}
    <RBox p={[0, 0.7, -0.96]} a={[1.78, 0.66, 0.2]} m={s2} r={0.08} />{[-0.47, 0.47].map((x) => <group key={x}><RBox p={[x, 0.68, -0.17]} a={[0.66, 0.74, 0.16]} m={s} r={0.08} /><RBox p={[x, 1.17, -0.18]} a={[0.36, 0.22, 0.12]} m={s} r={0.06} /><RBox p={[x, 0.42, 0.06]} a={[0.68, 0.14, 0.5]} m={s2} r={0.06} /></group>)}
    {/* roof and its posts */}
    <RBox p={[0, 2.0, -0.5]} a={[1.96, 0.12, 1.5]} m={c} r={0.055} /><RBox p={[0, 1.92, 0.24]} a={[1.86, 0.07, 0.08]} m={d} r={0.03} />{[-1, 1].map((x) => <group key={x}><Bend at={[[x * 1.05, 0.66, 0.56], [x * 1.0, 1.25, 0.42], [x * 0.92, 1.97, 0.22]]} r={0.05} m={c} /><Bend at={[[x * 1.03, 0.7, -0.5], [x * 0.98, 1.25, -0.52], [x * 0.92, 1.97, -0.54]]} r={0.045} m={d} /><Bend at={[[x * 1.0, 0.7, -1.4], [x * 0.95, 1.25, -1.32], [x * 0.9, 1.97, -1.2]]} r={0.055} m={d} /></group>)}
    <RBox p={[0, 1.79, 0.2]} a={[0.32, 0.1, 0.05]} m={black} r={0.03} /><Post p={[0, 1.83, 0.21]} h={0.12} top={0.014} m={black} />
    {/* dashboard and steering wheel: the driver sits on the car's right */}
    <RBox p={[0, 0.58, 0.46]} a={[1.98, 0.2, 0.3]} m={dash} r={0.07} /><RBox p={[-0.47, 0.66, 0.46]} a={[0.42, 0.09, 0.2]} m={dash} r={0.04} /><mesh position={[-0.47, 0.72, 0.37]} rotation-x={-0.32} material={black} castShadow><torusGeometry args={[0.185, 0.026, 12, 40]} /></mesh><RBox p={[-0.47, 0.72, 0.37]} a={[0.34, 0.045, 0.03]} m={black} r={0.015} rot={[-0.32, 0, 0]} /><mesh position={[-0.47, 0.72, 0.38]} rotation-x={Math.PI / 2 - 0.32} material={dash}><cylinderGeometry args={[0.06, 0.06, 0.04, 24]} /></mesh>
    {/* bonnet, wings, grille, lamps */}
    <RBox p={[0, 0.5, 1.02]} a={[1.9, 0.3, 1.02]} m={c} r={0.13} rot={[0.07, 0, 0]} />{[-0.62, 0.62].map((x) => <RBox key={x} p={[x, 0.648, 0.98]} a={[0.03, 0.03, 0.8]} m={d} r={0.012} rot={[0.07, 0, 0]} />)}{[-1, 1].map((x) => <group key={x}><RBox p={[x * 0.98, 0.42, 1.0]} a={[0.26, 0.42, 1.12]} m={c} r={0.11} /><RBox p={[x * 0.84, 0.44, 1.55]} a={[0.3, 0.2, 0.08]} m={lamp} r={0.05} /><RBox p={[x * 1.05, 0.44, 1.53]} a={[0.1, 0.18, 0.08]} m={amber} r={0.03} /><mesh position={[x * 0.94, 0.24, 1.08]} rotation-z={Math.PI / 2} material={black} castShadow><cylinderGeometry args={[0.24, 0.24, 0.2, 32]} /></mesh></group>)}
    <RBox p={[0, 0.36, 1.5]} a={[2.0, 0.34, 0.1]} m={c} r={0.05} /><RBox p={[0, 0.44, 1.55]} a={[1.22, 0.16, 0.05]} m={black} r={0.03} />{[0.4, 0.44, 0.48].map((y) => <RBox key={y} p={[0, y, 1.58]} a={[1.16, 0.014, 0.02]} m={chrome} r={0.006} />)}<RBox p={[0, 0.22, 1.58]} a={[2.16, 0.14, 0.16]} m={black} r={0.06} />{plate && <RBox p={[0, 0.23, 1.67]} a={[0.44, 0.11, 0.02]} m={col('#F2C83A', 0.5)} r={0.015} />}
    {/* wipers and the shine on the glass */}
    {[-0.25, 0.7].map((x) => <Bend key={x} at={[[x, 0.7, 0.56], [x - 0.3, 0.74, 0.55], [x - 0.6, 0.76, 0.54]]} r={0.012} m={black} />)}<mesh geometry={A} material={glass} position={[0, 0, 0.45]} /><mesh geometry={B} material={glass} position={[0, 0, 0.45]} />
    {taxi && <RBox p={[0, 2.15, -0.3]} a={[0.52, 0.18, 0.18]} m={col('#FFE27A', 0.5)} r={0.05} />}
  </group>;
};
export default Model;
