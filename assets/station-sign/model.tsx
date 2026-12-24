// The station board at the edge of a mining town: a long white board on two red posts with slanting legs, as at Kolmannskuppe.
import React from 'react';
import { V3, tm, ct } from '../../kit/core';
import { RBox, Post } from '../../kit/shapes';

const K = 'station-sign_';
const Model: React.FC<{ p?: V3; name?: string; w?: number; high?: number; old?: boolean; post?: string }> = ({ p = [0, 0, 0], name = 'Kolmannskuppe', w = 3.4, high = 1.7, old = false, post = '#7A2E24' }) => {
  const key = K + name + old, h = w * 0.235, face = tm(key, ct(key, 2048, 480, (g, r) => {
    g.fillStyle = '#F6F1E2'; g.fillRect(0, 0, 2048, 480); g.strokeStyle = '#2C2420'; g.lineWidth = 16; g.strokeRect(20, 20, 2008, 440); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2C2420'; let s = 330; do { s -= 6; g.font = `900 ${s}px "Old English Text MT", "Luminari", "Rockwell", Georgia, serif`; } while (g.measureText(name).width > 1780); g.fillText(name, 1024, 252);
    for (let i = 0; i < (old ? 420 : 90); i++) { g.fillStyle = r() < 0.5 ? 'rgba(150,92,44,.22)' : 'rgba(240,232,212,.5)'; g.fillRect(r() * 2048, r() * 480, 6 + r() * (old ? 90 : 40), 3 + r() * 9); }
  }), { rough: 0.75, noBump: true }), iron = tm(K + post, null, { color: post, rough: 0.7, metal: 0.15 }), back = tm(K + 'back', null, { color: '#D8CCB0', rough: 0.8 });
  return <group position={p}>
    {[-1, 1].map((s) => <group key={s}><Post p={[s * w * 0.4, 0, 0]} h={high + h} top={0.055} m={iron} sides={12} /><Post p={[s * w * 0.4, 0, -0.95]} r={[0.52, 0, 0]} h={1.75} top={0.04} m={iron} sides={10} /><mesh position={[s * w * 0.4, 0.002, 0]} scale={[0.26, 0.06, 0.24]} material={tm(K + 'sand', null, { color: '#D9A468', rough: 1 })} receiveShadow><sphereGeometry args={[1, 20, 8, 0, 6.3, 0, 1.57]} /></mesh></group>)}
    <RBox p={[0, high + h / 2, 0.08]} a={[w, h, 0.06]} m={back} r={0.012} /><mesh position={[0, high + h / 2, 0.1115]} material={face} receiveShadow><planeGeometry args={[w - 0.04, h - 0.04]} /></mesh>
    <RBox p={[0, high + h + 0.02, 0.07]} a={[w + 0.1, 0.05, 0.13]} m={iron} r={0.012} /><RBox p={[0, high - 0.02, 0.07]} a={[w + 0.1, 0.05, 0.13]} m={iron} r={0.012} />
  </group>;
};
export default Model;
