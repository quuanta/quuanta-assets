// Road name and warning sign
import React from 'react';
import { V3, tm, ct, col } from '../../kit/core';
import { RBox, Post, Sheet } from '../../kit/shapes';

const K = 'road-sign_';
const Model: React.FC<{ p?: V3; text?: string }> = ({ p = [0, 0, 0], text = '!' }) => {
  const face = tm(K + text, ct(K + text, 512, 512, (g) => { g.clearRect(0, 0, 512, 512); g.lineJoin = 'round'; const tri = (r: number, c: string) => { g.fillStyle = g.strokeStyle = c; g.lineWidth = 34; g.beginPath(); for (let i = 0; i < 3; i++) g.lineTo(256 + Math.sin(i * 2.094) * r, 300 - Math.cos(i * 2.094) * r); g.closePath(); g.fill(); g.stroke(); }; tri(232, '#C8221E'); tri(140, '#FBFAF4'); g.fillStyle = '#17191B'; g.textAlign = 'center'; g.font = '900 170px "Helvetica Neue", Arial, sans-serif'; g.fillText(text, 256, 366); }), { rough: 0.5, noBump: true, alpha: 0.5 }), back = tm(K + 'back', ct(K + 'back', 512, 512, (g) => { g.lineJoin = 'round'; g.fillStyle = g.strokeStyle = '#9AA1A6'; g.lineWidth = 34; g.beginPath(); for (let i = 0; i < 3; i++) g.lineTo(256 + Math.sin(i * 2.094) * 232, 300 - Math.cos(i * 2.094) * 232); g.closePath(); g.fill(); g.stroke(); }), { rough: 0.5, noBump: true, alpha: 0.5 });
  return <group position={p}>
    <Post p={[0, 0, 0]} h={2.85} top={0.035} m={col('#9AA1A6', 0.4, 0.5)} /><Sheet p={[0, 2.4, 0.045]} w={0.95} h={0.95} m={face} /><Sheet p={[0, 2.4, 0.04]} w={0.95} h={0.95} m={back} r={[0, Math.PI, 0]} />
    {[2.18, 2.5].map((y) => <RBox key={y} p={[0, y, 0]} a={[0.13, 0.035, 0.085]} m={col('#7C858B', 0.4, 0.5)} r={0.008} />)}
  </group>;
};
export default Model;
