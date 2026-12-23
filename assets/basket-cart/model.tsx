// Goldman's folding basket carrier, 1937: a folding chair on wheels with two loose wire baskets. From patent 2,155,896 and photos.
// Rolls toward +x, handle at -x (0.95 m). fold 0-1 closes the X frame. chair = the wooden folding chair it began as; wheels, b1, b2 build it up (0-1).
import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { RBox } from '../../kit/shapes';
import { Heap, Rod, WireBasket } from '../../kit/goods';
const K = 'basket-cart1_';
const BasketCart: React.FC<{ p?: V3; r?: number; fold?: number; chair?: boolean; wheels?: number; b1?: number; b2?: number; load?: number; load2?: number; seed?: number; spin?: number; roll?: number }> = ({ p = [0, 0, 0], r = 0, fold = 0, chair = false, wheels = 1, b1 = 1, b2 = 1, load = 0, load2 = 0, seed = 0, spin = 0, roll = 0 }) => {
  const steel = chair ? tm(K + 'wood', null, { color: '#9A5E30', rough: 0.55 }) : tm(K + 'steel', null, { color: '#3A3E48', rough: 0.35, metal: 0.45, env: 1.8 }), red = tm(K + 'grip', null, { color: '#C8322A', rough: 0.5 }), tyre = tm(K + 'tyre', null, { color: '#26242A', rough: 0.9 }), hub = tm(K + 'hub', null, { color: '#C8CCD4', rough: 0.3, metal: 0.6, env: 2 }), slat = tm(K + 'slat', null, { color: '#B87840', rough: 0.5 });
  const a = 0.6 * (1 - fold) + 0.05, wr = 0.055 * wheels, Lb = 0.5, La = chair ? 0.5 : 0.64, Lc = chair ? 0.06 : 0.3, py = Lb * Math.cos(a) + wr, s = Math.sin(a), c = Math.cos(a), Z = 0.23, tk = chair ? 0.017 : 0.0125;
  const front: [number, number] = [s * Lb, py - c * Lb], top: [number, number] = [-s * La, py + c * La], back: [number, number] = [-s * Lb, py - c * Lb], rackF: [number, number] = [s * Lc, py + c * Lc], seatY = chair ? py + 0.05 : py + 0.2, tilt = -fold * 1.35, shade = 1 - fold;
  const Wheel = ({ x, y, z }: { x: number; y: number; z: number }) => (wheels <= 0.02 ? null : <group position={[x, y - 0.002, z]} scale={wheels}><mesh material={tyre} castShadow><torusGeometry args={[0.042, 0.014, 10, 24]} /></mesh><mesh material={hub} rotation={[Math.PI / 2, 0, spin]}><cylinderGeometry args={[0.034, 0.034, 0.014, 6]} /></mesh></group>);
  return <group position={p} rotation={[roll, r, 0]}>
    {[-1, 1].map((q) => <group key={q}><Rod a={[front[0], front[1], q * Z]} b={[top[0], top[1], q * Z]} r={tk} m={steel} /><Rod a={[back[0], back[1], q * (Z - 0.035)]} b={[rackF[0], rackF[1], q * (Z - 0.035)]} r={tk} m={steel} /><mesh position={[0, py, q * (Z + 0.006)]} rotation={[Math.PI / 2, 0, 0]} material={hub}><cylinderGeometry args={[0.014, 0.014, 0.03, 12]} /></mesh>
      <Wheel x={front[0]} y={front[1]} z={q * Z} /><Wheel x={back[0]} y={back[1]} z={q * (Z - 0.035)} /></group>)}
    {chair ? <>{[0.72, 0.98].map((u) => <RBox key={u} p={[top[0] * u, py + (top[1] - py) * u, 0]} a={[0.018, u > 0.9 ? 0.09 : 0.06, Z * 2]} m={slat} r={0.008} rot={[0, 0, a]} />)}<group position={[0, seatY, 0]} rotation={[0, 0, tilt]}>{[-0.15, -0.075, 0, 0.075, 0.15].map((x) => <RBox key={x} p={[x, 0, 0]} a={[0.064, 0.02, Z * 2 - 0.02]} m={slat} r={0.008} />)}</group></>
      : <Rod a={[top[0], top[1], -Z - 0.01]} b={[top[0], top[1], Z + 0.01]} r={0.019} m={red} />}
    <Rod a={[front[0], front[1] + 0.05, -Z]} b={[front[0], front[1] + 0.05, Z]} r={tk * 0.8} m={steel} /><Rod a={[back[0], back[1] + 0.05, -Z]} b={[back[0], back[1] + 0.05, Z]} r={tk * 0.8} m={steel} />
    {!chair && <><group position={[0, seatY - 0.012, 0]} rotation={[0, 0, tilt]}>{[-0.15, 0, 0.15].map((x) => <Rod key={x} a={[x, 0, -Z]} b={[x, 0, Z]} r={0.008} m={steel} />)}{[-1, 1].map((q) => <Rod key={q} a={[-0.2, 0, q * (Z - 0.02)]} b={[0.22, 0, q * (Z - 0.02)]} r={0.009} m={steel} />)}</group><group position={[0, 0.13 + wr * 0.4, 0]} rotation={[0, 0, tilt]}>{[-1, 1].map((q) => <Rod key={q} a={[-0.27 * shade, 0, q * (Z - 0.04)]} b={[0.27 * shade, 0, q * (Z - 0.04)]} r={0.009} m={steel} />)}</group></>}
    {b1 > 0 && <group position={[0.01, seatY + 0.012 + 0.5 * (1 - b1) ** 2, 0]} rotation={[0, 0, tilt * 0.8]}><WireBasket w={0.42} d={0.36} h={0.2} /><Heap n={load} w={0.42} d={0.36} seed={seed} /></group>}
    {b2 > 0 && <group position={[0.02 - 0.7 * (1 - b2) ** 2, 0.145 + wr * 0.4, 0]} rotation={[0, 0, tilt * 0.8]}><WireBasket w={0.4} d={0.34} h={0.17} /><Heap n={load2} w={0.4} d={0.34} seed={seed + 5} s={0.85} /></group>}
  </group>;
};
export default BasketCart;
