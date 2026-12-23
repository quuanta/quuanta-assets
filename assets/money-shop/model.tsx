// Mobile money shop, Kenya: a small roadside shop painted green from ground to roof, with the name painted downwards on the wall.
import React from 'react';
import * as THREE from 'three';
import { V3, ct, tm, col } from '../../kit/core';
import { RBox, Post, Sheet } from '../../kit/shapes';
import { plaster, concrete, tinSheet, wood } from '../../kit/surfaces';

const K = 'money-shop_', F = '"Arial Rounded MT Bold", "Arial Black", "Helvetica Neue", Arial, "Liberation Sans", sans-serif';
const Model: React.FC<{ p?: V3; color?: string; name?: string; board?: string; open?: boolean }> = ({ p = [0, 0, 0], color = '#2FA136', name = 'M-PESA', board = 'SEND MONEY HERE', open = true }) => {
  const wall = plaster(color), dark = col('#1F7A2A', 0.55), bar = col('#E9ECE6', 0.45, 0.3), inside = col('#33241C', 0.95), frame = col('#F2F0E6', 0.6);
  const down = tm(K + 'd' + name + color, ct(K + 'd' + name + color, 256, 1536, (g) => { g.fillStyle = color; g.fillRect(0, 0, 256, 1536); g.fillStyle = '#FFFFFF'; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = [...name], s = 1440 / L.length; L.forEach((c, i) => { const y = 48 + s * (i + 0.5); if (c === '-') { g.fillStyle = '#E2231A'; g.save(); g.translate(128, y); g.rotate(-0.25); g.fillRect(-62, -22, 124, 44); g.restore(); g.fillStyle = '#FFFFFF'; } else { g.font = `900 ${Math.min(250, s * 0.98)}px ${F}`; g.fillText(c, 128, y); } }); }), { rough: 0.85 });
  const top = tm(K + 't' + board, ct(K + 't' + board, 1536, 256, (g) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1536, 256); g.fillStyle = '#E2231A'; g.fillRect(0, 214, 1536, 42); g.fillStyle = '#1B8A2B'; g.textAlign = 'center'; g.textBaseline = 'middle'; let z = 170; g.font = `900 ${z}px ${F}`; while (g.measureText(board).width > 1440) { z -= 4; g.font = `900 ${z}px ${F}`; } g.fillText(board, 768, 112); }), { rough: 0.6 });
  const goods = ['#D8322A', '#F2C230', '#2A62B8', '#F4F0E4', '#E8782A', '#3A9A4A'];
  return <group position={p}>
    <RBox p={[0, 0.09, 0.35]} a={[4.5, 0.18, 3.5]} m={concrete()} r={0.03} />
    <RBox p={[0, 1.5, -1.1]} a={[4.2, 2.7, 0.14]} m={wall} r={0.02} />{[-1, 1].map((s) => <RBox key={s} p={[s * 2.03, 1.5, 0]} a={[0.14, 2.7, 2.2]} m={wall} r={0.02} />)}
    {/* the front, built round a serving window and a door */}
    <RBox p={[-1.55, 1.5, 1.05]} a={[1.1, 2.7, 0.16]} m={wall} r={0.02} /><RBox p={[0.62, 1.5, 1.05]} a={[0.56, 2.7, 0.16]} m={wall} r={0.02} /><RBox p={[1.9, 1.5, 1.05]} a={[0.4, 2.7, 0.16]} m={wall} r={0.02} />
    <RBox p={[-0.33, 0.68, 1.05]} a={[1.36, 1.06, 0.16]} m={wall} r={0.02} /><RBox p={[0.45, 2.58, 1.05]} a={[2.92, 0.54, 0.16]} m={wall} r={0.02} />
    <RBox p={[0, 0.42, 1.14]} a={[4.2, 0.48, 0.03]} m={dark} r={0.008} />
    <RBox p={[-0.33, 1.24, 1.2]} a={[1.46, 0.07, 0.46]} m={wood('#A8703E')} r={0.015} />{[-1, 1].map((s) => <RBox key={s} p={[-0.33 + s * 0.68, 1.77, 1.14]} a={[0.07, 1.08, 0.08]} m={frame} r={0.012} />)}<RBox p={[-0.33, 2.29, 1.14]} a={[1.43, 0.07, 0.08]} m={frame} r={0.012} />
    {(open ? [-0.52, 0.52] : [-0.5, -0.3, -0.1, 0.1, 0.3, 0.5]).map((x) => <Post key={x} p={[-0.33 + x, 1.27, 1.1]} h={1.0} top={0.013} m={bar} />)}{!open && [1.55, 1.95].map((y) => <RBox key={y} p={[-0.33, y, 1.1]} a={[1.3, 0.025, 0.025]} m={bar} r={0.008} />)}
    {/* shelves with goods inside */}
    <RBox p={[0, 1.5, -0.98]} a={[3.9, 2.6, 0.05]} m={inside} r={0.01} />{[1.3, 1.75, 2.2].map((y, k) => <group key={y}><RBox p={[-0.33, y, -0.72]} a={[1.9, 0.04, 0.34]} m={wood('#8A5E38')} r={0.008} />{Array.from({ length: 9 }, (_, i) => <RBox key={i} p={[-1.17 + i * 0.21, y + 0.15, -0.68]} a={[0.15, 0.26 - ((i + k) % 3) * 0.04, 0.16]} m={col(goods[(i * 2 + k) % 6], 0.55)} r={0.02} />)}</group>)}
    {/* steel door */}
    <RBox p={[1.3, 1.24, 1.02]} a={[0.8, 2.12, 0.07]} m={dark} r={0.015} />{[0.72, 1.76].map((y) => <RBox key={y} p={[1.3, y, 1.065]} a={[0.6, 0.86, 0.03]} m={col('#38B244', 0.5, 0.1)} r={0.012} />)}<RBox p={[1.0, 1.24, 1.09]} a={[0.05, 0.16, 0.05]} m={bar} r={0.012} />
    <Sheet p={[-1.55, 1.68, 1.136]} w={0.4} h={2.05} m={down} /><Sheet p={[0.62, 1.68, 1.136]} w={0.4} h={2.05} m={down} />
    <group position={[0, 3.12, 1.5]} rotation-x={-0.06}><RBox p={[0, 0, -0.04]} a={[3.7, 0.62, 0.06]} m={frame} r={0.015} /><Sheet p={[0, 0, 0]} w={3.6} h={0.55} m={top} /></group>
    {[-1.6, 1.6].map((x) => <Post key={x} p={[x, 2.72, 1.42]} h={0.4} top={0.025} m={bar} />)}
    <group position={[0, 2.86, 0.2]} rotation-x={0.07}><mesh material={tinSheet('#B9B4A8', [3, 1])} castShadow receiveShadow><boxGeometry args={[4.7, 0.035, 3.3]} /></mesh></group>{[-1.9, -0.63, 0.63, 1.9].map((x) => <RBox key={x} p={[x, 2.76, 0.25]} a={[0.07, 0.1, 3.0]} m={wood('#6E4A2E')} r={0.01} rot={[0.07, 0, 0]} />)}
  </group>;
};
export default Model;
