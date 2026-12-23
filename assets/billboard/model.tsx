// Roadside billboard
import React from 'react';
import { V3, tm, ct, col } from '../../kit/core';
import { RBox, Post, Bend, Sheet } from '../../kit/shapes';
import { concrete } from '../../kit/surfaces';

const K = 'billboard_';
const Model: React.FC<{ p?: V3; text?: string; small?: string; color?: string; ink?: string }> = ({ p = [0, 0, 0], text = 'YOUR AD HERE', small = 'CALL 061 555 0100', color = '#E2602F', ink = '#FFF6E2' }) => {
  const steel = col('#6A7278', 0.5, 0.5), face = tm(K + text + small + color, ct(K + text + small + color, 1536, 768, (g) => { g.fillStyle = color; g.fillRect(0, 0, 1536, 768); g.fillStyle = 'rgba(255,255,255,0.13)'; g.beginPath(); g.arc(1250, 640, 430, 0, 7); g.fill(); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = 250; do { s -= 6; g.font = `900 ${s}px "Helvetica Neue", Arial, sans-serif`; } while (g.measureText(text).width > 1380); g.fillText(text, 768, 340); g.font = '700 84px "Helvetica Neue", Arial, sans-serif'; g.fillText(small, 768, 590); }), { rough: 0.7, noBump: true });
  return <group position={p}>
    {[-1.9, 1.9].map((x) => <group key={x}><RBox p={[x, 0.15, 0]} a={[0.7, 0.3, 0.7]} m={concrete()} r={0.04} /><Post p={[x, 0.2, -0.12]} h={5.9} top={0.12} foot={0.15} m={steel} /></group>)}
    <RBox p={[0, 4.6, 0.08]} a={[6.3, 3.3, 0.16]} m={steel} r={0.03} /><Sheet p={[0, 4.6, 0.172]} w={6.1} h={3.05} m={face} />
    <RBox p={[0, 2.78, 0.45]} a={[6.3, 0.05, 0.7]} m={steel} r={0.01} />{[-2.2, -0.75, 0.75, 2.2].map((x) => <group key={x}><Bend at={[[x, 2.8, 0.7], [x, 2.75, 1.1], [x, 2.95, 1.35]]} r={0.022} m={steel} /><RBox p={[x, 3.0, 1.33]} a={[0.3, 0.12, 0.16]} m={col('#33393D', 0.5, 0.4)} r={0.03} rot={[-0.9, 0, 0]} /></group>)}
  </group>;
};
export default Model;
