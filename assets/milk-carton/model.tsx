// A litre of milk with its date on the front. When it goes sour, green smell curls out of the top and it swells.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, gm, glowTex, rnd } from '../../kit/core';
import { RBox, Post, Bend, Turned } from '../../kit/shapes';
const F = (s: number) => `900 ${s}px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif`;
const fit = (g: CanvasRenderingContext2D, t: string, x: number, y: number, big: number, w: number, c: string) => { let s = big; g.font = F(s); while (g.measureText(t).width > w && s > 10) { s -= 4; g.font = F(s); } g.fillStyle = c; g.fillText(t, x, y); };

const K = 'milk-carton_';
const Model: React.FC<{ p?: V3; day?: string; sour?: number }> = ({ p = [0, 0, 0], day = 'SUNDAY', sour = -1 }) => {
  const box = useRef<THREE.Group>(null), smell = useRef<THREE.Group>(null), paint = tm(K + 'p', null, { color: '#F6F8F8', rough: 0.5 }), blue = tm(K + 'b', null, { color: '#2A6FB8', rough: 0.5 });
  const roof = useMemo(() => { const g = new THREE.BufferGeometry(), w = 0.0475, h = 0.036; const v = [[-w, 0, w], [w, 0, w], [w, h, 0], [-w, h, 0], [w, 0, -w], [-w, 0, -w], [-w, h, 0], [w, h, 0], [w, 0, w], [w, 0, -w], [w * 0.55, h, 0], [-w, 0, -w], [-w, 0, w], [-w * 0.55, h, 0]].flat(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 11, 12, 13]); g.computeVertexNormals(); return g; }, []);
  const label = tm(K + 'l' + day, ct(K + 'l' + day, 512, 1000, (g) => { g.fillStyle = '#F6F8F8'; g.fillRect(0, 0, 512, 1000); g.fillStyle = '#2A6FB8'; g.beginPath(); g.moveTo(0, 0); g.lineTo(512, 0); g.lineTo(512, 400); g.bezierCurveTo(360, 500, 160, 330, 0, 450); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'MILK', 256, 215, 210, 430, '#FFFFFF'); g.fillStyle = '#F6D21E'; g.beginPath(); g.roundRect(36, 560, 440, 330, 30); g.fill(); fit(g, 'BEST BEFORE', 256, 645, 80, 390, '#1A161C'); fit(g, day, 256, 785, 130, 390, '#D8301E'); }), { rough: 0.5, noBump: true }), green = tm(K + 'g', null, { color: '#8CC63E', emissive: '#6CA82A', emi: 0.35, rough: 0.9 });
  const step = (t: number) => { if (sour < 0) return; const q = Math.max(0, t - sour), on = t > sour; if (box.current) { const s = on ? 1 + 0.07 * Math.min(1, q * 3) + 0.015 * Math.sin(t * 9) : 1; box.current.scale.set(s, 1, s); box.current.rotation.z = on ? 0.03 * Math.sin(t * 11) : 0; } if (smell.current) { smell.current.visible = on; smell.current.children.forEach((c, i) => { c.position.y = 0.245 + ((q * 0.05 + i * 0.012) % 0.05); c.position.x = (i - 1) * 0.03 + 0.005 * Math.sin(t * 4 + i * 2); }); } };
  return <group position={p} userData={{ step }}><group ref={box}><RBox p={[0, 0.1, 0]} a={[0.095, 0.2, 0.095]} m={paint} r={0.003} /><mesh position={[0, 0.1, 0.0478]} material={label}><planeGeometry args={[0.092, 0.194]} /></mesh><mesh geometry={roof} position={[0, 0.199, 0]} material={blue} castShadow /><RBox p={[0, 0.243, 0]} a={[0.095, 0.02, 0.005]} m={paint} r={0.001} /></group>
    <group ref={smell} visible={false}>{[0, 1, 2].map((i) => <group key={i} position={[(i - 1) * 0.03, 0.25, 0.01]}><Bend at={[[0, 0, 0], [0.01, 0.015, 0], [-0.008, 0.032, 0], [0.007, 0.05, 0]]} r={0.0028} m={green} /></group>)}</group></group>;
};
export default Model;
