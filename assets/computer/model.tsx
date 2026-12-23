// Desktop computer
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col } from '../../kit/core';
import { RBox, Bend, Turned, Sheet, Many } from '../../kit/shapes';

const K = 'computer_';
const Model: React.FC<{ p?: V3; on?: boolean }> = ({ p = [0, 0, 0], on = true }) => {
  const black = col('#1B1D1F', 0.45), grey = col('#33373A', 0.5), key = useMemo(() => new THREE.BoxGeometry(0.0155, 0.006, 0.0155), []);
  return <group position={p}>
    <Turned p={[0, 0, -0.1]} line={[[0, 0], [0.11, 0], [0.112, 0.006], [0.1, 0.012], [0, 0.014]]} m={grey} s={[1, 1, 0.8]} /><RBox p={[0, 0.13, -0.125]} a={[0.045, 0.25, 0.02]} m={grey} r={0.007} rot={[-0.06, 0, 0]} /><RBox p={[0, 0.3, -0.105]} a={[0.56, 0.34, 0.028]} m={black} r={0.01} /><RBox p={[0, 0.3, -0.125]} a={[0.36, 0.2, 0.03]} m={black} r={0.012} />
    <Sheet p={[0, 0.306, -0.0902]} w={0.535} h={0.302} m={tm(K + on, ct(K + on, 1024, 576, (g, r) => { g.fillStyle = on ? '#F4F6F7' : '#0C0E10'; g.fillRect(0, 0, 1024, 576); if (!on) return; g.fillStyle = '#17313E'; g.fillRect(0, 0, 170, 576); g.fillStyle = '#E2602F'; g.fillRect(24, 26, 70, 26); for (let i = 0; i < 7; i++) { g.fillStyle = i === 1 ? '#2E5A6E' : 'rgba(255,255,255,0.14)'; g.fillRect(16, 86 + i * 44, 138, 28); } g.fillStyle = '#17313E'; g.font = '800 40px "Helvetica Neue", Arial'; g.fillText('Sales this month', 206, 66); for (let i = 0; i < 3; i++) { g.fillStyle = '#FFFFFF'; g.fillRect(206 + i * 266, 92, 250, 92); g.fillStyle = ['#E2602F', '#2E8A6A', '#2E6AA8'][i]; g.fillRect(226 + i * 266, 112, 120, 24); g.fillStyle = '#C4CCD0'; g.fillRect(226 + i * 266, 150, 170, 12); } g.fillStyle = '#FFFFFF'; g.fillRect(206, 204, 782, 344); for (let i = 0; i < 12; i++) { const h = 60 + i * 16 + r() * 50; g.fillStyle = i === 11 ? '#E2602F' : '#8AB4C4'; g.fillRect(236 + i * 61, 520 - h, 40, h); } }), { rough: 0.25, noBump: true, emissive: '#FFFFFF', emi: on ? 0.55 : 0, emiMap: true })} />
    <RBox p={[-0.03, 0.009, 0.14]} a={[0.43, 0.014, 0.135]} m={black} r={0.006} rot={[0.05, 0, 0]} /><Many n={105} g={key} m={grey} put={(i, o) => { const r = Math.floor(i / 21), c = i % 21; o.position.set(-0.23 + c * 0.02 + (c > 14 ? 0.006 : 0), 0.0205 - r * -0.0000 + (2 - r) * 0.0012, 0.092 + r * 0.0225); o.rotation.x = 0.05; }} />
    <mesh position={[0.27, 0.006, 0.15]} scale={[0.03, 0.022, 0.05]} material={black} castShadow><sphereGeometry args={[1, 28, 16, 0, 6.3, 0, 1.75]} /></mesh><Bend at={[[0.27, 0.006, 0.1], [0.25, 0.005, 0.02], [0.2, 0.005, -0.12]]} r={0.0018} m={black} />
  </group>;
};
export default Model;
